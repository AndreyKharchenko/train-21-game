import { Server } from "socket.io";
import { gameSocketListener } from "./listeners/GameSocketListener";
import { cardSocketListener } from "./listeners/CardSocketListener";
import { PlayerService } from "../../../core/services/PlayerService";
import { GameService } from "../../../core/services/GameService";
import { GamePlayerService } from "../../../core/services/GamePlayerService";
import { CardService } from "../../../core/services/CardService";
import { GamePlayerStateService } from "../../../core/services/GamePlayerStateService";

export function initSocketServer(io: Server, services: {
    playerService: PlayerService,
    gameService: GameService,
    gamePlayerService: GamePlayerService,
    cardService: CardService,
    gamePlayerStateService: GamePlayerStateService,
}) {
    io.on("connection", (socket) => {
      console.log(`User Connected: ${socket.id}`);
    
      gameSocketListener(io, socket, services.gamePlayerService, services.gameService, services.gamePlayerStateService);
      cardSocketListener(io, socket, services.cardService, services.gamePlayerService, services.gamePlayerStateService);
    })
}