interface ConfidenceGaugeProps {
  confidence: number;
  size?: number;
}

export function ConfidenceGauge({ confidence, size = 120 }: ConfidenceGaugeProps) {
  const percentage = Math.round(confidence * 100);
  const circumference = 2 * Math.PI * 45;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  const color = percentage >= 80 ? "hsl(var(--chart-1))" : percentage >= 60 ? "hsl(var(--chart-4))" : "hsl(var(--muted-foreground))";

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg className="transform -rotate-90" width={size} height={size}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r="45"
          stroke="hsl(var(--border))"
          strokeWidth="8"
          fill="none"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r="45"
          stroke={color}
          strokeWidth="8"
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          className="transition-all duration-500"
        />
      </svg>
      <div className="absolute flex flex-col items-center">
        <span className="text-2xl font-bold">{percentage}%</span>
        <span className="text-xs text-muted-foreground">confidence</span>
      </div>
    </div>
  );
}
