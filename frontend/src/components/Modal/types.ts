import type { ReactNode } from "react";

export interface ModalProps {
    onOverlayClick?: () => void;
    children: ReactNode;
    isOpen: boolean;
    cardClassName?: string;
}