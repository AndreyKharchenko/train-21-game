export interface CreateGamePlayerDto {
    gameId: string;
    playerId: string;
    isReady: boolean;
    isWinner: boolean;
    totalPoints: number;
}