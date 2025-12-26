import { Game } from "../entities/Game";
import { GameStatus } from "../enums/GameStatus";
import type { GameRepository } from "../repositories/GameRepository/GameRepository";

export class GameService {
    constructor(readonly gameRepository: GameRepository) {}

    async createNewGame() {
        const game = new Game();
        return await this.gameRepository.addGame(game);
    }

    async removeGame(id: string) {
        return await this.gameRepository.removeGame(id);
    }

    async getById(id: string) {
        return await this.gameRepository.getById(id);
    }

    async getAll() {
        return await this.gameRepository.getAll();
    }

    async updateGame(id: string, data: Partial<Game>) {
        const game = await this.getById(id);
        if (!game) {
            throw new Error("Game not found");
        }

        const updatedGame = { ...game, ...data  };
        return await this.gameRepository.updateGame(updatedGame as Game);
    }

    async finishGame(id: string) {
        return await this.updateGame(id, { status: GameStatus.Finished });
    }

    async startGame(id: string) {
        return await this.updateGame(id, { status: GameStatus.InProgress });
    }

    async checkGameIsFinished(id: string) {
        const game = await this.getById(id);
        if (!game) {
            throw new Error("Game not found");
        }

        return game.status === GameStatus.Finished;
    }
}