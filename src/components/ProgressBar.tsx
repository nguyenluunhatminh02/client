interface Props {
  percent: number;
  label: string;
}

function barColor(pct: number): string {
  if (pct < 50) return "green";
  if (pct < 80) return "yellow";
  return "red";
}

export default function ProgressBar({ percent, label }: Props) {
  return (
    <>
      <div className="stat-row">
        <span className="stat-label">{label}</span>
        <span className="stat-value">{percent}%</span>
      </div>
      <div className="bar-container">
        <div
          className={`bar-fill ${barColor(percent)}`}
          style={{ width: `${percent}%` }}
        />
      </div>
    </>
  );
}
