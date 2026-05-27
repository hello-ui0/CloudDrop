import { Link, NavLink } from "react-router-dom";
import { CloudDownload, History, Info } from "lucide-react";

export default function Navbar() {
  const link = ({ isActive }) =>
    `px-3 py-2 rounded-xl text-sm transition ${
      isActive
        ? "bg-white/10 text-white"
        : "text-white/60 hover:text-white hover:bg-white/5"
    }`;

  return (
    <header className="sticky top-0 z-30 px-4 pt-4">
      <nav className="glass max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-neon-purple to-neon-blue grid place-items-center shadow-glow">
            <CloudDownload className="w-5 h-5 text-white" />
          </div>
          <div className="font-semibold tracking-tight">CloudDrop</div>
        </Link>
        <div className="flex items-center gap-1">
          <NavLink to="/" end className={link}>Home</NavLink>
          <NavLink to="/history" className={link}>
            <span className="inline-flex items-center gap-1"><History className="w-4 h-4"/>History</span>
          </NavLink>
          <NavLink to="/about" className={link}>
            <span className="inline-flex items-center gap-1"><Info className="w-4 h-4"/>About</span>
          </NavLink>
        </div>
      </nav>
    </header>
  );
}
