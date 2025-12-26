
import type { Card } from "../../../../api/models/card";

export interface CardProps {
    card: Card;
    isHidden: boolean;
    className?: string;
}