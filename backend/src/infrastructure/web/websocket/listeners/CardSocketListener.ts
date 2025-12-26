import { Server, Socket } from "socket.io";
import { CardSocketHandler } from "../handlers/CardSocketHandlers";
import { GetCardEventPayload } from "../events/CardEvents";
import { CardService } from "../../../../core/services/CardService";
import { GamePlayerService } from "../../../../core/services/GamePlayerService";
import { GamePlayerStateService } from "../../../../core/services/GamePlayerStateService";

export function cardSocketListener(
    io: Server, 
    socket: Socket, 
    cardService: CardService, 
    gamePlayerService: GamePlayerService,
    gamePlayerStateService: GamePlayerStateService,
) {
    const cardSocketHandler = new CardSocketHandler(io, socket, gamePlayerService, gamePlayerStateService);

    socket.on("get_card", (data: GetCardEventPayload) => {
        cardSocketHandler.getCard(data);
    })

    socket.on("get_all_cards", (data: GetCardEventPayload) => {
        cardSocketHandler.getAllCards(data);
    })
}