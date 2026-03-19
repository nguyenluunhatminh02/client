import Card from "./Card";

export default function UptimeCard({ formatted }: { formatted: string }) {
  return (
    <Card icon="⏰" title="Uptime">
      <div className="big-number">{formatted}</div>
    </Card>
  );
}
