import type { Application } from "express";
import http from "http";
import express from "express";
import dotenv from "dotenv";
import { Server } from "socket.io";
import { createApiRouter } from "./infrastructure/web/routes";

const cors = require("cors");
dotenv.config();

import "./infrastructure/db/models";
import sequelize from "./infrastructure/db/db";
import { PlayerRepositorySequalize } from "./infrastructure/db/repositories/PlayerRepositorySequalize";
import { PlayerService } from "./core/services/PlayerService";
import { PlayerController } from "./infrastructure/web/controllers/PlayerController";
import { GameRepositorySequalize } from "./infrastructure/db/repositories/GameRepositorySequalize";
import { GameService } from "./core/services/GameService";
import { GameController } from "./infrastructure/web/controllers/GameController";
import { GamePlayerRepositorySequalize } from "./infrastructure/db/repositories/GamePlayerRepositorySequalize";
import { GamePlayerService } from "./core/services/GamePlayerService";
import { GamePlayerController } from "./infrastructure/web/controllers/GamePlayerController";
import { CardRepositorySequalize } from "./infrastructure/db/repositories/CardRepositorySequalize";
import { CardService } from "./core/services/CardService";
import { CardController } from "./infrastructure/web/controllers/CardController";
import { initSocketServer } from "./infrastructure/web/websocket/WebSocketServer";
import { GamePlayerStateService } from "./core/services/GamePlayerStateService";

const PORT = process.env.PORT || 5000;

const CLIENT_URL = process.env.CLIENT_URL || "http://localhost:5173";

const app: Application = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);

const io = new Server(server, { 
  cors: {
    origin: CLIENT_URL,
    methods: ["GET", "POST"],
  }
 });

const playerRepo = new PlayerRepositorySequalize();
const playerService = new PlayerService(playerRepo);
const playerController = new PlayerController(playerService);

const gameRepo = new GameRepositorySequalize();
const gameService = new GameService(gameRepo);
const gameController = new GameController(gameService);

const gamePlayerRepo = new GamePlayerRepositorySequalize();
const gamePlayerService = new GamePlayerService(gamePlayerRepo, gameRepo);
const gamePlayerController = new GamePlayerController(gamePlayerService);

const cardRepo = new CardRepositorySequalize();
const cardService = new CardService(cardRepo);
const cardController = new CardController(cardService);

const gamePlayerStateService = new GamePlayerStateService(gamePlayerService, cardService, gameService, playerService);


app.use('/api', createApiRouter({ playerController, gameController, gamePlayerController, cardController }));

initSocketServer(io, { playerService, gameService, gamePlayerService, cardService, gamePlayerStateService });

const start = async () => {
  try {
    await sequelize.authenticate();
    await sequelize.sync();
    server.listen(PORT, () => {
      console.log(`Server running at http://localhost:${PORT}`);
    });
  } catch (error) {
    console.log(error);
  }
}

start();