export interface Card {
    id: string;
    gamePlayerId: string;
    value: string;
    isHidden: boolean;
}

export interface CardGroup {
    gamePlayerId: string;
    playerName: string;
    cards: Card[];
    isHidden: boolean;
}

export interface GetCards {
    cardsGroup: CardGroup[];
}