import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import ArticleCard from "../components/ArticleCard";
import PageMessage from "../components/PageMessage";

const categories = [
  ["Art","https://images.unsplash.com/photo-1579762715118-a6f1d4b934f1?q=80&w=1968&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D","Creativity in every form."],
  ["Food","https://images.unsplash.com/photo-1565958011703-44f9829ba187?q=80&w=1965&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D","Flavours, recipes and memories."],
  ["Places","https://plus.unsplash.com/premium_photo-1677427231013-9b19879b278d?q=80&w=1932&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D","Discover corners of the world."],
  ["Architecture","https://images.unsplash.com/photo-1754660000137-e083fc364565?q=80&w=665&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D","Spaces with stories to tell."],
  ["Culture","https://plus.unsplash.com/premium_photo-1786504668065-844c441c64ab?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D","Traditions and shared stories."],
  ["Lifestyle","https://images.unsplash.com/photo-1555993539-1d779faead33?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D","Little things that shape our days."],
  ["Miscellaneous","https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800","A little bit of everything."],
  ["Other","https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800","Stories beyond categories."]
];
export default function Home() {
  const [articles,setArticles] = useState([]);
  const [error,setError] = useState("");
  useEffect(()=>{ api.get("/articles").then(({data})=>setArticles(data.articles)).catch(()=>setError("Could not load articles. Make sure the backend is running and sample articles are seeded.")); },[]);
  return <div>
    <section className="relative isolate overflow-hidden">
      <img src="https://plus.unsplash.com/premium_photo-1676218968741-8179dd7e533f?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="" className="absolute inset-0 z-0 h-full w-full object-cover"/>
      <div className="absolute inset-0 z-0 bg-gradient-to-r from-black/65 via-black/40 to-black/20"/>
      <div className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-5 sm:py-24 lg:py-36">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-emerald-200">A place for curious minds</p>
        <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-tight tracking-tight text-white sm:mt-5 sm:text-5xl lg:text-6xl">A little space to read, explore and discover.</h1>
        <p className="mt-5 max-w-xl text-sm leading-7 text-stone-200 sm:mt-6 sm:text-base sm:leading-8">Stories about art, food, places, architecture and all the little things that make life interesting.</p>
        <Link to="/explore" className="mt-9 inline-flex rounded-full bg-[#e6e6e6] px-7 py-3.5 text-sm font-semibold text-[#263b32] hover:bg-white">Explore writings <span className="ml-3">→</span></Link>
      </div>
    </section>
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-5 sm:py-16">
      <div className="flex flex-wrap items-end justify-between gap-3"><div><p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-800">Browse by interest</p><h2 className="mt-2 text-2xl font-semibold text-[#263b32] sm:text-3xl">Explore categories</h2></div><Link to="/explore" className="text-sm font-semibold text-emerald-900">View all →</Link></div>
      <div className="mt-6 grid grid-cols-2 gap-3 sm:mt-8 sm:gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {categories.map(([name,image,description])=><Link key={name} to={`/explore?category=${encodeURIComponent(name)}`} className="group relative h-48 overflow-hidden rounded-2xl bg-stone-300 sm:h-56"><img src={image} alt="" className="h-full w-full object-cover transition duration-500 group-hover:scale-110"/><div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/5 to-transparent"/><div className="absolute bottom-4 left-4 right-4 text-white"><h3 className="text-xl font-semibold">{name}</h3><p className="mt-1 text-xs text-white/80">{description}</p></div></Link>)}
      </div>
    </section>
    <section className="bg-[#bac8b1]/20 py-12 sm:py-16"><div className="mx-auto max-w-7xl px-4 sm:px-5"><div className="flex flex-wrap items-end justify-between gap-3"><div><p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-800">Fresh from The Curio</p><h2 className="mt-2 text-2xl font-semibold text-[#263b32] sm:text-3xl">Recent writings</h2></div><Link to="/explore" className="text-sm font-semibold text-emerald-900">Explore all →</Link></div>{error?<PageMessage>{error}</PageMessage>:articles.length===0?<PageMessage>No articles yet. Run the backend seed command.</PageMessage>:<div className="mt-6 grid gap-5 sm:mt-8 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">{articles.slice(0,3).map(a=><ArticleCard key={a._id} article={a}/>)}</div>}</div></section>
  </div>;
}
