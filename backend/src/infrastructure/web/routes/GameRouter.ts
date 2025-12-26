import Router from "express";
import { GameController } from "../controllers/GameController";

export function createGameRouter(gameController: GameController) {
    const router = Router();

    router.post('/', gameController.createGame);
    router.delete('/:id', gameController.removeGame);
    router.get('/:id', gameController.getById);
    router.get('/', gameController.getAll);
    router.put('/', gameController.updateGame);

    return router;
}