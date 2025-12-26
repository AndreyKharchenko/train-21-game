import styles from "./styles.module.scss";
import type { ModalProps } from "./types";
import cn from "classnames";
import ReactDOM from "react-dom";

export const Modal = ({ isOpen, children, cardClassName, onOverlayClick }: ModalProps) => {
    if (!isOpen) {
        return null;
    }
    
    return ReactDOM.createPortal(
        <div className={styles.root}>
            <div className={styles.overlay} onClick={onOverlayClick} />

            <div className={cn(styles.modalCard, cardClassName)}>
                <div className={styles.modalCardContent}>{ children }</div>
            </div>
        </div>,
        document.body
    );
}