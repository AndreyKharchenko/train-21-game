import { Card } from "../../../core/entities/Card";
import { CardRepository } from "../../../core/repositories/CardRepository/CardRepository";
import { Card as CardModel } from "../models";

export class CardRepositorySequalize implements CardRepository {
    async addCard(card: Card): Promise<Card> {
        const createdCard = await CardModel.create({ value: card.value, gamePlayerId: card.gamePlayerId });
        return createdCard.toJSON();
    }
    async getAllByGamePlayer(gamePlayerId: string): Promise<Card[]> {
        const cards = await CardModel.findAll({ where: { gamePlayerId }});
        return cards.map(p => p.toJSON());
    }
    async getAll(): Promise<Card[]> {
        const cards = await CardModel.findAll();
        return cards.map(p => p.toJSON());
    }
}