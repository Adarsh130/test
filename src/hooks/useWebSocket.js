import { useEffect, useRef } from 'react';

export default function useWebSocket(url, { onMessage, onError } = {}) {
  const wsRef = useRef(null);

  useEffect(() => {
    if (!url) return;
    const ws = new WebSocket(url);
    wsRef.current = ws;
    ws.onmessage = (evt) => onMessage && onMessage(evt);
    ws.onerror = (e) => onError && onError(e);
    return () => { try { ws.close(); } catch (_) {} };
  }, [url, onMessage, onError]);

  return wsRef;
}


