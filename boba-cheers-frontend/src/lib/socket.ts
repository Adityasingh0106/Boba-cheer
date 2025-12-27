import { io, Socket } from 'socket.io-client';

const SOCKET_URL = process.env.NEXT_PUBLIC_WS_URL || 'ws://localhost:8000';

let kitchenSocket: Socket | null = null;
let userSocket: Socket | null = null;

/**
 * Initialize Kitchen Socket (for Store Admins)
 */
export const initKitchenSocket = (outletId: string) => {
  if (kitchenSocket?.connected) {
    return kitchenSocket;
  }

  kitchenSocket = io(`${SOCKET_URL}/kitchen`, {
    transports: ['websocket', 'polling'],
    reconnection: true,
    reconnectionAttempts: 5,
    reconnectionDelay: 1000,
  });

  kitchenSocket.on('connect', () => {
    console.log('🔌 Kitchen socket connected');
    kitchenSocket?.emit('join-outlet', outletId);
  });

  kitchenSocket.on('joined', (data) => {
    console.log('✅ Joined outlet room:', data);
  });

  kitchenSocket.on('disconnect', () => {
    console.log('❌ Kitchen socket disconnected');
  });

  kitchenSocket.on('connect_error', (error) => {
    console.error('Socket connection error:', error);
  });

  return kitchenSocket;
};

/**
 * Listen for new orders (Kitchen Dashboard)
 */
export const onNewOrder = (callback: (orderData: any) => void) => {
  if (!kitchenSocket) {
    console.warn('Kitchen socket not initialized');
    return;
  }

  kitchenSocket.on('new-order', callback);
};

/**
 * Emit order status update (Kitchen Dashboard)
 */
export const updateOrderStatus = (data: { orderId: string; status: string }) => {
  if (!kitchenSocket?.connected) {
    console.warn('Kitchen socket not connected');
    return;
  }

  kitchenSocket.emit('update-order-status', data);
};

/**
 * Disconnect kitchen socket
 */
export const disconnectKitchenSocket = () => {
  if (kitchenSocket) {
    kitchenSocket.disconnect();
    kitchenSocket = null;
  }
};

/**
 * Initialize User Socket (for Customers)
 */
export const initUserSocket = () => {
  if (userSocket?.connected) {
    return userSocket;
  }

  userSocket = io(`${SOCKET_URL}/user`, {
    transports: ['websocket', 'polling'],
    reconnection: true,
    reconnectionAttempts: 5,
    reconnectionDelay: 1000,
  });

  userSocket.on('connect', () => {
    console.log('🔌 User socket connected');
  });

  userSocket.on('disconnect', () => {
    console.log('❌ User socket disconnected');
  });

  return userSocket;
};

/**
 * Track a specific order (Customer)
 */
export const trackOrder = (orderId: string) => {
  if (!userSocket?.connected) {
    initUserSocket();
  }

  userSocket?.emit('track-order', orderId);
};

/**
 * Listen for order status updates (Customer)
 */
export const onStatusUpdate = (callback: (data: any) => void) => {
  if (!userSocket) {
    console.warn('User socket not initialized');
    return;
  }

  userSocket.on('status-update', callback);
};

/**
 * Disconnect user socket
 */
export const disconnectUserSocket = () => {
  if (userSocket) {
    userSocket.disconnect();
    userSocket = null;
  }
};







