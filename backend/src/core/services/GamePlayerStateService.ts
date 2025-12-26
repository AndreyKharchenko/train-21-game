import { GamePlayer } from "../entities/GamePlayer";
import { CardValue } from "../enums/CardValue";
import { CardService } from "./CardService";
import { GamePlayerService } from "./GamePlayerService";
import { GameService } from "./GameService";
import { PlayerService } from "./PlayerService";

export class GamePlayerStateService {
    readonly initialCardsCount : number = 2;
    readonly pointsCountForWin: number = 21;

    constructor(
        private readonly gamePlayerService: GamePlayerService, 
        private readonly cardService: CardService,
        private readonly gameService: GameService,
        private readonly playerService: PlayerService, 
    ) {}

    async groupCardsByGamePlayer(gamePlayers: GamePlayer[], currentGamePlayerId?: string) {
        const cardsGroup = gamePlayers.map(async (gamePlayer) => {
            const cards = await this.cardService.getAllByGamePlayer(gamePlayer.id);
            const player = await this.playerService.getById(gamePlayer.playerId);

            const playerName = player?.name || "";
            const isHidden = currentGamePlayerId ? gamePlayer.id !== currentGamePlayerId : false;

            return {
                gamePlayerId: gamePlayer.id,
                playerName: playerName,
                cards,
                isHidden,
            }
        });

        return await Promise.all(cardsGroup);
    }

    getPoints(value: string): number {
        if (!value) throw new Error("У Card нет значения");

        if(!isNaN(Number(value))) {
            return Number(value);
        }

        switch(value) {
            case CardValue.J:
            case CardValue.Q:
            case CardValue.K:
                return 10;
            case CardValue.A: return 11;
            default: 
                throw new Error("Неверное значение для Card");
        }
    }

    async getInitialOrderToGetCard(gamePlayers: GamePlayer[], gamePlayerOrder: number) {
        const notReadyGamePlayers = gamePlayers.filter((gamePlayer) => !gamePlayer.isReady);

        const minOrderPlayer = notReadyGamePlayers.reduce((accumulator, currentPlayer) => {
            if (currentPlayer.order < accumulator.order) {
                return currentPlayer;
            } else {
                return accumulator;
            }
        });

        const canGetCard = gamePlayerOrder === minOrderPlayer.order;

        return canGetCard;
    }
    
    async initCardsForGamePlayer(gamePlayerId: string) {
        const createdCardPromises = Array.from({ length: this.initialCardsCount }).map(() => {
            return this.cardService.createRandomCard(gamePlayerId);
        });

        // Создали карты
        const cards = await Promise.all(createdCardPromises);

        // Обновили счет у игрока
        const totalPoints = cards.map((card) => this.getPoints(card.value)).reduce((a, b) => a + b, 0);
        const updatedGamePlayer = await this.gamePlayerService.updateGamePlayer(gamePlayerId, { totalPoints });

        return updatedGamePlayer;
    }

    async createCardForGamePlayer(gamePlayerId: string) {
        const card = await this.cardService.createRandomCard(gamePlayerId);
        const gamePlayer = await this.gamePlayerService.getById(gamePlayerId);

        if (!gamePlayer) {
            throw new Error("GamePlayer not found");
        }

        // Обновили счет у игрока
        const totalPoints = this.getPoints(card.value) + gamePlayer.totalPoints;
        const updatedGamePlayer = await this.gamePlayerService.updateGamePlayer(gamePlayer.id, { totalPoints });

        return updatedGamePlayer;
    }

    async completeGameAndGetWinner(gamePlayers: GamePlayer[], gameId: string) {
        // Определяем победителя и завершаем игру
        let winnerId = null;
        const nearbysToTwentyOne = gamePlayers.sort(
            (a, b) => Math.abs(a.totalPoints - this.pointsCountForWin) - Math.abs(b.totalPoints - this.pointsCountForWin)
        );

        if (!nearbysToTwentyOne.length) {
            return null;
        }

        const nearbyToTwentyOnePointsCount = nearbysToTwentyOne[0]?.totalPoints;

        const winnerIds = nearbysToTwentyOne.filter((gamePlayer) => gamePlayer.totalPoints === nearbyToTwentyOnePointsCount);

        if (winnerIds.length === 1 && winnerIds[0]) {
            // const winnerId = winnerIds[0].id;
            winnerId = winnerIds[0].id;

            await this.gamePlayerService.updateGamePlayer(winnerId, { isWinner: true });
            // await this.gameService.finishGame(gameId);
            // return winnerId;
        } else {
            // return null;
        }

        const game = await this.gameService.finishGame(gameId);

        const result = { winnerId, game };

        return result;
    }

    isNeedCheckWinner(gamePlayers: GamePlayer[]) {
        const notReadyGamePlayers = gamePlayers.filter((gamePlayer) => !gamePlayer.isReady);

        return !notReadyGamePlayers.length;
    }
    
    checkCanGetCard(gamePlayer: GamePlayer, currentOrder: number) {
        const nextGetCardPlayerOrder = currentOrder + 1;
        const canGetCard = gamePlayer.order === nextGetCardPlayerOrder;

        return canGetCard;
    }
}