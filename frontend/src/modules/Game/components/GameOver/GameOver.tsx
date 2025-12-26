import styles from "./styles.module.scss";
import type { GameOverProps } from "./types";
import cn from "classnames";

export const GameOver = ({ text, isDraw, isWinner, onClick }: GameOverProps) => {
  return (
    <div className={cn(styles.root, { [styles.isDraw]: isDraw, [styles.isWinner]: isWinner })}>
        <span className={styles.gameOverTitle}>Игра окончена!</span>
        <span>{text}</span>
        <button className={cn(styles.errorBtn, { [styles.isDraw]: isDraw, [styles.isWinner]: isWinner })} onClick={onClick}>На главный экран</button>
    </div>
  )
}