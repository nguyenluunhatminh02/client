import Card from "./Card";
import StatRow from "./StatRow";

const LABELS = ["1 min", "5 min", "15 min"];

export default function LoadCard({ loadAverage }: { loadAverage: number[] }) {
  const allZero = loadAverage.every((v) => v === 0);

  return (
    <Card icon="📊" title="Load Average">
      {allZero ? (
        <span className="stat-label">Not available on this platform</span>
      ) : (
        loadAverage.map((v, i) => (
          <StatRow key={LABELS[i]} label={LABELS[i]} value={v.toFixed(2)} />
        ))
      )}
    </Card>
  );
}
