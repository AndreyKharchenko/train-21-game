import styles from "./styles.module.scss";
import type { StartGameButtonProps } from "./types";

export const StartGameButton = ({ onClick }: StartGameButtonProps) => {
  return (
    <button className={styles.root} onClick={onClick}>
      <span className={styles.buttonText}>New game</span>
    </button>
  )
}