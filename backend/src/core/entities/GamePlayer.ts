export class GamePlayer {
    readonly id: string;
    readonly gameId: string;
    readonly playerId: string;
    readonly order: number;
    isReady: boolean;
    isWinner: boolean;
    readonly totalPoints: number;

    constructor(
        gameId: string, 
        playerId: string, 
        order: number, 
        isReady: boolean = false, 
        isWinner: boolean = false,
        totalPoints: number = 0,
    ) {
        this.id = crypto.randomUUID();
        this.gameId = gameId;
        this.playerId = playerId;
        this.order = order;
        this.isReady = isReady;
        this.isWinner = isWinner;
        this.totalPoints = totalPoints;
    }
}