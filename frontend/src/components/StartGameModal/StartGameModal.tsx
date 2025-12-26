import { Modal } from '../../components'
import type { StartGameModalProps } from './types'
import styles from "./styles.module.scss";
import { useState, type ChangeEvent } from 'react';

export const StartGameModal = ({ isOpen, btnLabel, onSubmit, onClose }: StartGameModalProps) => {
    const [name, setName] = useState("");
    
    const onNameChange = (e: ChangeEvent<HTMLInputElement>) => {
        setName(e.target.value);
    }

    const onOverlayClick = () => {
        if (onClose) {
            onClose();
            setName("");
        }
    }

    const onStartGame = () => {
        if (!name) {
            return;
        }
        
        onSubmit(name);
        setName(""); 
    }

    return (
        <Modal isOpen={isOpen} onOverlayClick={onOverlayClick} cardClassName={styles.root}>
            <div className={styles.content}>
                <h2 className={styles.title}>Введите имя игрока</h2>
                <input 
                    id="name" 
                    className={styles.textInput} 
                    value={name} 
                    onChange={onNameChange}
                    placeholder="Player name"
                />
                <button className={styles.submitBtn} onClick={onStartGame}>{btnLabel}</button>
            </div>
        </Modal>
    )
}