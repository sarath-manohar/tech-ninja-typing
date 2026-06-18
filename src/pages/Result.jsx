import { motion } from "framer-motion";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import Confetti from "../components/Confetti.jsx";
import { getAccuracyColor, getPerformanceBadge } from "../utils/accuracy.js";
import { playSound } from "../utils/audio.js";

export default function Result() {
  const { state } = useLocation();
  const navigate = useNavigate();

  if (!state) return <Navigate to="/" replace />;

  const badge = getPerformanceBadge(state.accuracy);
  const resultLabel = state.correct ? "Correct" : "Wrong";

  const go = (path) => {
    playSound("click");
    navigate(path);
  };

  return (
    <section className="mx-auto flex min-h-[calc(100vh-7rem)] max-w-5xl items-center justify-center">
      {state.accuracy > 90 && <Confetti />}
      <motion.div
        initial={{ opacity: 0, y: 28, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        className="glass w-full rounded-[2rem] p-5 sm:p-8 lg:p-10"
      >
        <div className="text-center">
          <p className="text-sm font-bold uppercase tracking-[0.26em] text-cyan-200">GAME COMPLETED</p>
          <h1 className="mt-3 font-display text-4xl font-black text-white neon-text sm:text-6xl">{resultLabel}</h1>
          <p className="mt-4 text-2xl font-black text-white">{badge}</p>
          <p className={`mt-3 font-display text-5xl font-black ${getAccuracyColor(state.accuracy)}`}>
            Accuracy: {state.accuracy}%
          </p>
        </div>

        <div className="mt-9 grid gap-4 lg:grid-cols-2">
          <ResultCard label="Difficulty" value={state.difficulty} />
          <ResultCard label="Performance Badge" value={badge} />
          <ResultCard label="Original Sentence" value={state.original} wide />
          <ResultCard label="Your Answer" value={state.answer || "No answer submitted"} wide />
        </div>

        <div className="mt-9 grid gap-3 sm:grid-cols-3">
          <button className="secondary-button" onClick={() => go(`/game/${state.difficulty.toLowerCase()}`)}>
            Play Again
          </button>
          <button className="secondary-button" onClick={() => go("/difficulty")}>
            Change Difficulty
          </button>
          <button className="secondary-button" onClick={() => go("/")}>
            Back To Home
          </button>
        </div>
      </motion.div>
    </section>
  );
}

function ResultCard({ label, value, wide = false }) {
  return (
    <div className={`rounded-2xl border border-white/10 bg-black/25 p-5 ${wide ? "lg:col-span-2" : ""}`}>
      <p className="text-xs font-bold uppercase tracking-[0.22em] text-white/45">{label}</p>
      <p className="mt-3 text-lg font-semibold leading-8 text-white">{value}</p>
    </div>
  );
}
