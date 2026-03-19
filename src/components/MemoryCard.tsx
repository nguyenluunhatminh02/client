import Card from "./Card";
import StatRow from "./StatRow";
import ProgressBar from "./ProgressBar";
import HistoryChart from "./HistoryChart";
import type { MemoryInfo } from "../types";

interface Props {
  memory: MemoryInfo;
  history?: number[];
}

export default function MemoryCard({ memory, history }: Props) {
  return (
    <Card icon="📈" title="Memory (RAM)">
      <StatRow label="Total" value={`${memory.totalGB} GB`} />
      <StatRow label="Used" value={`${memory.usedGB} GB`} />
      <StatRow label="Free" value={`${memory.freeGB} GB`} />
      <ProgressBar label="Usage" percent={memory.usagePercent} />
      {history && history.length > 1 && (
        <HistoryChart data={history} color="var(--green)" label="RAM History (30s)" />
      )}
    </Card>
  );
}
