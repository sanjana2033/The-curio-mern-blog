import { Link } from "react-router-dom";
export default function Footer() {
  return <footer className="mt-12 bg-[#263b32] text-stone-200 sm:mt-20">
    <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:grid-cols-2 sm:gap-10 sm:px-5 sm:py-12 md:grid-cols-3">
      <div><p className="font-brand text-2xl tracking-[0.2em] text-white">The curio.</p><p className="mt-3 max-w-xs text-sm leading-7 text-stone-300">A little space to read, explore and discover the beauty in everyday things.</p></div>
      <div><h3 className="font-medium text-white">Explore</h3><div className="mt-4 flex flex-col gap-2 text-sm text-stone-300"><Link to="/">Home</Link><Link to="/explore">All writings</Link><Link to="/about">About The Curio</Link></div></div>
      <div><h3 className="font-medium text-white">A note from The Curio</h3><p className="mt-4 text-sm leading-7 text-stone-300">Made for curious minds and slow moments.</p></div>
    </div>
    <div className="border-t border-white/15 px-4 py-5 text-center text-xs text-stone-400 sm:px-5">© {new Date().getFullYear()} The Curio. All rights reserved.</div>
  </footer>;
}
