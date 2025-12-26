import { Player } from "../entities/Player";
import type { PlayerRepository } from "../repositories/PlayerRepository/PlayerRepository";

export class PlayerService {
    constructor(readonly playerRepository: PlayerRepository) {}

    async createNewPlayer(name: string) {
        const isExistingPlayer = await this.playerRepository.getByName(name);

        if (isExistingPlayer) {
            throw new Error(`Игорок с именем ${name} уже существует`);
        }

        const player = new Player(name);

        return await this.playerRepository.addPlayer(player);
    }

    async getById(id: string) {
        return await this.playerRepository.getById(id);
    }

    async getByName(name: string) {
        return await this.playerRepository.getByName(name);
    }

    async getAll() {
        return await this.playerRepository.getAll();
    }

    async updatePlayer(id: string, data: Partial<Player>) {
        const player = await this.getById(id);

        if (!player) {
            throw new Error("Player not found");
        }

        const updatedPlayer = { ...player, ...data  };
        return await this.playerRepository.updatePlayer(updatedPlayer as Player);
    }
}