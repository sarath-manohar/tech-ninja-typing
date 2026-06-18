import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { difficulties } from "../data/sentences.js";
import { playSound } from "../utils/audio.js";

export default function Difficulty() {
  const navigate = useNavigate();

  const chooseDifficulty = (difficulty) => {
    playSound("click");
    navigate(`/game/${difficulty}`);
  };

  return (
    <section className="mx-auto flex min-h-[calc(100vh-7rem)] max-w-6xl flex-col justify-center">
      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} className="text-center">
        <h1 className="font-display text-4xl font-black text-white neon-text sm:text-6xl">Choose Your Mission</h1>
        <p className="mt-4 text-white/65">Pick a memory level and enter the typing arena.</p>
      </motion.div>

      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {difficulties.map((difficulty, index) => (
          <motion.button
            key={difficulty.id}
            initial={{ opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.12 }}
            whileHover={{ y: -10, scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => chooseDifficulty(difficulty.id)}
            className={`glass group relative overflow-hidden rounded-3xl p-6 text-left shadow-2xl ${difficulty.glow}`}
          >
            <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${difficulty.theme}`} />
            <div className={`mb-8 grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br ${difficulty.theme} text-2xl font-black shadow-lg transition duration-300 group-hover:scale-110`}>
              {index + 1}
            </div>
            <h2 className="font-display text-3xl font-black text-white">{difficulty.label}</h2>
            <p className="mt-4 text-lg font-semibold text-white/80">{difficulty.description}</p>
            <p className="mt-2 text-sm uppercase tracking-[0.2em] text-white/55">{difficulty.time} Seconds</p>
            <div className="mt-8 h-px bg-gradient-to-r from-white/30 to-transparent" />
            <p className="mt-5 text-sm leading-6 text-white/60">
              Train focus, recall the sentence, and type with precision.
            </p>
          </motion.button>
        ))}
      </div>
    </section>
  );
}
