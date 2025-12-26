import { GamePlayer } from "../entities/GamePlayer";
import { GameStatus } from "../enums/GameStatus";
import type { CreateGamePlayerDto } from "../repositories/GamePlayerRepository/dto/CreateGamePlayerDto";
import type { GamePlayerRepository } from "../repositories/GamePlayerRepository/GamePlayerRepository";
import { GameRepository } from "../repositories/GameRepository/GameRepository";

export class GamePlayerService {
    constructor(
        readonly gamePlayerRepository: GamePlayerRepository,
        readonly gameRepository: GameRepository
    ) {}

    async createNewGamePlayer(createNewGamePlayerParams: CreateGamePlayerDto) {
        const { gameId, playerId, isReady, isWinner, totalPoints } = createNewGamePlayerParams;

        const game = await this.gameRepository.getById(gameId);

        if (!game) {
            throw new Error("Игра не существует");
        }

        if (game.status !== GameStatus.WaitingForPlayers) {
            throw new Error("Нельзя присоединиться к этой игре");
        }


        // Определяем order игрока: получаем кол-во всех игроков для текущей игры и прибавляем 1 
        const gamePlayers = await this.gamePlayerRepository.getAllByGame(gameId);

        if (gamePlayers.length >= 2) {
            throw new Error("В игре уже 2 игрока");
        }

        const order = gamePlayers.length + 1;
        
        const gamePlayer = new GamePlayer(gameId, playerId, order, isReady, isWinner, totalPoints);
        return await this.gamePlayerRepository.addGamePlayer(gamePlayer);
    }

    async removeGamePlayer(id: string) {
        return await this.gamePlayerRepository.removeGamePlayer(id);
    }

    async getById(id: string) {
        return await this.gamePlayerRepository.getById(id);
    }

    async getAllByGame(gameId: string) {
        return await this.gamePlayerRepository.getAllByGame(gameId);
    }

    async updateGamePlayer(id: string, data: Partial<GamePlayer>) {
        const gamePlayer = await this.gamePlayerRepository.getById(id);

        if (!gamePlayer) {
            throw new Error("GamePlayer not found");
        }

        const updatedGamePlayer = { ...gamePlayer, ...data };

        return await this.gamePlayerRepository.updateGamePlayer(updatedGamePlayer as GamePlayer);
    }
}