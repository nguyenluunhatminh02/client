import Card from "./Card";

export default function MonitorsCard({
  monitors,
}: {
  monitors: number | string;
}) {
  const isNA = monitors === "N/A" || monitors === 0;

  return (
    <Card icon="🖥" title="Monitors">
      {isNA ? (
        <>
          <div className="big-number" style={{ fontSize: "1.4rem", opacity: 0.5 }}>🖥️</div>
          <p className="center muted small">No display detected</p>
          <p className="center muted small" style={{ fontSize: "0.75rem", marginTop: 4 }}>Headless server</p>
        </>
      ) : (
        <>
          <div className="big-number">{monitors}</div>
          <p className="center muted small">screens connected</p>
        </>
      )}
    </Card>
  );
}
