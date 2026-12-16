export function Sparkline({
  values,
  className = "h-6 w-16",
}: {
  values: number[];
  className?: string;
}) {
  if (values.length < 2) return null;

  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = Math.max(max - min, 1);
  const width = 64;
  const height = 24;
  const pad = 2;

  const points = values
    .map((value, index) => {
      const x =
        pad + (index / (values.length - 1)) * (width - pad * 2);
      const y =
        height - pad - ((value - min) / range) * (height - pad * 2);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");

  const rising = values[values.length - 1]! >= values[0]!;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className={className}
      aria-hidden
    >
      <polyline
        fill="none"
        stroke={rising ? "var(--vs-higher)" : "var(--vs-lower)"}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={points}
      />
    </svg>
  );
}
