import ProgressBar from "./ProgressBar.jsx";

export default function Timer({ timeLeft, totalTime, color }) {
  const percentage = (timeLeft / totalTime) * 100;

  return (
    <div className="space-y-3">
      <div className="flex items-end justify-between gap-4">
        <span className="text-sm font-semibold uppercase tracking-[0.2em] text-white/60">Memory Timer</span>
        <span className="font-display text-4xl font-black text-cyan-200 neon-text">{timeLeft}</span>
      </div>
      <ProgressBar percentage={percentage} color={color} />
    </div>
  );
}
