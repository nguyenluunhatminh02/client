import type { AlertItem } from "../types";

interface Props {
  alerts: AlertItem[];
  onDismiss: (id: number) => void;
  onClearAll: () => void;
}

export default function AlertToast({ alerts, onDismiss, onClearAll }: Props) {
  if (alerts.length === 0) return null;

  return (
    <div className="alert-container">
      <div className="alert-header">
        <span>🔔 Alerts ({alerts.length})</span>
        <button className="icon-btn small" onClick={onClearAll}>
          Clear All
        </button>
      </div>
      {alerts.slice(0, 5).map((a) => (
        <div key={a.id} className={`alert-toast ${a.type}`}>
          <span>{a.message}</span>
          <button className="alert-dismiss" onClick={() => onDismiss(a.id)}>
            ✕
          </button>
        </div>
      ))}
      {alerts.length > 5 && (
        <div className="alert-more">+{alerts.length - 5} more alerts</div>
      )}
    </div>
  );
}
