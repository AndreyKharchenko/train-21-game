export type GameStatus = "waiting_for_players" | "in_progress" | "finished";

export interface Game {
    id: string;
    status: GameStatus;
    createdDate: string;
    finishedDate?: string;
}