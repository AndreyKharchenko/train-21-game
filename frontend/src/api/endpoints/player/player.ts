import { api } from "../../instance"
import type { Player } from "../../models/player"

export const getAllPlayers = async () => {
    try {
        const { data } = await api.get<Player[]>("player")
        return data || null
    } catch (error) {
        return Promise.reject(error)
    }
}

export const getPlayerByName = async (name: string) => {
    try {
        const { data } = await api.get<Player | null>(`player/search?name=${name}`);
        return data || null
    } catch (error) {
        return Promise.reject(error)
    }
}

export const createPlayer = async (name: string) => {
    try {
        const { data } = await api.post<Player>("player", { name });
        return data || null
    } catch (error) {
        return Promise.reject(error)
    }
}