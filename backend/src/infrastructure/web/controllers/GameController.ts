import type { GameService } from "../../../core/services/GameService";
import type { Request, Response } from "express";

export class GameController {
    constructor(private readonly gameService: GameService) {
        this.createGame = this.createGame.bind(this);
        this.removeGame = this.removeGame.bind(this);
        this.getById = this.getById.bind(this);
        this.getAll = this.getAll.bind(this);
        this.updateGame = this.updateGame.bind(this);
    }

    async createGame(req: Request, res: Response) {
        try {
            const game = await this.gameService.createNewGame();
            res.status(201).json(game);
        } catch (error: any) {
            res.status(400).json({ error: error.message });
        }
    }

    async removeGame(req: Request, res: Response) {
        try {
            const { id } = req.params;
            if (!id) return res.status(400).json({ error: "ID обязателен" });
            await this.gameService.removeGame(id);
            res.status(201).json({ success: true });
        } catch (error: any) {
            res.status(400).json({ error: error.message });
        }
    }

    async getById(req: Request, res: Response) {
        try {
            const { id } = req.params;
            if (!id) return res.status(400).json({ error: "ID обязателен" });
            const game = await this.gameService.getById(id);
            if (!game) return res.status(404).json({ error: "Игра не найден" });
            res.json(game);
        } catch (error: any) {
            res.status(500).json({ error: error.message });
        }
    }

    async getAll(req: Request, res: Response) {
        try {
            const games = await this.gameService.getAll();
            res.json(games);
        } catch (error: any) {
            res.status(500).json({ error: error.message });
        }
    }

    async updateGame(req: Request, res: Response) {
        try {
            const { id, status, finishedDate } = req.body;

            if (!id) {
                return res.status(400).json({ error: "ID обязателен" });
            }

            const game = await this.gameService.updateGame(id, { status, finishedDate });
            res.status(201).json(game);
        } catch (error: any) {
            res.status(400).json({ error: error.message });
        }
    }
}