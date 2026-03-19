import Card from "./Card";
import StatRow from "./StatRow";
import type { OsInfo } from "../types";

export default function OsCard({ os }: { os: OsInfo }) {
  return (
    <Card icon="💻" title="Operating System">
      <StatRow label="Platform" value={os.platform} />
      <StatRow label="Type" value={os.type} />
      <StatRow label="Release" value={os.release} />
      <StatRow label="Architecture" value={os.arch} />
      <StatRow label="Hostname" value={os.hostname} />
    </Card>
  );
}
