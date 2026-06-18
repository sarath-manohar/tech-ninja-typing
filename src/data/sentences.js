export const sentenceData = {
  easy: {
    label: "Easy",
    description: "6-10 Words",
    time: 15,
    theme: "from-emerald-400 to-lime-500",
    glow: "shadow-emerald-500/30",
    sentences: [
      "JavaScript is a powerful programming language",
      "React helps developers build interactive interfaces",
      "Practice coding every day to improve skills",
      "The internet connects millions of devices worldwide",
      "Technology changes the world at a rapid pace"
    ]
  },
  medium: {
    label: "Medium",
    description: "12-18 Words",
    time: 25,
    theme: "from-amber-400 to-orange-500",
    glow: "shadow-orange-500/30",
    sentences: [
      "React components help developers create reusable user interface elements efficiently",
      "Consistent practice and learning new concepts are essential for software development",
      "Web applications can provide powerful experiences through responsive and dynamic interfaces",
      "Students sharpen their focus when memory challenges feel fast playful and rewarding",
      "Clean code and strong typing habits help teams build reliable products faster"
    ]
  },
  hard: {
    label: "Hard",
    description: "20-30 Words",
    time: 40,
    theme: "from-rose-500 to-red-600",
    glow: "shadow-red-500/30",
    sentences: [
      "Modern web development requires understanding component architecture state management asynchronous programming and performance optimization to build scalable applications",
      "Successful students learn to read technical details carefully remember important patterns and type precise answers under pressure with confidence",
      "Building futuristic interfaces demands thoughtful design responsive layouts smooth animation accessible interactions and disciplined testing across many device sizes"
    ]
  }
};

export const difficulties = Object.entries(sentenceData).map(([id, item]) => ({
  id,
  ...item
}));
