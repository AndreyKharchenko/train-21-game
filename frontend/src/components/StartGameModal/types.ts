export interface StartGameModalProps {
    isOpen: boolean;
    btnLabel: string;
    onSubmit: (playerName: string) => void;
    onClose?: () => void;
}