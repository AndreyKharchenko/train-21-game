import { Icon } from "../../../../components";
import styles from "./styles.module.scss";

export const HiddenCard = () => {
    
    return (
        <div className={styles.root}>
            <Icon name="question" className={styles.question} />
        </div>
    )
}