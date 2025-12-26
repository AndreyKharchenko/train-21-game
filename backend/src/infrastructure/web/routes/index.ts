import Router from "express";
import { createPlayerRouter } from "./PlayerRouter";
import { createGameRouter } from "./GameRouter";
import { createGamePlayerRouter } from "./GamePlayerRouter";
import { createCardRouter } from "./CardRouter";
import { PlayerController } from "../controllers/PlayerController";
import { GameController } from "../controllers/GameController";
import { GamePlayerController } from "../controllers/GamePlayerController";
import { CardController } from "../controllers/CardController";

export function createApiRouter(controllers: {
    playerController: PlayerController,
    gameController: GameController,
    gamePlayerController: GamePlayerController,
    cardController: CardController,
}) {
    const router = Router();

    router.use('/player', createPlayerRouter(controllers.playerController));
    router.use('/game', createGameRouter(controllers.gameController));
    router.use('/game-player', createGamePlayerRouter(controllers.gamePlayerController));
    router.use('/card', createCardRouter(controllers.cardController));

    return router;
}