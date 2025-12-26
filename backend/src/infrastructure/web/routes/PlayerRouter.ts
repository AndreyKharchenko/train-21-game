import Router from "express";
import { PlayerController } from "../controllers/PlayerController";

export function createPlayerRouter(playerController: PlayerController) {
    const router = Router();

    router.post('/', playerController.createPlayer);
    router.get('/search', playerController.getByName);
    router.get('/:id', playerController.getById);
    router.get('/', playerController.getAll);
    router.put('/', playerController.updatePlayer);

    return router;
}