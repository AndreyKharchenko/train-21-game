import { Server, Socket } from "socket.io";
import { JoinRoomEventPayload, PassGamePlayerEventPayload } from "../events/GameEvents";
import { GamePlayerService } from "../../../../core/services/GamePlayerService";
import { GameService } from "../../../../core/services/GameService";
import { GamePlayerStateService } from "../../../../core/services/GamePlayerStateService";

export class GameSocketHandler {
    rooms: string[];
    maxGamePlayersCount: number = 2;

    constructor(
        readonly io: Server, 
        readonly socket: Socket, 
        private readonly gamePlayerService: GamePlayerService, 
        private readonly gameService: GameService,
        private readonly gamePlayerStateService: GamePlayerStateService,
    ) {
        this.rooms = [];
    }

    async joinRoom(data: JoinRoomEventPayload) {
        try {
            if (this.rooms.includes(data.gamePlayerId)) {
                return;
            }

            this.rooms.push(data.gamePlayerId);

            let currentGame = null;

            this.socket.join(data.gameId);
            this.socket.data.gamePlayerId = data.gamePlayerId;

            console.log("========");
            console.log(`Подключился: ${data.gamePlayerId}`);
            console.log("========");

            const updatedGamePlayer = await this.gamePlayerStateService.initCardsForGamePlayer(data.gamePlayerId);

            if (!updatedGamePlayer) {
                throw new Error("Join room error");
            }

            const gamePlayers = await this.gamePlayerService.getAllByGame(data.gameId);
            const gamePlayerSockets = await this.io.in(data.gameId).fetchSockets();

            if (gamePlayerSockets.length === this.maxGamePlayersCount) {
                currentGame = await this.gameService.startGame(data.gameId);
            }

            gamePlayers.forEach(async (gamePlayer) => {
                const gamePlayerSocket = gamePlayerSockets.find(
                    (gamePlayerSocket) => gamePlayerSocket.data.gamePlayerId === gamePlayer.id
                );
                const canGetCard = await this.gamePlayerStateService.getInitialOrderToGetCard(gamePlayers, gamePlayer.order);
                const cardsGroup = await this.gamePlayerStateService.groupCardsByGamePlayer(gamePlayers, gamePlayer.id);

                if (gamePlayerSocket) {
                    gamePlayerSocket.emit("joined_room", { canGetCard, cardsGroup, game: currentGame });
                }
            });
        } catch (error) {
            console.log("joinRoom: ERR", error);
        }
    }

    async passGamePlayer(data: PassGamePlayerEventPayload) {
        try {
            // УСТАНОВЛИВАЕМ ISREADY=TRUE ДЛЯ НУЖНОГО ГЕЙМПЛЕЕРА
            await this.gamePlayerService.updateGamePlayer(data.gamePlayerId, { isReady: true });

            // ПОЛУЧАЕМ НОВЫХ СПИСОК ГЕЙМПЛЕЕРОВ ПОСЛЕ ОБНОВЛЕНИЯ
            const gamePlayers = await this.gamePlayerService.getAllByGame(data.gameId);
            const gamePlayerSockets = await this.io.in(data.gameId).fetchSockets();

            const hasWinner = this.gamePlayerStateService.isNeedCheckWinner(gamePlayers);
            

            // ЕСЛИ ЗАКОНЧИЛИСЬ ИГРОКИ, У КОТОРЫХ ISREADY=FASE, ТО ОПРЕДЕЛЯЕМ ПОБЕДИТЕЛЯ И ЗАВЕРШАЕМ ИГРУ
            if (hasWinner) { 
                const gameResult = await this.gamePlayerStateService.completeGameAndGetWinner(gamePlayers, data.gameId);

                if (!gameResult) {
                    throw new Error("Pass GamePlayer error");
                }

                gamePlayers.forEach((gamePlayer) => {
                    const gamePlayerSocket = gamePlayerSockets.find(
                        (gamePlayerSocket) => gamePlayerSocket.data.gamePlayerId === gamePlayer.id
                    );

                    const isWinner = gamePlayer.id === gameResult.winnerId;
                    const isDraw = gameResult.winnerId === null;

                    if (gamePlayerSocket) {
                        gamePlayerSocket.emit("pass_game_player_response", 
                            { 
                                canGetCard: false, 
                                isWinner: isWinner, 
                                isDraw: isDraw,
                                game: gameResult.game, 
                            }
                        );
                    }
                });

                return;
                
            }

            // ПЕРЕНАЗНАЧАЕМ CANGETCARD и ВЫСЫЛАЕМ CANGETCARD КАЖДОМУ СВОЙ
            gamePlayers.forEach((gamePlayer) => {
                const gamePlayerSocket = gamePlayerSockets.find(
                    (gamePlayerSocket) => gamePlayerSocket.data.gamePlayerId === gamePlayer.id
                );
                const canGetCard = this.gamePlayerStateService.checkCanGetCard(gamePlayer, data.order);

                if (gamePlayerSocket) {
                    gamePlayerSocket.emit("pass_game_player_response", 
                        { 
                            canGetCard: canGetCard, 
                            isWinner: false, 
                            isDraw: false,
                            game: null,
                        }
                    );
                }
            });
        } catch (error) {
            console.log("passGamePlayer: ERR", error);
        }
    }
}