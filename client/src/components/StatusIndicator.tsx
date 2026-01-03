import { cn } from "@/lib/utils";

interface StatusIndicatorProps {
  value: number;
  label: string;
  unit?: string;
  status?: "good" | "moderate" | "poor";
}

export function StatusIndicator({ value, label, unit, status = "good" }: StatusIndicatorProps) {
  const statusColors = {
    good: "bg-green-500 shadow-[0_0_15px_rgba(34,197,94,0.5)]",
    moderate: "bg-yellow-500 shadow-[0_0_15px_rgba(234,179,8,0.5)]",
    poor: "bg-red-500 shadow-[0_0_15px_rgba(239,68,68,0.5)]",
  };

  return (
    <div className="flex items-center justify-between py-3 group">
      <div className="flex items-center gap-3">
        <div className={cn("w-2 h-2 rounded-full transition-all duration-300 group-hover:scale-125", statusColors[status])} />
        <span className="text-sm font-medium text-white/70">{label}</span>
      </div>
      <div className="flex items-baseline gap-1">
        <span className="text-xl font-bold font-display text-white">{value}</span>
        {unit && <span className="text-xs text-white/40">{unit}</span>}
      </div>
    </div>
  );
}

interface CircularProgressProps {
  value: number; // 0-100
  size?: number;
  strokeWidth?: number;
  label: string;
  subLabel?: string;
  color?: string;
}

export function CircularProgress({ 
  value, 
  size = 120, 
  strokeWidth = 8,
  label,
  subLabel,
  color = "text-primary"
}: CircularProgressProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (value / 100) * circumference;

  return (
    <div className="relative flex flex-col items-center justify-center">
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="rotate-[-90deg]"
      >
        {/* Background Circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          className="text-white/10"
        />
        {/* Progress Circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className={cn("transition-all duration-1000 ease-out", color)}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-3xl font-bold font-display text-white">{value}</span>
        {subLabel && <span className="text-xs text-white/50 mt-1">{subLabel}</span>}
      </div>
      <p className="mt-4 text-sm font-medium text-white/80">{label}</p>
    </div>
  );
}
