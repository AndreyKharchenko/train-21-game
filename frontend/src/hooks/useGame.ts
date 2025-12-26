import { createPlayer, getPlayerByName } from "../api/endpoints/player";
import { createGamePlayer } from "../api/endpoints/gamePlayer";
import { useAppData } from "./useAppData";
import { AxiosError } from "axios";

export const useGame = () => {
    const { updatePlayer, updateGamePlayer, updateError } = useAppData();

    const addGamePlayer = async (playerId: string, gameId: string) => {
        const gamePlayer = await createGamePlayer({ playerId: playerId, gameId: gameId });
        return gamePlayer;
    }

    const addPlayer = async (name: string) => {
        let currentPlayer = await getPlayerByName(name);

        if (!currentPlayer?.id) {
            currentPlayer = await createPlayer(name);
        }

        return currentPlayer;
    }
    
    const createOrJoinGame = async (name: string, gameId: string) => {
        try {
            const player = await addPlayer(name);
            updatePlayer(player);

            const gamePlayer = await addGamePlayer(player.id, gameId);
            updateGamePlayer(gamePlayer);

            return true;
        } catch (error) {
            if (error instanceof AxiosError) {
                const errorMessage = error.response?.data.error;
                updateError({ errorMessage });
            } else {
                console.log("An unexpected joinToGame ERR:", error);
            }
            
            return false;
        }
    }

    return {
        createOrJoinGame,
    }
}