import styles from "./styles.module.scss";
import type { GameErrorProps } from "./types";

export const GameError = ({ errorMsg, onClick }: GameErrorProps) => {
  return (
    <div className={styles.root}>
        <span>{errorMsg}</span>
        <button className={styles.errorBtn} onClick={onClick}>На главный экран</button>
    </div>
  )
}