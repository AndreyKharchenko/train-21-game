import type { CardGroup } from "../../../../api/models/card";

export interface GamePlayerProps {
    cardGroup: CardGroup;
    isRival?: boolean;
    canGetCard?: boolean;
    onGetCardClick?: () => void;
    onPassBtnClick?: () => void;
    className?: string;
    isGameStarted?: boolean;
}