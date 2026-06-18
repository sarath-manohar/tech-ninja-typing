const pieces = Array.from({ length: 42 }, (_, index) => ({
  id: index,
  left: `${(index * 23) % 100}%`,
  delay: `${(index % 9) * 0.12}s`,
  duration: `${2.2 + (index % 5) * 0.25}s`,
  color: ["#22d3ee", "#a855f7", "#facc15", "#34d399", "#fb7185"][index % 5]
}));

export default function Confetti() {
  return (
    <div className="pointer-events-none fixed inset-0 z-30 overflow-hidden">
      {pieces.map((piece) => (
        <span
          key={piece.id}
          className="absolute top-[-20px] h-3 w-2 rounded-sm"
          style={{
            left: piece.left,
            backgroundColor: piece.color,
            animation: `confettiFall ${piece.duration} ease-in ${piece.delay} forwards`
          }}
        />
      ))}
      <style>{`
        @keyframes confettiFall {
          0% { transform: translateY(-20px) rotate(0deg); opacity: 1; }
          100% { transform: translateY(110vh) rotate(720deg); opacity: 0; }
        }
      `}</style>
    </div>
  );
}
