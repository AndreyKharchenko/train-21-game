import type { GamePlayer } from "../../entities/GamePlayer";

export interface GamePlayerRepository {
    addGamePlayer(gamePlayer: GamePlayer): Promise<GamePlayer>;
    getById(id: string): Promise<GamePlayer | null>;
    removeGamePlayer(id: string): Promise<void>;
    getAllByGame(gameId: string): Promise<GamePlayer[]>;
    updateGamePlayer(gamePlayer: GamePlayer): Promise<GamePlayer>;
}