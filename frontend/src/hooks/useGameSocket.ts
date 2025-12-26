import { useEffect } from "react";
import socket from "../services/socketService";
import { useAppData } from "./useAppData";

export const useGameSocket = () => {
    const { 
        data,
        updateCanGetCard, 
        updateCardsGroup, 
        updateIsWinner, 
        updateIsDraw,
        updateGame,
    } = useAppData();
      
    const getCard = () => {
        if (!data.gamePlayer) {
            return;
        }

        socket.emit("get_card", { 
            gameId: data.gamePlayer.gameId,
            gamePlayerId: data.gamePlayer.id,
        });
    }

    const passGamePlayer = () => {
        if (!data.gamePlayer) {
            return;
        }

        socket.emit("pass_game_player", { 
            gameId: data.gamePlayer.gameId,
            gamePlayerId: data.gamePlayer.id,
            order: data.gamePlayer.order,
        });
    }

    useEffect(() => {
        if (!data.gamePlayer) {
            return;
        }

        socket.emit("join_room", { 
            gameId: data.gamePlayer.gameId, 
            gamePlayerId: data.gamePlayer.id,
            order: data.gamePlayer.order,
        });
    }, [data.player, data.gamePlayer]);

    useEffect(() => {
        socket.on("joined_room", (joinedRoomData) => {
            updateCanGetCard(joinedRoomData.canGetCard);
            updateCardsGroup(joinedRoomData.cardsGroup);
            updateGame(joinedRoomData.game);
        })

        socket.on("get_card_response", (data) => {
            updateCardsGroup(data.cardsGroup);
        })

        socket.on("pass_game_player_response", (passGamePlayerData) => {

            updateCanGetCard(passGamePlayerData.canGetCard);
            updateIsWinner(passGamePlayerData.isWinner);
            updateIsDraw(passGamePlayerData.isDraw);

            if (passGamePlayerData.game) {
                updateGame(passGamePlayerData.game);
            }

            if ((passGamePlayerData.isWinner || 
                (passGamePlayerData.isDraw && data.gamePlayer?.order === 1)) && data?.gamePlayer) {
                socket.emit("get_all_cards", { 
                    gameId: data.gamePlayer.gameId, 
                    gamePlayerId: data.gamePlayer.id,
                });
            }
        })

        socket.on("get_all_cards_response", (data) => {
            updateCardsGroup(data.cardsGroup);
        })
        
    }, [socket, data.gamePlayer]);

    return {
        getCard,
        passGamePlayer,
    }
}