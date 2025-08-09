import { SOCKET_BASE_URL } from '@constants';

const ws = new WebSocket(SOCKET_BASE_URL);

ws.onopen = () => {};

ws.onmessage = (message) => {};

ws.onclose = () => {};

const socketService = {
  call: (type, data) => {
    try {
      ws.send(JSON.stringify({ type, ...data }));
    } catch {}
  },
};

export default socketService;
