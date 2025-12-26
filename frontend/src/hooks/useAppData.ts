import { useContext } from "react";
import { DataContext } from "../context/DataContext";

export const useAppData = () => {
    const context = useContext(DataContext);

    if (!context) {
        throw new Error('useAppData must be used within DataProvider');
    }

    return context;
}