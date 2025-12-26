export interface JoinRoomEventPayload {
    gameId: string;
    gamePlayerId: string;
    order: number;
}

export interface PassGamePlayerEventPayload {
    gameId: string;
    gamePlayerId: string;
    order: number;
}