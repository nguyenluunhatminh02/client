import { useState, useEffect, useRef, useCallback } from "react";
import type { SystemInfo, AlertThresholds, AlertItem } from "./types";

const DEFAULT_THRESHOLDS: AlertThresholds = {
  cpuWarning: 70,
  cpuCritical: 90,
  memWarning: 70,
  memCritical: 90,
  diskWarning: 80,
  diskCritical: 95,
};

export function useAlerts() {
  const [alerts, setAlerts] = useState<AlertItem[]>([]);
  const [thresholds, setThresholds] = useState<AlertThresholds>(() => {
    try {
      const saved = localStorage.getItem("sm-thresholds");
      return saved ? JSON.parse(saved) : DEFAULT_THRESHOLDS;
    } catch {
      return DEFAULT_THRESHOLDS;
    }
  });
  const idRef = useRef(0);
  const lastCheckRef = useRef(0);

  useEffect(() => {
    localStorage.setItem("sm-thresholds", JSON.stringify(thresholds));
  }, [thresholds]);

  const checkData = useCallback((data: SystemInfo) => {
    const now = Date.now();
    if (now - lastCheckRef.current < 5000) return;
    lastCheckRef.current = now;

    const newAlerts: AlertItem[] = [];

    if (data.cpu.usagePercent >= thresholds.cpuCritical) {
      newAlerts.push({ id: ++idRef.current, type: "critical", message: `⚠ CPU Critical: ${data.cpu.usagePercent}%`, timestamp: now });
    } else if (data.cpu.usagePercent >= thresholds.cpuWarning) {
      newAlerts.push({ id: ++idRef.current, type: "warning", message: `⚡ CPU Warning: ${data.cpu.usagePercent}%`, timestamp: now });
    }

    if (data.memory.usagePercent >= thresholds.memCritical) {
      newAlerts.push({ id: ++idRef.current, type: "critical", message: `⚠ RAM Critical: ${data.memory.usagePercent}%`, timestamp: now });
    } else if (data.memory.usagePercent >= thresholds.memWarning) {
      newAlerts.push({ id: ++idRef.current, type: "warning", message: `📈 RAM Warning: ${data.memory.usagePercent}%`, timestamp: now });
    }

    for (const disk of data.disk) {
      if (disk.usagePercent >= thresholds.diskCritical) {
        newAlerts.push({ id: ++idRef.current, type: "critical", message: `⚠ Disk ${disk.drive} Critical: ${disk.usagePercent}%`, timestamp: now });
      } else if (disk.usagePercent >= thresholds.diskWarning) {
        newAlerts.push({ id: ++idRef.current, type: "warning", message: `💾 Disk ${disk.drive} Warning: ${disk.usagePercent}%`, timestamp: now });
      }
    }

    if (newAlerts.length > 0) {
      setAlerts((prev) => [...newAlerts, ...prev].slice(0, 50));
    }
  }, [thresholds]);

  const dismiss = (id: number) => setAlerts((prev) => prev.filter((a) => a.id !== id));
  const clearAll = () => setAlerts([]);

  return { alerts, thresholds, setThresholds, dismiss, clearAll, checkData };
}
