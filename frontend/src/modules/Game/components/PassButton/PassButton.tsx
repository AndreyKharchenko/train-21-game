import styles from "./styles.module.scss";
import type { PassButtonProps } from "./types";
import cn from "classnames";

export const PassButton = ({ onClick, disabled, className }: PassButtonProps) => {
    
    return (
        <button className={cn(styles.root, className, { [styles.disabled]: disabled })} onClick={onClick} disabled={disabled}>
            <span>Pass</span>
        </button>
    )
}