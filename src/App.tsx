import { useState, useEffect, useCallback } from "react";
import { useSystemInfo } from "./useSystemInfo";
import { useTheme } from "./useTheme";
import { useAlerts } from "./useAlerts";
import OsCard from "./components/OsCard";
import UptimeCard from "./components/UptimeCard";
import MonitorsCard from "./components/MonitorsCard";
import CpuCard from "./components/CpuCard";
import MemoryCard from "./components/MemoryCard";
import DiskCard from "./components/DiskCard";
import NetworkCard from "./components/NetworkCard";
import LoadCard from "./components/LoadCard";
import ThemeToggle from "./components/ThemeToggle";
import SettingsPanel from "./components/SettingsPanel";
import AlertToast from "./components/AlertToast";
import KeyboardHelp from "./components/KeyboardHelp";
import "./App.css";

export default function App() {
  const [monitoring, setMonitoring] = useState(false);
  const [refreshInterval, setRefreshInterval] = useState(() =>
    parseInt(localStorage.getItem("sm-interval") || "2000")
  );
  const { alerts, thresholds, setThresholds, dismiss, clearAll, checkData } = useAlerts();
  const { data, connected, history } = useSystemInfo(refreshInterval, checkData, monitoring);
  const { theme, toggle: toggleTheme } = useTheme();

  const [settingsOpen, setSettingsOpen] = useState(false);
  const [alertsVisible, setAlertsVisible] = useState(true);
  const [helpOpen, setHelpOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleIntervalChange = (ms: number) => {
    setRefreshInterval(ms);
    localStorage.setItem("sm-interval", String(ms));
  };

  const exportData = useCallback(() => {
    if (!data) return;
    const json = JSON.stringify(data, null, 2);
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `system-monitor-${new Date().toISOString().slice(0, 19)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }, [data]);

  const copyToClipboard = useCallback(() => {
    if (!data) return;
    navigator.clipboard.writeText(JSON.stringify(data, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [data]);

  // Keyboard shortcuts
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      switch (e.key.toLowerCase()) {
        case "t": toggleTheme(); break;
        case "s": setSettingsOpen((v) => !v); break;
        case "e": exportData(); break;
        case "a": setAlertsVisible((v) => !v); break;
        case "?": setHelpOpen((v) => !v); break;
        case "escape":
          setSettingsOpen(false);
          setHelpOpen(false);
          break;
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [toggleTheme, exportData]);

  return (
    <>
      {!monitoring ? (
        <div className="landing">
          <div className="landing-card">
            <div className="landing-icon">⚙️</div>
            <h1 className="landing-title">System Monitor</h1>
            <p className="landing-desc">
              Real-time CPU, Memory, Disk, Network &amp; more — streamed live from your server.
            </p>
            <button className="start-btn" onClick={() => setMonitoring(true)}>
              ▶ Start Monitoring
            </button>
            <div className="landing-features">
              <span>📊 Live charts</span>
              <span>🔔 Alert thresholds</span>
              <span>🌙 Dark / Light theme</span>
              <span>⌨️ Keyboard shortcuts</span>
            </div>
          </div>
        </div>
      ) : (
        <>
          <header>
            <div className="header-top">
              <h1>&#9881; System Monitor</h1>
              <div className="header-actions">
                <ThemeToggle theme={theme} onToggle={toggleTheme} />
                <button className="icon-btn" onClick={exportData} title="Export JSON (E)">
                  📥
                </button>
                <button className="icon-btn" onClick={copyToClipboard} title="Copy to clipboard">
                  {copied ? "✅" : "📋"}
                </button>
                <button
                  className="icon-btn"
                  onClick={() => setAlertsVisible((v) => !v)}
                  title="Toggle alerts (A)"
                >
                  🔔
                  {alerts.length > 0 && <span className="badge">{alerts.length}</span>}
                </button>
                <button className="icon-btn" onClick={() => setSettingsOpen(true)} title="Settings (S)">
                  ⚙
                </button>
                <button className="icon-btn" onClick={() => setHelpOpen(true)} title="Keyboard shortcuts (?)">
                  ❓
                </button>
                <button className="icon-btn" onClick={() => setMonitoring(false)} title="Stop monitoring">
                  ⏹
                </button>
              </div>
            </div>
            <div id="status">
              <span className={`dot ${connected ? "connected" : "disconnected"}`} />
              <span>
                {connected && data
                  ? `Live \u2014 ${new Date(data.timestamp).toLocaleTimeString()} \u2014 ${refreshInterval / 1000}s refresh`
                  : "Connecting\u2026"}
              </span>
            </div>
          </header>

          {alertsVisible && (
            <AlertToast alerts={alerts} onDismiss={dismiss} onClearAll={clearAll} />
          )}

          {data ? (
            <div className="grid">
              <OsCard os={data.os} />
              <UptimeCard formatted={data.uptime.formatted} />
              <MonitorsCard monitors={data.monitors} />
              <CpuCard cpu={data.cpu} history={history.cpuHistory} />
              <MemoryCard memory={data.memory} history={history.memHistory} />
              <DiskCard disks={data.disk} />
              <NetworkCard interfaces={data.network} />
              <LoadCard loadAverage={data.loadAverage} />
            </div>
          ) : (
            <p className="center muted" style={{ marginTop: 80 }}>
              Connecting to server\u2026
            </p>
          )}

          <SettingsPanel
            open={settingsOpen}
            onClose={() => setSettingsOpen(false)}
            interval={refreshInterval}
            onIntervalChange={handleIntervalChange}
            thresholds={thresholds}
            onThresholdsChange={setThresholds}
          />

          <KeyboardHelp open={helpOpen} onClose={() => setHelpOpen(false)} />
        </>
      )}
    </>
  );
}
