
import { useState } from "react";
import { Link } from "react-router-dom";
import { Pencil, Trash2 } from "lucide-react";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";
import LikeButton from "./LikeButton";

export default function ArticleCard({ article, mine = false }) {
  const { user } = useAuth();
  const [deleted, setDeleted] = useState(false);
  const [deleteError, setDeleteError] = useState("");
  const [deleting, setDeleting] = useState(false);
  const articleId = article._id?.$oid
    ? article._id.$oid
    : String(article._id || "");
  const normalizeId = (value) => {
    if (!value) return "";
    if (typeof value === "string") return value;
    return String(value._id?.$oid || value._id || value.$oid || value);
  };
  const ownerId = normalizeId(article.createdBy);
  const isOwner = Boolean(mine || (user?.id && ownerId && normalizeId(user.id) === ownerId));
  const removeArticle = async () => {
    if (deleting) return;
    if (!window.confirm(`Delete "${article.title}"? This cannot be undone.`)) return;
    setDeleteError("");
    setDeleting(true);
    try {
      await api.delete(`/articles/${articleId}`);
      setDeleted(true);
    } catch (error) {
      setDeleteError(error.response?.data?.message || "Could not delete article.");
    } finally {
      setDeleting(false);
    }
  };

  if (deleted) return null;
  return (
    <article className="group overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">

      {/* Article Image */}
      <Link to={`/article/${articleId}`} className="block overflow-hidden">
        <img
          src={article.coverImage || "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=1200"}
          alt=""
          className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-105"
        />
      </Link>

      {/* Functional Like Button */}
      <div className="flex justify-end px-5 pt-3">
        <LikeButton article={article} />
      </div>

      {/* Article Details */}
      <div className="p-4 sm:p-5">

        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-800">
          {article.category}
        </p>

        <h3 className="mt-2 break-words text-lg font-semibold leading-snug text-[#293a32] sm:text-xl">
          {article.title}
        </h3>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-2 text-xs text-stone-400">
          <span>{article.author}</span>

          <Link
            to={`/article/${articleId}`}
            className="shrink-0 font-semibold text-emerald-800 hover:underline"
          >
            Read more →
          </Link>
        </div>

      </div>

      <div className="flex flex-wrap items-center gap-2 border-t border-stone-100 bg-stone-50/60 px-4 py-3 sm:px-5">
        {isOwner && <Link to={`/articles/${articleId}/edit`} state={{ article }} className="inline-flex items-center gap-2 rounded-full border border-[#263b32]/15 bg-white px-3.5 py-2 text-xs font-medium text-[#263b32] shadow-sm transition hover:border-emerald-800/30 hover:bg-emerald-50"><Pencil size={14} strokeWidth={1.8}/>Edit</Link>}
        {isOwner && <button type="button" onClick={removeArticle} title="Delete this article" className="inline-flex items-center gap-2 rounded-full border border-rose-200/80 bg-white px-3.5 py-2 text-xs font-medium text-rose-700 shadow-sm transition hover:border-rose-300 hover:bg-rose-50"><Trash2 size={14} strokeWidth={1.8}/>{deleting ? "Deleting..." : "Delete"}</button>}
        {deleteError && <p role="alert" className="w-full text-xs text-rose-700">{deleteError}</p>}
      </div>
    </article>
  );
}

