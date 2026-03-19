import type { AlertThresholds } from "../types";

interface Props {
  open: boolean;
  onClose: () => void;
  interval: number;
  onIntervalChange: (ms: number) => void;
  thresholds: AlertThresholds;
  onThresholdsChange: (t: AlertThresholds) => void;
}

const INTERVALS = [
  { label: "1s", value: 1000 },
  { label: "2s", value: 2000 },
  { label: "5s", value: 5000 },
  { label: "10s", value: 10000 },
];

export default function SettingsPanel({
  open,
  onClose,
  interval,
  onIntervalChange,
  thresholds,
  onThresholdsChange,
}: Props) {
  if (!open) return null;

  const update = (key: keyof AlertThresholds, value: number) => {
    onThresholdsChange({ ...thresholds, [key]: value });
  };

  return (
    <div className="settings-overlay" onClick={onClose}>
      <div className="settings-panel" onClick={(e) => e.stopPropagation()}>
        <div className="settings-header">
          <h2>⚙ Settings</h2>
          <button className="icon-btn" onClick={onClose}>✕</button>
        </div>

        <div className="settings-section">
          <h3>📡 Refresh Rate</h3>
          <div className="interval-buttons">
            {INTERVALS.map((i) => (
              <button
                key={i.value}
                className={`interval-btn ${interval === i.value ? "active" : ""}`}
                onClick={() => onIntervalChange(i.value)}
              >
                {i.label}
              </button>
            ))}
          </div>
        </div>

        <div className="settings-section">
          <h3>🔔 Alert Thresholds</h3>

          <div className="threshold-group">
            <label>CPU Warning: <strong>{thresholds.cpuWarning}%</strong></label>
            <input type="range" min={10} max={100} value={thresholds.cpuWarning} onChange={(e) => update("cpuWarning", +e.target.value)} />
          </div>
          <div className="threshold-group">
            <label>CPU Critical: <strong>{thresholds.cpuCritical}%</strong></label>
            <input type="range" min={10} max={100} value={thresholds.cpuCritical} onChange={(e) => update("cpuCritical", +e.target.value)} />
          </div>
          <div className="threshold-group">
            <label>RAM Warning: <strong>{thresholds.memWarning}%</strong></label>
            <input type="range" min={10} max={100} value={thresholds.memWarning} onChange={(e) => update("memWarning", +e.target.value)} />
          </div>
          <div className="threshold-group">
            <label>RAM Critical: <strong>{thresholds.memCritical}%</strong></label>
            <input type="range" min={10} max={100} value={thresholds.memCritical} onChange={(e) => update("memCritical", +e.target.value)} />
          </div>
          <div className="threshold-group">
            <label>Disk Warning: <strong>{thresholds.diskWarning}%</strong></label>
            <input type="range" min={10} max={100} value={thresholds.diskWarning} onChange={(e) => update("diskWarning", +e.target.value)} />
          </div>
          <div className="threshold-group">
            <label>Disk Critical: <strong>{thresholds.diskCritical}%</strong></label>
            <input type="range" min={10} max={100} value={thresholds.diskCritical} onChange={(e) => update("diskCritical", +e.target.value)} />
          </div>
        </div>
      </div>
    </div>
  );
}
