import { Icon } from "../../../../components";
import styles from "./styles.module.scss";
import type { AddCardButtonProps } from "./types";
import cn from "classnames";

export const AddCardButton = ({ onClick, disabled, className }: AddCardButtonProps) => {
    
    return (
        <button className={cn(styles.root, className,  { [styles.disabled]: disabled })} onClick={onClick} disabled={disabled}>
            <Icon name="plus" className={styles.plus} />
        </button>
    )
}