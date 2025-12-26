import { GamePlayer } from "../../../core/entities/GamePlayer";
import { GamePlayerRepository } from "../../../core/repositories/GamePlayerRepository/GamePlayerRepository";
import { GamePlayer as GamePlayerModel } from "../models"; 

export class GamePlayerRepositorySequalize implements GamePlayerRepository {
    async addGamePlayer(gamePlayer: GamePlayer): Promise<GamePlayer> {
        const createdGamePlayer = await GamePlayerModel.create({ 
            gameId: gamePlayer.gameId, 
            playerId: gamePlayer.playerId,
            order: gamePlayer.order, 
        });
        return createdGamePlayer.toJSON();
    }
    async getById(id: string): Promise<GamePlayer | null> {
        const gamePlayer = await GamePlayerModel.findByPk(id);
        return gamePlayer ? gamePlayer.toJSON() : null;
    }
    async removeGamePlayer(id: string): Promise<void> {
        const gamePlayerToDelete = await GamePlayerModel.findOne({ where: { id } });
        if (gamePlayerToDelete) {
            await gamePlayerToDelete.destroy();
        }
    }
    async getAllByGame(gameId: string): Promise<GamePlayer[]> {
        const gamePlayers = await GamePlayerModel.findAll({ where: { gameId } });
        return gamePlayers.map(p => p.toJSON());
    }
    async updateGamePlayer(gamePlayer: GamePlayer): Promise<GamePlayer> {
        await GamePlayerModel.update({ 
            isReady: gamePlayer.isReady,
            isWinner: gamePlayer.isWinner,
            totalPoints: gamePlayer.totalPoints,
        }, { where: { id: gamePlayer.id } });

        const updatedGamePlayer = await this.getById(gamePlayer.id);

        return updatedGamePlayer as GamePlayer;
    }
}