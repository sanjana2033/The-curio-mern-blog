import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import api from "../services/api";
import ArticleCard from "../components/ArticleCard";
import PageMessage from "../components/PageMessage";

const categories = ["All","Art","Food","Places","Architecture","Culture","Lifestyle","Miscellaneous","Other"];
export default function Explore() {
  const [params,setParams] = useSearchParams();
  const [category,setCategory] = useState(params.get("category") || "All");
  const [search,setSearch] = useState("");
  const [articles,setArticles] = useState([]);
  const [loading,setLoading] = useState(true);
  const [error,setError] = useState("");
  useEffect(()=>{
    setLoading(true);
    api.get("/articles",{params:{category,search}})
      .then(({data})=>{setArticles(data.articles);setError("");})
      .catch(()=>setError("Unable to load articles. Check the backend connection."))
      .finally(()=>setLoading(false));
  },[category,search]);
  const chooseCategory = value => {setCategory(value);setParams(value==="All"?{}:{category:value});};
  return <section className="mx-auto max-w-7xl px-4 py-10 sm:px-5 sm:py-14">
    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-800">The reading room</p>
    <h1 className="mt-3 text-3xl font-semibold text-[#263b32] sm:text-4xl">Explore all writings</h1>
    <p className="mt-3 max-w-2xl text-sm leading-7 text-stone-500 sm:text-base">Follow your curiosity. Find a new idea, a place to dream about or a story to take with you.</p>
    <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search articles by title..." className="mt-6 w-full max-w-xl rounded-full border border-stone-300 bg-white px-5 py-3 text-sm outline-none focus:border-emerald-800 sm:mt-8 sm:text-base"/>
    <div className="mt-4 flex flex-wrap gap-2 sm:mt-5">{categories.map(c=><button key={c} onClick={()=>chooseCategory(c)} className={`rounded-full px-3 py-2 text-xs transition sm:px-4 sm:text-sm ${category===c?"bg-[#263b32] text-white":"border border-stone-300 bg-white text-stone-600 hover:border-emerald-800"}`}>{c}</button>)}</div>
    {loading?<PageMessage>Finding stories...</PageMessage>:error?<PageMessage>{error}</PageMessage>:articles.length===0?<PageMessage>No writings found. Try another search or category.</PageMessage>:<div className="mt-8 grid gap-5 sm:mt-10 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">{articles.map(a=><ArticleCard key={a._id} article={a}/>)}</div>}
  </section>;
}
