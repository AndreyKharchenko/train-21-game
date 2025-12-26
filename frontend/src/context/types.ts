import type { Dispatch, ReactNode, SetStateAction } from "react";
import type { GamePlayer } from "../api/models/gamePlayer";
import type { Player } from "../api/models/player";
import type { CardGroup } from "../api/models/card";
import type { Game } from "../api/models/game";

export interface ErrorData {
    errorMessage: string;
}

export interface AppData {
    player: Player | null;
    gamePlayer: GamePlayer | null;
    game: Game | null;
    cardsGroup: CardGroup[];
    canGetCard: boolean;
    isWinner: boolean;
    isDraw: boolean;
    error: ErrorData | null;
}

export interface DataContextType {
    data: AppData;
    setData: Dispatch<SetStateAction<AppData>>;
    updatePlayer: (player: Player) => void;
    updateGamePlayer: (gamePlayer: GamePlayer) => void;
    updateGame: (game: Game) => void;
    updateCanGetCard: (canGetCard: boolean) => void;
    updateCardsGroup: (cardsGroup: CardGroup[]) => void;
    updateIsWinner: (isWinner: boolean) => void;
    updateIsDraw: (isDraw: boolean) => void;
    updateError: (errorData: ErrorData) => void;
    clearAppData: () => void;
};

export interface DataProviderType {
    children: ReactNode;
}