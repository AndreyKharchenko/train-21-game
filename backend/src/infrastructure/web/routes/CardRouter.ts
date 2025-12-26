import Router from "express";
import { CardController } from "../controllers/CardController";

export function createCardRouter(cardController: CardController) {
    const router = Router();

    router.post('/', cardController.createCard);
    router.get('/:gamePlayerId', cardController.getAllByGamePlayer);
    router.get('/', cardController.getAll);

    return router;
}