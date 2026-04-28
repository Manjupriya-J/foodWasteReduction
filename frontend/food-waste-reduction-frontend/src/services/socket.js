import { io } from 'socket.io-client';
import { getCurrentUser } from './authService';

const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000';
let socket = null;

/**
 * Connect socket after user authentication
 */
export function connectAfterAuth(token) {
  // If already connected, reuse socket
  if (socket && socket.connected) return socket;

  socket = io(SOCKET_URL, {
    auth: { token },
    transports: ['websocket']
  });

  socket.on('connect', () => {
    const user = getCurrentUser();
    if (user && user.id && user.name) {
      // Emit both ID and name
      socket.emit('join', { id: user.id, name: user.name });
    }
    console.log('⚡ Socket connected:', socket.id);
  });

  socket.on('disconnect', () => {
    console.log('❌ Socket disconnected');
  });

  return socket;
}

/**
 * Get the current socket instance
 */
export function getSocket() {
  return socket;
}

export default { connectAfterAuth, getSocket };
