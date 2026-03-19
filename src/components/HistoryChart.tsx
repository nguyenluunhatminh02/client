interface Props {
  data: number[];
  color: string;
  height?: number;
  label: string;
}

export default function HistoryChart({ data, color, height = 40, label }: Props) {
  if (data.length < 2) return null;

  const max = 100;
  const width = 200;
  const points = data
    .map((v, i) => {
      const x = (i / (data.length - 1)) * width;
      const y = height - (v / max) * height;
      return `${x},${y}`;
    })
    .join(" ");

  const areaPoints = `0,${height} ${points} ${width},${height}`;

  return (
    <div className="history-chart">
      <span className="chart-label">{label}</span>
      <svg
        width="100%"
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        preserveAspectRatio="none"
      >
        <polygon points={areaPoints} fill={color} opacity="0.15" />
        <polyline
          points={points}
          fill="none"
          stroke={color}
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  );
}
