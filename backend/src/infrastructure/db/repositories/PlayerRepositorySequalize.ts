import { Player } from "../../../core/entities/Player";
import { PlayerRepository } from "../../../core/repositories/PlayerRepository/PlayerRepository";
import { Player as PlayerModel } from "../models";

export class PlayerRepositorySequalize implements PlayerRepository {
    async addPlayer(player: Player): Promise<Player> {
        const createdPlayer = await PlayerModel.create({ name: player.name });
        return createdPlayer.toJSON();
    }
    async getById(id: string): Promise<Player | null> {
        const player = await PlayerModel.findByPk(id);
        return player ? player.toJSON() : null;
    }
    async getByName(name: string): Promise<Player | null> {
        const player = await PlayerModel.findOne({ where: { name } });
        return player ? player.toJSON() : null;
    }
    async getAll(): Promise<Player[]> {
        const players = await PlayerModel.findAll();
        return players.map(p => p.toJSON());
    }
    async updatePlayer(player: Player): Promise<Player> {
        await PlayerModel.update({ winnersNumber: player.winnersNumber }, {where: { id: player.id }});
        const updatedPlayer = await this.getById(player.id);
        return updatedPlayer as Player;
    }
}