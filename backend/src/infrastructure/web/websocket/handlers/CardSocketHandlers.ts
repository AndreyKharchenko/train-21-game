import { Server, Socket } from "socket.io";
import { GetCardEventPayload } from "../events/CardEvents";
import { GamePlayerService } from "../../../../core/services/GamePlayerService";
import { GamePlayerStateService } from "../../../../core/services/GamePlayerStateService";

export class CardSocketHandler {
    constructor(
        readonly io: Server, 
        readonly socket: Socket,  
        private readonly gamePlayerService: GamePlayerService,
        private readonly gamePlayerStateService: GamePlayerStateService,
    ) {}

    readonly initialCardsCount : number = 2;

    async getCard(data: GetCardEventPayload) {
        try {
            const updatedGamePlayer = await this.gamePlayerStateService.createCardForGamePlayer(data.gamePlayerId);

            if (!updatedGamePlayer) {
                throw new Error("Get card error");
            }

            const gamePlayers = await this.gamePlayerService.getAllByGame(data.gameId);
            const gamePlayerSockets = await this.io.in(data.gameId).fetchSockets();

            gamePlayers.forEach(async (gamePlayer) => {
                const gamePlayerSocket = gamePlayerSockets.find((gamePlayerSocket) => gamePlayerSocket.data.gamePlayerId === gamePlayer.id);
                const cardsGroup = await this.gamePlayerStateService.groupCardsByGamePlayer(gamePlayers, gamePlayer.id);

                if (gamePlayerSocket) {
                    gamePlayerSocket.emit("get_card_response", { cardsGroup });
                }
            });
        } catch (error) {
            console.log("getCard: ERR", error);
        }
    }

    async getAllCards(data: GetCardEventPayload) {
        try {
            const gamePlayers = await this.gamePlayerService.getAllByGame(data.gameId);
            const cardsGroup = await this.gamePlayerStateService.groupCardsByGamePlayer(gamePlayers);

            this.io.to(data.gameId).emit("get_all_cards_response", {
                cardsGroup,
            });
        } catch (error) {
            console.log("getAllCards: ERR", error);
        }
    }
}