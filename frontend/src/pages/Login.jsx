import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const submit = async (event) => {
    event.preventDefault(); setError("");
    if (!identifier.trim() || !password) return setError("Please enter both fields.");
    try { setBusy(true); await login(identifier, password); navigate("/", { replace: true }); }
    catch (err) {
      setError(err.response?.data?.message || (
        err.request
          ? "Can't reach the server. Make sure the backend is running and connected to MongoDB, then try again."
          : "Could not log in. Please try again."
      ));
    }
    finally { setBusy(false); }
  };

  return <main
    className="relative grid min-h-dvh bg-cover bg-center bg-no-repeat md:h-dvh md:grid-cols-2 md:overflow-hidden"
    style={{ backgroundImage: "url(https://images.unsplash.com/photo-1457369804613-52c61a468e7d?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D)" }}
  >
    <div className="absolute inset-0 bg-[#1d3028]/45"/>
    <section className="relative z-10 flex min-h-dvh items-center justify-center px-4 py-5 sm:px-6 md:min-h-0 md:px-8 md:py-6">
      <div className="w-full max-w-md rounded-3xl border border-white/40 bg-[#f8f6ef]/15 p-3 shadow-2xl backdrop-blur-md sm:p-7 md:p-5 lg:p-10 shadow-lg 
                      transition-all duration-300 hover:shadow-2xl hover:-translate-y-2">
        <Link to="/login" className="font-brand text-2xl tracking-[0.2em] text-[#263b32]">The curio.</Link>
        <p className="mt-5 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-900 sm:mt-7 md:mt-9">Welcome back</p>
        <h1 className="mt-2 text-3xl tracking-tight text-[#263b32] md:text-4xl">A little space for you.</h1>
        <p className="mt-2 text-sm text-stone-100 sm:text-base">Sign in and find something lovely to read.</p>
        <form onSubmit={submit} autoComplete="off" className="mt-5 space-y-3 sm:mt-6 sm:space-y-4 md:mt-7">
          <label className="block text-sm font-medium text-stone-700">Email or username<input autoComplete="off" value={identifier} onChange={e=>setIdentifier(e.target.value)} className="mt-1.5 w-full rounded-xl border border-stone-300 bg-white px-4 py-2.5 outline-none focus:border-emerald-800 shadow-lg 
                      transition-all duration-300 hover:shadow-2xl hover:-translate-y-2" placeholder="Enter email or username"/></label>
          <label className="block text-sm font-medium text-stone-700">Password<div className="mt-1.5 flex rounded-xl border border-stone-300 bg-white focus-within:border-emerald-800 shadow-lg 
                      transition-all duration-300 hover:shadow-2xl hover:-translate-y-2"><input type={show?"text":"password"} autoComplete="new-password" value={password} onChange={e=>setPassword(e.target.value)} className="w-full rounded-xl px-4 py-2.5 outline-none shadow-lg 
                      transition-all duration-300 " placeholder="Enter password"/><button type="button" onClick={()=>setShow(!show)} className="px-4 text-stone-500 " aria-label="Toggle password visibility">{show?<EyeOff size={18}/>:<Eye size={18}/>}</button></div></label>
          {error && <p role="alert" className="text-sm text-rose-700">{error}</p>}
          <button disabled={busy} className="w-full rounded-xl bg-[#263b32] px-5 py-3 font-medium text-white transition hover:bg-emerald-900 disabled:opacity-60">{busy?"Signing in...":"Login"}</button>
        </form>
        <p className="mt-5 text-center text-sm text-stone-300">New to The curio? <Link to="/register" className="font-semibold text-emerald-900 hover:underline">Create an account</Link></p>
        <p className="mt-2 text-center text-xs text-stone-300">Forgot password? Password reset can be added in a later phase.</p>
      </div>
    </section>
    <section className="relative z-10 hidden min-h-0 items-center px-12 text-white md:flex">
      <div><p className="text-xs uppercase tracking-[0.25em]">Read · Notice · Discover</p><h2 className="mt-4 max-w-lg text-4xl shadow-lg 
                      transition-all duration-300 hover:shadow-2xl hover:-translate-y-2">There is always a new story waiting around the corner.</h2></div>
    </section>
  </main>;
}
