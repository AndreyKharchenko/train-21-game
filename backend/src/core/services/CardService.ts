import { Card } from "../entities/Card";
import { CardValue } from "../enums/CardValue";
import type { CardRepository } from "../repositories/CardRepository/CardRepository";
import type { CreateCardDto } from "../repositories/CardRepository/dto/CreateCardDto";

export class CardService {
    constructor(readonly cardRepository: CardRepository) {}

    generateRandomCard(): CardValue {
        const keys = Object.keys(CardValue) as Array<keyof typeof CardValue>;
        const randomIndex = Math.floor(Math.random() * Object.keys(CardValue).length);
        const randomValue = keys[randomIndex];

        if (!randomValue) {
            return CardValue.FIVE;
        }

        const randomCard = CardValue[randomValue];
        return randomCard;
    }

    async createNewCard(newCardParams: CreateCardDto) {
        const { gamePlayerId, value, isHidden } = newCardParams;
        if (!Object.values(CardValue).includes(value as CardValue)) {
            throw new Error(`Недопустимое значение карты: ${value}`);
        }
        const card = new Card(gamePlayerId, value, isHidden);
        return await this.cardRepository.addCard(card);
    }

    async getAllByGamePlayer(gamePlayerId: string) {
        return await this.cardRepository.getAllByGamePlayer(gamePlayerId);
    }

    async getAll() {
        return await this.cardRepository.getAll();
    }

    async createRandomCard(gamePlayerId: string) {
        const value = this.generateRandomCard();
        const card = new Card(gamePlayerId, value);
        return await this.cardRepository.addCard(card);
    }
}