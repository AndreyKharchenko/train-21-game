import type { CardValue } from "../../../enums/CardValue";

export interface CreateCardDto {
    gamePlayerId: string;
    value: CardValue;
    isHidden?: boolean;
}