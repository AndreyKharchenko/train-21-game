import type { PlayerService } from "../../../core/services/PlayerService";
import type { Request, Response } from "express";

export class PlayerController {
    constructor(private readonly playerService: PlayerService) {
        this.createPlayer = this.createPlayer.bind(this);
        this.getById = this.getById.bind(this);
        this.getByName = this.getByName.bind(this);
        this.getAll = this.getAll.bind(this);
        this.updatePlayer = this.updatePlayer.bind(this);
    }

    async createPlayer(req: Request, res: Response) {
        try {
            const { name } = req.body;
            if (!name || typeof name !== "string") {
                return res.status(400).json({ error: "Поле name обязательно" });
            }
            
            const player = await this.playerService.createNewPlayer(name);
            res.status(201).json(player);
        } catch (error: any) {
            res.status(400).json({ error: error.message });
        }
    }

    async getById(req: Request, res: Response) {
        try {
            const { id } = req.params;
            if (!id) return res.status(400).json({ error: "ID обязателен" });

            const player = await this.playerService.getById(id);
            if (!player) return res.status(404).json({ error: "Игрок не найден" });
            res.json(player);
        } catch (error: any) {
            res.status(500).json({ error: error.message });
        }
    }

    async getByName(req: Request, res: Response) {
        try {
            const { name } = req.query;
            if (!name) return res.status(400).json({ error: "Name обязателен" });

            const player = await this.playerService.getByName(String(name));
            
            if (!player) return res.json({ id: null });
            res.json(player);
        } catch (error: any) {
            res.status(500).json({ error: error.message });
        }
    }

    async getAll(req: Request, res: Response) {
        try {
            const players = await this.playerService.getAll();
            res.json(players);
        } catch (error: any) {
            res.status(500).json({ error: error.message });
        }
    }

    async updatePlayer(req: Request, res: Response) {
        try {
            const { id, winnersNumber } = req.body;

            if (!id) {
                return res.status(400).json({ error: "ID обязателен" });
            }

            const player = await this.playerService.updatePlayer(id, { winnersNumber });
            res.status(201).json(player);
        } catch (error: any) {
            res.status(400).json({ error: error.message });
        }
    }
}