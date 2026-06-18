import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { playSound } from "../utils/audio.js";

export default function Home() {
  const navigate = useNavigate();

  const startGame = () => {
    playSound("click");
    navigate("/difficulty");
  };

  return (
    <section className="mx-auto flex min-h-[calc(100vh-7rem)] max-w-6xl items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: 32, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="relative w-full overflow-hidden rounded-[2rem] border border-white/15 bg-white/10 p-6 text-center shadow-neon backdrop-blur-2xl sm:p-10 lg:p-16"
      >
        <div className="absolute inset-x-0 top-0 h-px animate-scan bg-gradient-to-r from-transparent via-cyan-300 to-transparent" />
        <motion.div animate={{ y: [0, -12, 0] }} transition={{ duration: 4, repeat: Infinity }} className="mx-auto mb-6 grid h-24 w-24 place-items-center rounded-3xl border border-cyan-300/30 bg-cyan-300/10 text-6xl shadow-neon sm:h-28 sm:w-28">
          🥷
        </motion.div>
        <h1 className="font-display text-5xl font-black tracking-normal text-white neon-text sm:text-7xl lg:text-8xl">
          🥷 TECH NINJA
        </h1>
        <p className="mt-5 text-xl font-bold text-cyan-100 sm:text-3xl">Test Your Memory & Typing Skills</p>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-white/72 sm:text-lg">
          Read carefully, remember the sentence, and type it back before time runs out!
        </p>
        <motion.button
          whileTap={{ scale: 0.94 }}
          onClick={startGame}
          className="primary-button mt-10 animate-glow"
        >
          START GAME
        </motion.button>
      </motion.div>
    </section>
  );
}
