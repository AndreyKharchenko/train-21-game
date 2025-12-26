import type { CardGroup } from "../card";
import type { Game } from "../game";

export interface JoinedRoomResponse {
  canGetCard: boolean;
  cardsGroup: CardGroup[];
  game: Game;
}

export interface JoinRoomRequest {
  gameId: string;
  gamePlayerId: string;
  order: number;
}

export interface GatCardResponse {
  cardsGroup: CardGroup[];
}

export interface GatCardRequest {
  gameId: string;
  gamePlayerId: string;
}

export interface PassGamePlayerResponse {
  canGetCard: boolean;
  isWinner: boolean;
  isDraw: boolean;
  game: Game | null;
}

export interface ServerToClientEvents {
  joined_room: (data: JoinedRoomResponse) => void;
  get_card_response: (data: GatCardResponse) => void;
  pass_game_player_response: (data: PassGamePlayerResponse) => void;
  get_all_cards_response: (data: GatCardResponse) => void;
}

export interface ClientToServerEvents {
  join_room: (data: JoinRoomRequest) => void;
  get_card: (data: GatCardRequest) => void;
  pass_game_player: (data: JoinRoomRequest) => void;
  get_all_cards: (data: GatCardRequest) => void;
}