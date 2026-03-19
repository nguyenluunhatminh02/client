import Card from "./Card";
import StatRow from "./StatRow";
import ProgressBar from "./ProgressBar";
import HistoryChart from "./HistoryChart";
import type { CpuInfo } from "../types";

interface Props {
  cpu: CpuInfo;
  history?: number[];
}

export default function CpuCard({ cpu, history }: Props) {
  return (
    <Card icon="⚡" title="CPU">
      <StatRow label="Model" value={cpu.model} />
      <StatRow label="Cores" value={cpu.cores} />
      <StatRow label="Speed" value={`${cpu.speed} MHz`} />
      <ProgressBar label="Usage" percent={cpu.usagePercent} />
      {history && history.length > 1 && (
        <HistoryChart data={history} color="var(--accent)" label="CPU History (30s)" />
      )}
    </Card>
  );
}
