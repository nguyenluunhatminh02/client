import Card from "./Card";
import StatRow from "./StatRow";
import ProgressBar from "./ProgressBar";
import type { DiskInfo } from "../types";

export default function DiskCard({ disks }: { disks: DiskInfo[] }) {
  return (
    <Card icon="💾" title="Disk Usage">
      {disks.length === 0 ? (
        <span className="stat-label">No disk data available</span>
      ) : (
        disks.map((d) => (
          <div key={d.drive} style={{ marginBottom: 14 }}>
            <strong>{d.drive}</strong>
            <StatRow label="Total" value={`${d.totalGB} GB`} />
            <StatRow label="Used" value={`${d.usedGB} GB`} />
            <StatRow label="Free" value={`${d.freeGB} GB`} />
            <ProgressBar label="Usage" percent={d.usagePercent} />
          </div>
        ))
      )}
    </Card>
  );
}
