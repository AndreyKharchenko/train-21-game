import type { Player } from "../../entities/Player";

export interface PlayerRepository {
    addPlayer(player: Player): Promise<Player>;
    getById(id: string): Promise<Player | null>;
    getByName(name: string): Promise<Player | null>;
    getAll(): Promise<Player[]>;
    updatePlayer(player: Player): Promise<Player>;
}