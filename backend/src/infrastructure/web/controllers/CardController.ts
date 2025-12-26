import type { CardService } from "../../../core/services/CardService";
import type { Request, Response } from "express";

export class CardController {
    constructor(private readonly cardService: CardService) {
        this.createCard = this.createCard.bind(this);
        this.getAllByGamePlayer = this.getAllByGamePlayer.bind(this);
        this.getAll = this.getAll.bind(this);
    }

    async createCard(req: Request, res: Response) {
        try {
            const { gamePlayerId, value, isHidden } = req.body;

            if (!gamePlayerId) {
                return res.status(400).json({ error: "gamePlayerId обязателен" });
            }

            if (!value) {
                return res.status(400).json({ error: "value обязателен" });
            }

            const card = await this.cardService.createNewCard({ gamePlayerId, value, isHidden });
            res.status(201).json(card);
        } catch (error: any) {
            res.status(400).json({ error: error.message });
        }
    }

    async getAllByGamePlayer(req: Request, res: Response) {
        try {
            const { gamePlayerId } = req.params;
            if (!gamePlayerId) return res.status(400).json({ error: "gamePlayerId обязателен" });

            const cards = await this.cardService.getAllByGamePlayer(gamePlayerId);
            res.json(cards);
        } catch (error: any) {
            res.status(500).json({ error: error.message });
        }
    }

    async getAll(_: Request, res: Response) {
        try {
            const cards = await this.cardService.getAll();
            res.json(cards ?? []);
        } catch (error: any) {
            res.status(500).json({ error: error.message });
        }
    }
}