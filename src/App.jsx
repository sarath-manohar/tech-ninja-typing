import { Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Difficulty from "./pages/Difficulty.jsx";
import Game from "./pages/Game.jsx";
import Home from "./pages/Home.jsx";
import Result from "./pages/Result.jsx";

export default function App() {
  return (
    <div className="min-h-screen overflow-hidden bg-[#070816] text-white">
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_18%_12%,rgba(59,130,246,0.28),transparent_28%),radial-gradient(circle_at_82%_20%,rgba(168,85,247,0.25),transparent_30%),linear-gradient(135deg,#050713_0%,#0f102b_44%,#040514_100%)]" />
      <div className="fixed inset-0 -z-10 opacity-30 [background-image:linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] [background-size:44px_44px]" />
      <Navbar />
      <main className="min-h-screen px-4 pb-8 pt-24 sm:px-6 lg:px-8">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/difficulty" element={<Difficulty />} />
          <Route path="/game/:difficulty" element={<Game />} />
          <Route path="/result" element={<Result />} />
        </Routes>
      </main>
    </div>
  );
}
