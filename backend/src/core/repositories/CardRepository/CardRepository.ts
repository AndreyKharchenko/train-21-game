import type { Card } from "../../entities/Card";

export interface CardRepository {
    addCard(card: Card): Promise<Card>;
    getAllByGamePlayer(gamePlayerId: string): Promise<Card[]>;
    getAll(): Promise<Card[]>;
}