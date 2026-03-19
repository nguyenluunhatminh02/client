import { useEffect, useRef, useState } from "react";
import type { SystemInfo, SystemHistory } from "./types";

export function useSystemInfo(interval: number = 2000, onData?: (data: SystemInfo) => void, enabled: boolean = true) {
  const [data, setData] = useState<SystemInfo | null>(null);
  const [connected, setConnected] = useState(false);
  const [history, setHistory] = useState<SystemHistory>({ cpuHistory: [], memHistory: [] });
  const esRef = useRef<EventSource | null>(null);
  const onDataRef = useRef(onData);
  onDataRef.current = onData;

  useEffect(() => {
    if (!enabled) return;
    let cancelled = false;

    function connect() {
      if (cancelled) return;
      const apiBase = import.meta.env.VITE_API_BASE_URL || "";
      const es = new EventSource(`${apiBase}/api/system-info?interval=${interval}`);
      esRef.current = es;

      es.onopen = () => { if (!cancelled) setConnected(true); };

      es.onmessage = (event) => {
        if (cancelled) return;
        const parsed: SystemInfo = JSON.parse(event.data);
        setData(parsed);
        setHistory((prev) => ({
          cpuHistory: [...prev.cpuHistory, parsed.cpu.usagePercent].slice(-30),
          memHistory: [...prev.memHistory, parsed.memory.usagePercent].slice(-30),
        }));
        onDataRef.current?.(parsed);
      };

      es.onerror = () => {
        setConnected(false);
        es.close();
        if (!cancelled) setTimeout(connect, 3000);
      };
    }

    connect();

    return () => {
      cancelled = true;
      esRef.current?.close();
      setConnected(false);
    };
  }, [interval, enabled]);

  return { data, connected, history };
}
