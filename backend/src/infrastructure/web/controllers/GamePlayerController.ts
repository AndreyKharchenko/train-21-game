import type { GamePlayerService } from "../../../core/services/GamePlayerService";
import type { Request, Response } from "express";

export class GamePlayerController {
    constructor(private readonly gamePlayerService: GamePlayerService) {
        this.createGamePlayer = this.createGamePlayer.bind(this);
        this.removeGamePlayer = this.removeGamePlayer.bind(this);
        this.getById = this.getById.bind(this);
        this.getAllByGame = this.getAllByGame.bind(this);
        this.updateGamePlayer = this.updateGamePlayer.bind(this);
    }

    async createGamePlayer(req: Request, res: Response) {
        try {
            if (!req.body.gameId || !req.body.playerId) {
                return res.status(400).json({ error: "gameId и playerId обязательны" });
            }

            const gamePlayer = await this.gamePlayerService.createNewGamePlayer(req.body);
            res.status(201).json(gamePlayer);
        } catch (error: any) {
            res.status(400).json({ error: error.message });
        }
    }

    async removeGamePlayer(req: Request, res: Response) {
        try {
            const { id } = req.params;
            if (!id) return res.status(400).json({ error: "ID обязателен" });

            await this.gamePlayerService.removeGamePlayer(id);
            res.status(200).json({ success: true });
        } catch (error: any) {
            res.status(400).json({ error: error.message });
        }
    }

    async getById(req: Request, res: Response) {
        try {
            const { id } = req.params;
            if (!id) return res.status(400).json({ error: "ID обязателен" });

            const gamePlayer = await this.gamePlayerService.getById(id);
            if (!gamePlayer) return res.status(404).json({ error: "GamePlayer не найден" });

            res.json(gamePlayer);
        } catch (error: any) {
            res.status(500).json({ error: error.message });
        }
    }

    async getAllByGame(req: Request, res: Response) {
        try {
            const { gameId } = req.query;
            if (!gameId) return res.status(400).json({ error: "gameId обязателен" });

            const gamePlayers = await this.gamePlayerService.getAllByGame(String(gameId));
            res.json(gamePlayers ?? []);
        } catch (error: any) {
            res.status(500).json({ error: error.message });
        }
    }

    async updateGamePlayer(req: Request, res: Response) {
        try {
            const { id, isWinner, isReady, totalPoints } = req.body;

            if (!id) {
                return res.status(400).json({ error: "ID обязателен" });
            }

            const player = await this.gamePlayerService.updateGamePlayer(id, { isWinner, isReady, totalPoints });
            res.status(201).json(player);
        } catch (error: any) {
            res.status(400).json({ error: error.message });
        }
    }
}