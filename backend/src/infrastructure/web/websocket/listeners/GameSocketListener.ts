import { Server, Socket } from "socket.io";
import { GameSocketHandler } from "../handlers/GameSocketHandler";
import { JoinRoomEventPayload, PassGamePlayerEventPayload } from "../events/GameEvents";
import { GamePlayerService } from "../../../../core/services/GamePlayerService";
import { GameService } from "../../../../core/services/GameService";
import { GamePlayerStateService } from "../../../../core/services/GamePlayerStateService";

export function gameSocketListener(io: Server, socket: Socket, gamePlayerService: GamePlayerService, gameService: GameService, gamePlayerStateService: GamePlayerStateService,) {
    const gameSocketHandler = new GameSocketHandler(io, socket, gamePlayerService, gameService, gamePlayerStateService);

    socket.on("join_room", (data: JoinRoomEventPayload) => {
        gameSocketHandler.joinRoom(data);
    })

    socket.on("pass_game_player", (data: PassGamePlayerEventPayload) => {
        gameSocketHandler.passGamePlayer(data);
    })
}