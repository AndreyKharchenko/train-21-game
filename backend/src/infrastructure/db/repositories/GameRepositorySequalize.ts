import { Game } from "../../../core/entities/Game";
import { GameRepository } from "../../../core/repositories/GameRepository/GameRepository";
import { Game as GameModel } from "../models";

export class GameRepositorySequalize implements GameRepository {
    async addGame(game: Game): Promise<Game> {
        const createdGame = await GameModel.create({ status: game.status });
        return createdGame.toJSON();
    }
    async getById(id: string): Promise<Game | null> {
        const game = await GameModel.findByPk(id);
        return game ? game.toJSON() : null;
    }
    async removeGame(id: string): Promise<void> {
        const gameToDelete = await GameModel.findOne({ where: { id } });
        if (gameToDelete) {
            await gameToDelete.destroy();
        }
    }
    async getAll(): Promise<Game[]> {
        const games = await GameModel.findAll();
        return games.map(p => p.toJSON());
    }
    async updateGame(game: Game): Promise<Game> {
        await GameModel.update({
            status: game.status,
            finishedDate: game.finishedDate,
        }, { where: { id: game.id } });

        const updatedGame = await this.getById(game.id);
        return updatedGame as Game;
    }

}