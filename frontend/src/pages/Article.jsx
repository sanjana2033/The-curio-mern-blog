import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import api from "../services/api";
import PageMessage from "../components/PageMessage";
import ArticleCard from "../components/ArticleCard";
import { useAuth } from "../context/AuthContext";
import { Pencil, Trash2 } from "lucide-react";

export default function Article() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [article,setArticle] = useState(null);
  const [related,setRelated] = useState([]);
  const [error,setError] = useState("");
  const [deleteError,setDeleteError] = useState("");
  const [deleting,setDeleting] = useState(false);
  useEffect(()=>{
    api.get(`/articles/${id}`).then(async ({data})=>{
      setArticle(data.article);
      const all = await api.get("/articles",{params:{category:data.article.category}});
      setRelated(all.data.articles.filter(a=>a._id!==id).slice(0,2));
    }).catch(()=>setError("This article could not be found."));
  },[id]);
  if(error)return <PageMessage>{error} <Link to="/explore" className="text-emerald-900 underline">Back to Explore</Link></PageMessage>;
  if(!article)return <PageMessage>Loading article...</PageMessage>;
  const normalizeId = (value) => {
    if (!value) return "";
    if (typeof value === "string") return value;
    return String(value._id?.$oid || value._id || value.$oid || value);
  };
  const isOwner = Boolean(user?.id && article.createdBy && normalizeId(user.id) === normalizeId(article.createdBy));
  const removeArticle = async () => {
    if (deleting) return;
    if (!window.confirm(`Delete "${article.title}"? This cannot be undone.`)) return;
    setDeleteError("");
    setDeleting(true);
    try {
      await api.delete(`/articles/${article._id}`);
      navigate("/articles/mine");
    } catch (err) {
      setDeleteError(err.response?.data?.message || "Could not delete article.");
    } finally {
      setDeleting(false);
    }
  };
  return <article className="mx-auto max-w-4xl px-4 py-8 sm:px-5 sm:py-12">
    <Link to="/explore" className="text-sm font-semibold text-emerald-900">← Back to Explore</Link>
    {isOwner && <div className="mt-5 flex flex-wrap gap-2">
      <Link to={`/articles/${article._id}/edit`} state={{ article }} className="inline-flex items-center gap-2 rounded-full border border-[#263b32]/15 bg-white px-4 py-2 text-sm font-medium text-[#263b32] shadow-sm transition hover:border-emerald-800/30 hover:bg-emerald-50"><Pencil size={15}/>Edit article</Link>
      <button type="button" onClick={removeArticle} className="inline-flex items-center gap-2 rounded-full border border-rose-200 bg-white px-4 py-2 text-sm font-medium text-rose-700 shadow-sm transition hover:bg-rose-50"><Trash2 size={15}/>{deleting ? "Deleting..." : "Delete article"}</button>
    </div>}
    {deleteError && <p role="alert" className="mt-3 text-sm text-rose-700">{deleteError}</p>}
    <p className="mt-7 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-800 sm:mt-10">{article.category}</p>
    <h1 className="mt-3 break-words text-3xl font-semibold leading-tight tracking-tight text-[#263b32] sm:text-4xl lg:text-5xl">{article.title}</h1>
    <div className="mt-5 break-words text-sm text-stone-400 sm:mt-6">By {article.author} · {new Date(article.publishedAt).toLocaleDateString()}</div>
    
<div className="mt-7 sm:mt-9 w-full h-[250px] sm:h-[380px] lg:h-[480px] rounded-2xl sm:rounded-3xl overflow-hidden bg-stone-100">
  <img
    src={article.coverImage || "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=1200"}
    alt={article.title}
    className="w-full h-full object-fill rounded-2xl sm:rounded-3xl"
  />
</div>

    {article.content && <div className="mt-8 max-w-none whitespace-pre-wrap break-words text-base leading-8 text-stone-700 sm:mt-10 sm:text-lg sm:leading-9">
      {article.content}
    </div>}
   
    {related.length>0&&<section className="mt-16 border-t border-stone-200 pt-10"><h2 className="text-2xl font-semibold text-[#263b32]">You might also enjoy</h2><div className="mt-6 grid gap-6 md:grid-cols-2">{related.map(a=><ArticleCard key={a._id} article={a}/>)}</div></section>}
  </article>;
}
