import { Routes, Route } from "react-router-dom";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Navbar from "./components/Navbar.jsx";
import Background from "./components/Background.jsx";
import InstallPrompt from "./components/InstallPrompt.jsx";
import Splash from "./components/Splash.jsx";
import Home from "./pages/Home.jsx";
import History from "./pages/History.jsx";
import About from "./pages/About.jsx";

export default function App() {
  const [booting, setBooting] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setBooting(false), 1100);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      <Background />
      <AnimatePresence mode="wait">
        {booting ? (
          <Splash key="splash" />
        ) : (
          <motion.div
            key="app"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.45 }}
            className="min-h-screen flex flex-col"
          >
            <Navbar />
            <main className="flex-1 max-w-5xl w-full mx-auto px-4 pb-24 pt-6">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/history" element={<History />} />
                <Route path="/about" element={<About />} />
              </Routes>
            </main>
            <InstallPrompt />
            <footer className="text-center text-xs text-white/40 pb-6">
              CloudDrop © 2026 — Use responsibly. Respect copyright.
            </footer>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
