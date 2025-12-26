import { CardValue } from "../enums/CardValue";

export class Card {
    readonly id: string;
    readonly gamePlayerId: string;
    readonly value: CardValue;
    isHidden: boolean;

    constructor(gamePlayerId: string, value: CardValue, isHidden: boolean = true) {
        this.id = crypto.randomUUID();
        this.gamePlayerId = gamePlayerId;
        this.value = value;
        this.isHidden = isHidden;
    }
}