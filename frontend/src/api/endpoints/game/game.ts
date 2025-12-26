import { api } from "../../instance";
import type { Game } from "../../models/game";

export const createGame = async () => {
    try {
        const { data } = await api.post<Game>("game");
        return data || null
    } catch (error) {
        return Promise.reject(error)
    }
}