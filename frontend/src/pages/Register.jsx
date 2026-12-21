import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const [form, setForm] = useState({ fullName:"", username:"", email:"", password:"", confirmPassword:"" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();
  const change = e => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async e => {
    e.preventDefault(); setError("");
    if (Object.values(form).some(v=>!v.trim())) return setError("Please complete every field.");
    if (form.password.length < 8) return setError("Password must contain at least 8 characters.");
    if (form.password !== form.confirmPassword) return setError("Passwords do not match.");
    try {
      setBusy(true);
      const { confirmPassword, ...details } = form;
      await register(details);
      navigate("/", { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || (
        err.request
          ? "Can't reach the server. Make sure the backend is running and connected to MongoDB, then try again."
          : "Could not create account. Please try again."
      ));
    }
    finally { setBusy(false); }
  };

  return <main className="grid min-h-screen place-items-center bg-[#c4c4b7] px-4 py-8 sm:px-5 sm:py-12">
    <div className="w-full max-w-lg rounded-3xl border border-stone-200 bg-white p-5 shadow-sm sm:p-8 lg:p-10">
      <Link to="/login" className="font-brand text-2xl tracking-[0.2em] text-[#263b32]">The Curio</Link>
      <h1 className="mt-6 text-3xl font-semibold text-[#263b32] sm:mt-8">Create your space</h1>
      <p className="mt-2 text-sm text-stone-500">Join us and explore stories from different worlds.</p>
      <form onSubmit={submit} className="mt-6 grid gap-3 sm:mt-7 sm:gap-4">
        {[
          ["fullName","Full name","Your name"],["username","Username","Choose a username"],["email","Email address","you@example.com"],["password","Password","At least 8 characters"],["confirmPassword","Confirm password","Enter password again"]
        ].map(([name,label,placeholder])=><label key={name} className="text-sm font-medium text-stone-700">{label}<input name={name} type={name.toLowerCase().includes("password")?"password":name==="email"?"email":"text"} value={form[name]} onChange={change} placeholder={placeholder} className="mt-2 w-full rounded-xl border border-stone-300 px-4 py-3 text-base outline-none focus:border-emerald-800"/></label>)}
        {error && <p role="alert" className="text-sm text-rose-700">{error}</p>}
        <button disabled={busy} className="mt-2 rounded-xl bg-[#263b32] px-5 py-3.5 font-medium text-white hover:bg-emerald-900 disabled:opacity-60">{busy?"Creating account...":"Create account"}</button>
      </form>
      <p className="mt-6 text-center text-sm text-stone-500">Already have an account? <Link to="/login" className="font-semibold text-emerald-900 hover:underline">Login</Link></p>
    </div>
  </main>;
}
