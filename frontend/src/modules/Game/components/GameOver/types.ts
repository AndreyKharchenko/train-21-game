export interface GameOverProps {
    text: string;
    isDraw: boolean;
    isWinner: boolean;
    onClick: () => void;
}