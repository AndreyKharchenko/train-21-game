export interface CreateGamePlayerParams {
    playerId: string;
    gameId: string;
}

export interface GamePlayer {
    id: string;
    gameId: string;
    playerId: string;
    order: number;
    isReady: boolean;
    isWinner: boolean;
    totalPoints: number;
}