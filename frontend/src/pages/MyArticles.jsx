import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import PageMessage from "../components/PageMessage";
import ArticleCard from "../components/ArticleCard";

export default function MyArticles() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get("/articles/mine")
      .then(({ data }) => setArticles(data.articles))
      .catch(err => setError(err.response?.data?.message || "Could not load your articles."))
      .finally(() => setLoading(false));
  }, []);

  return <section className="mx-auto max-w-4xl px-4 py-10 sm:px-5 sm:py-14">
    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-800">Your writing</p>
    <h1 className="mt-3 text-3xl font-semibold text-[#263b32] sm:text-4xl">Edit your articles</h1>
    <p className="mt-3 text-sm leading-7 text-stone-500 sm:text-base">Choose an article to update it.</p>
    {loading ? <PageMessage>Loading your articles...</PageMessage> : error ? <PageMessage>{error}</PageMessage> : articles.length === 0 ? <PageMessage>You haven't published any articles yet. <Link className="font-semibold text-emerald-900 underline" to="/articles/new">Write your first article</Link></PageMessage> : <div className="mt-7 grid gap-5 sm:mt-9 sm:gap-6 md:grid-cols-2">
      {articles.map(article => <ArticleCard key={article._id} article={article} mine />)}
    </div>}
  </section>;
}
