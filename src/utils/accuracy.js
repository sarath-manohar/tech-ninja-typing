export function calculateAccuracy(original, answer) {
  const originalWords = original.trim().toLowerCase().split(/\s+/);
  const answerWords = answer.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const correctWords = originalWords.reduce((count, word, index) => {
    return count + (answerWords[index] === word ? 1 : 0);
  }, 0);

  return Math.round((correctWords / originalWords.length) * 100);
}

export function getAccuracyColor(accuracy) {
  if (accuracy > 80) return "text-emerald-300";
  if (accuracy >= 50) return "text-yellow-300";
  return "text-red-300";
}

export function getPerformanceBadge(accuracy) {
  if (accuracy >= 95) return "Ninja Master 🥷🔥";
  if (accuracy >= 80) return "Tech Warrior ⚡";
  if (accuracy >= 60) return "Rising Coder 🚀";
  return "Keep Practicing 💻";
}
