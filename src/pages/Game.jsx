import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { Navigate, useNavigate, useParams } from "react-router-dom";
import Timer from "../components/Timer.jsx";
import { sentenceData } from "../data/sentences.js";
import { calculateAccuracy, getAccuracyColor } from "../utils/accuracy.js";
import { playSound } from "../utils/audio.js";

export default function Game() {
  const { difficulty } = useParams();
  const navigate = useNavigate();
  const config = sentenceData[difficulty];
  const [timeLeft, setTimeLeft] = useState(config?.time || 0);
 const [showInput, setShowInput] = useState(false);
  const [answer, setAnswer] = useState("");

  const sentence = useMemo(() => {
    if (!config) return "";
    return config.sentences[Math.floor(Math.random() * config.sentences.length)];
  }, [config]);

  useEffect(() => {
    if (!config ||null) return undefined;

    if (timeLeft === 0) {
      playSound("finish");
      setShowInput(true);
      return undefined;
    }

    const interval = window.setInterval(() => {
      setTimeLeft((value) => Math.max(0, value - 1));
    }, 1000);

    return () => window.clearInterval(interval);
  }, [config, timeLeft]);

  if (!config) return <Navigate to="/difficulty" replace />;

  const submitAnswer = (event) => {
    event.preventDefault();
    const accuracy = calculateAccuracy(sentence, answer);
    playSound(accuracy >= 80 ? "correct" : "wrong");
    navigate("/result", {
      state: {
        difficulty: config.label,
        original: sentence,
        answer,
        accuracy,
        correct: accuracy === 100
      }
    });
  };

  return (
    <section className="mx-auto flex min-h-[calc(100vh-7rem)] max-w-4xl items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass w-full rounded-[2rem] p-5 sm:p-8 lg:p-10"
      >
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-cyan-200">Active Mission</p>
            <h1 className="mt-2 font-display text-3xl font-black text-white sm:text-4xl">{config.label} Mode</h1>
          </div>
          <span className={`w-fit rounded-full bg-gradient-to-r ${config.theme} px-4 py-2 text-sm font-black text-white shadow-lg`}>
            {config.description}
          </span>
        </div>

        <Timer timeLeft={timeLeft} totalTime={config.time} color={config.theme} />

        <div className="mt-8 min-h-[260px] rounded-3xl border border-white/10 bg-black/25 p-5 sm:p-8">
          <AnimatePresence mode="wait">
         
             { !showInput?<motion.div
                key="sentence"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, y: -20 }}
                className="flex min-h-[190px] items-center justify-center"
              >
                <p className="text-center text-2xl font-bold leading-relaxed text-white sm:text-3xl">{sentence}</p>
              </motion.div>:
              <div className="div">
                <h1>Time Out!!</h1>
              </div>
}
              {/* <motion.form
              //   key="input"
              //   initial={{ opacity: 0, y: 24 }}
              //   animate={{ opacity: 1, y: 0 }}
              //   onSubmit={submitAnswer}
              //   className="space-y-5"
              // >
              //   <div>
              //     <p className="font-display text-2xl font-black text-cyan-100">Now type the sentence from memory</p>
              //     <p className="mt-2 text-sm text-white/55">Match each word in the same order for maximum accuracy.</p>
              //   </div>
              //   <textarea
              //     value={answer}
              //     onChange={(event) => setAnswer(event.target.value)}
              //     autoFocus
              //     rows={5}
              //     className="w-full resize-none rounded-2xl border border-cyan-300/25 bg-white/10 p-4 text-lg text-white outline-none transition placeholder:text-white/35 focus:border-cyan-300 focus:ring-4 focus:ring-cyan-300/15"
              //     placeholder="Type your remembered sentence here..."
              //   />
              //   <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              //     <p className={`font-bold ${getAccuracyColor(calculateAccuracy(sentence, answer))}`}>
              //       Live Accuracy: {calculateAccuracy(sentence, answer)}%
              //     </p>
              //     <button className="primary-button" type="submit">Submit</button>
              //   </div>
              // </motion.form> */}
            
            
          </AnimatePresence>
        </div>
      </motion.div>
    </section>
  );
}
