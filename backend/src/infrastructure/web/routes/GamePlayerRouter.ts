import Router from "express";
import { GamePlayerController } from "../controllers/GamePlayerController";

export function createGamePlayerRouter(gamePlayerController: GamePlayerController) {
    const router = Router();

    router.post('/', gamePlayerController.createGamePlayer);
    router.delete('/:id', gamePlayerController.removeGamePlayer);
    router.get('/search', gamePlayerController.getAllByGame);
    router.get('/:id', gamePlayerController.getById);
    router.put('/', gamePlayerController.updateGamePlayer);

    return router;
}