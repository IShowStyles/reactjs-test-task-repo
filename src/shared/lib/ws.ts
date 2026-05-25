import { WS_BASE_URL } from '../constants/api';

export function createWebSocket(path: string): WebSocket {
  return new WebSocket(`${WS_BASE_URL}${path}`);
}
