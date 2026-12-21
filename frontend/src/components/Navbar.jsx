import { useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { Menu, X, UserCircle, PenLine } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const links = [["Home", "/"], ["Explore", "/explore"], ["About", "/about"]];
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();
  const pathname = useLocation().pathname;
  const isHome = pathname === "/";
  const navigate = useNavigate();
  const navClass = ({ isActive }) => `text-sm transition ${isHome ? "text-white hover:text-emerald-200" : "hover:text-emerald-800"} ${isActive ? `font-semibold ${isHome ? "text-emerald-200" : "text-emerald-900"}` : isHome ? "" : "text-stone-600"}`;
  const signOut = () => { logout(); navigate("/login"); };
  return (
    <header className={isHome ? "fixed inset-x-0 top-0 z-40 rounded-b-2xl border-b border-white/20 bg-black/20 shadow-sm backdrop-blur-md" : "sticky top-0 z-40 border-b border-stone-200/80 backdrop-blur"}>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-5 sm:py-4 ">
        <Link to="/" className={`font-brand text-xl tracking-[0.12em] sm:text-2xl sm:tracking-[0.2em] ${isHome ? "text-white" : "text-[#263b32]"}`}>The Curio<span className={isHome ? "text-emerald-200" : "text-emerald-700"}>.</span></Link>
        <nav className="hidden items-center gap-8 md:flex">
          {links.map(([label, path]) => <NavLink key={path} to={path} className={navClass}>{label}</NavLink>)}
          <NavLink to="/articles/new" className={({ isActive }) => `${navClass({ isActive })} inline-flex items-center gap-2`}><PenLine size={16} strokeWidth={1.8}/>Write</NavLink>
          <NavLink to="/profile" className={navClass}><span className="inline-flex items-center gap-1"><UserCircle size={17}/>{user?.fullName?.split(" ")[0] || "Account"}</span></NavLink>
          <button onClick={signOut} className={`rounded-full border px-4 py-2 text-sm ${isHome ? "border-white/60 text-white hover:border-emerald-200 hover:text-emerald-200" : "border-stone-300 text-stone-900 hover:border-emerald-800 hover:text-emerald-900"}`}>Logout</button>
        </nav>
        <button className={`grid size-11 place-items-center rounded-xl transition md:hidden ${isHome ? "text-white hover:bg-white/10" : "text-stone-700 hover:bg-stone-200"}`} onClick={() => setOpen(!open)} aria-label="Toggle navigation" aria-expanded={open} aria-controls="mobile-navigation">{open ? <X/> : <Menu/>}</button>
      </div>
      {open && <nav id="mobile-navigation" className={`flex flex-col gap-1 border-t px-4 py-3 sm:px-5 md:hidden ${isHome ? "border-white/20 bg-black/70 backdrop-blur" : "border-stone-200"}`}>
        {links.map(([label, path]) => <NavLink key={path} to={path} onClick={() => setOpen(false)} className={({ isActive }) => `${navClass({ isActive })} rounded-lg py-2`}>{label}</NavLink>)}
        <NavLink to="/articles/new" onClick={() => setOpen(false)} className={`${navClass({ isActive: pathname === "/articles/new" })} inline-flex items-center gap-2 rounded-lg py-2`}><PenLine size={16} strokeWidth={1.8}/>Write</NavLink>
        <NavLink to="/profile" onClick={() => setOpen(false)} className={({ isActive }) => `${navClass({ isActive })} rounded-lg py-2`}>My account</NavLink>
        <button onClick={signOut} className="w-fit rounded-lg py-2 text-sm text-rose-700">Logout</button>
      </nav>}
    </header>
  );
}
