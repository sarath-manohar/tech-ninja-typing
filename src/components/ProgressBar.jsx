export default function ProgressBar({ percentage, color = "from-cyan-400 to-fuchsia-500" }) {
  return (
    <div className="h-3 w-full overflow-hidden rounded-full border border-white/10 bg-black/30">
      <div
        className={`h-full rounded-full bg-gradient-to-r ${color} transition-all duration-1000 ease-linear`}
        style={{ width: `${Math.max(0, Math.min(100, percentage))}%` }}
      />
    </div>
  );
}
