import type { Game } from "../../entities/Game";

export interface GameRepository {
    addGame(game: Game): Promise<Game>;
    getById(id: string): Promise<Game | null>;
    removeGame(id: string): Promise<void>;
    getAll(): Promise<Game[]>;
    updateGame(game: Game): Promise<Game>;
}