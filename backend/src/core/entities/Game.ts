import { GameStatus } from "../enums/GameStatus";

export class Game {
    readonly id: string;
    status: GameStatus;
    readonly createdDate: Date;
    readonly finishedDate?: Date;

    constructor() {
        this.id = crypto.randomUUID();
        this.status = GameStatus.WaitingForPlayers;
        this.createdDate = new Date();
    }
}