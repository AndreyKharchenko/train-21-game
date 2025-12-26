import { io, Socket } from 'socket.io-client';
import type { ClientToServerEvents, ServerToClientEvents } from '../api/models/websocket';

const socket: Socket<ServerToClientEvents, ClientToServerEvents> = io(import.meta.env.VITE_WEBSOCKET_BASE_URL);

export default socket;