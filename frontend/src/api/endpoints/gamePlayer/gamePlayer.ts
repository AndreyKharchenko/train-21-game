import { api } from "../../instance";
import type { CreateGamePlayerParams, GamePlayer } from "../../models/gamePlayer";

export const createGamePlayer = async (params: CreateGamePlayerParams) => {
    try {
        const { data } = await api.post<GamePlayer>("game-player", params);
        return data || null
    } catch (error) {
        return Promise.reject(error)
    }
}