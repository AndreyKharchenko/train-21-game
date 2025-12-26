import { useState } from "react";
import type { AppData, DataProviderType, ErrorData } from "./types";
import { DataContext } from "./DataContext";
import type { Player } from "../api/models/player";
import type { GamePlayer } from "../api/models/gamePlayer";
import type { CardGroup } from "../api/models/card";
import type { Game } from "../api/models/game";

export const DataProvider = ({ children }: DataProviderType) => {
    const initialData = {
        player: null,
        gamePlayer: null,
        game: null,
        cardsGroup: [],
        canGetCard: false,
        isWinner: false,
        isDraw: false,
        error: null,
    };

    const [data, setData] = useState<AppData>(initialData);

    const updatePlayer = (player: Player) => {
        setData((state) => ({ ...state, player: player }));
    }

    const updateGamePlayer = (gamePlayer: GamePlayer) => {
        setData((state) => ({ ...state, gamePlayer: gamePlayer }));
    }

    const updateGame = (game: Game) => {
        setData((state) => ({ ...state, game: game }));
    }

    const updateCanGetCard = (canGetCard: boolean) => {
        setData((state) => ({ ...state, canGetCard: canGetCard }));
    }

    const updateCardsGroup = (cardsGroup: CardGroup[]) => {
        setData((state) => ({ ...state, cardsGroup: cardsGroup }));
    }

    const updateIsWinner = (isWinner: boolean) => {
        setData((state) => ({ ...state, isWinner: isWinner }));
    }

    const updateIsDraw = (isDraw: boolean) => {
        setData((state) => ({ ...state, isDraw: isDraw }));
    }

    const updateError = (errorData: ErrorData) => {
        setData((state) => ({ ...state, error: errorData }));
    }

    const clearAppData = () => {
        setData(initialData);
    }

    const contextValue = {
        data,
        setData,
        updatePlayer,
        updateGame,
        updateGamePlayer,
        updateCanGetCard,
        updateCardsGroup,
        updateIsWinner,
        updateIsDraw,
        updateError,
        clearAppData,
    };

    return (
        <DataContext.Provider value={contextValue}>
            {children}
        </DataContext.Provider>
    );
}