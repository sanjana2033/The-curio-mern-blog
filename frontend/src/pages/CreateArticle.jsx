import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import api from "../services/api";

const categories = ["Art", "Food", "Places", "Architecture", "Culture", "Lifestyle", "Miscellaneous", "Other"];
const initialForm = { title: "", content: "", coverImage: "", category: "" };

export default function CreateArticle() {
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");
  const [previewError, setPreviewError] = useState(false);
  const [busy, setBusy] = useState(false);
  const [loading, setLoading] = useState(false);
  const { id } = useParams();
  const location = useLocation();
  const editing = Boolean(id);
  const navigate = useNavigate();

  useEffect(() => {
    setError("");
    setPreviewError(false);
    if (!id) {
      setForm(initialForm);
      setLoading(false);
      return;
    }

    const passedArticle = location.state?.article;
    if (passedArticle) {
      setForm({
        title: passedArticle.title || "",
        content: passedArticle.content || "",
        coverImage: passedArticle.coverImage || "",
        category: passedArticle.category || ""
      });
      setLoading(false);
    } else {
      setForm(initialForm);
      setLoading(true);
    }

    api.get(`/articles/${id}`)
      .then(({ data }) => {
        const { title, content, coverImage, category } = data.article;
        setForm({ title, content, coverImage: coverImage || "", category });
      })
      .catch(err => setError(err.response?.data?.message || "Could not load this article for editing."))
      .finally(() => setLoading(false));
  }, [id, location.state]);

  const change = event => {
    setForm({ ...form, [event.target.name]: event.target.value });
    if (event.target.name === "coverImage") setPreviewError(false);
  };

  const submit = async event => {
    event.preventDefault();
    setError("");
    setBusy(true);
    try {
      const { data } = await (editing ? api.put(`/articles/${id}`, {
        ...form,
        title: form.title.trim(),
        content: form.content.trim(),
        coverImage: form.coverImage.trim()
      }) : api.post("/articles", {
        ...form,
        title: form.title.trim(),
        content: form.content.trim(),
        coverImage: form.coverImage.trim()
      }));
      navigate(`/article/${data.article._id}`);
    } catch (err) {
      setError(err.response?.data?.message || `Could not ${editing ? "save" : "publish"} article. Check your connection.`);
    } finally {
      setBusy(false);
    }
  };

  return <section className="mx-auto max-w-3xl px-4 py-10 sm:px-5 sm:py-14">
    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-800">{editing ? "Update your story" : "Share a story"}</p>
    <h1 className="mt-3 text-3xl font-semibold text-[#263b32] sm:text-4xl">{editing ? "Edit article" : "Write an article"}</h1>
    <p className="mt-3 text-sm leading-7 text-stone-500 sm:text-base">{editing ? "Make changes to your article and save when you are ready." : "Add the details below to publish your article to The Curio."}</p>

    {loading ? <p className="mt-8 text-sm text-stone-500">Loading article...</p> : error && !form.title ? <div className="mt-6"><p role="alert" className="text-sm text-rose-700">{error}</p><Link to="/articles/mine" className="mt-3 inline-block text-sm font-semibold text-emerald-900 underline">Back to your articles</Link></div> : <form onSubmit={submit} className="mt-6 grid gap-5 rounded-2xl border border-stone-200 bg-white p-4 sm:mt-8 sm:p-8">
      <label className="text-sm font-medium text-stone-700">
        Title
        <input required name="title" value={form.title} onChange={change} maxLength="160" className="mt-2 w-full rounded-xl border border-stone-300 px-4 py-3 text-base outline-none focus:border-emerald-800" />
      </label>

      <label className="text-sm font-medium text-stone-700">
        Category
        <select required name="category" value={form.category} onChange={change} className="mt-2 w-full rounded-xl border border-stone-300 bg-white px-4 py-3 text-base outline-none focus:border-emerald-800">
          <option value="" disabled>Select a category</option>
          {categories.map(category => <option key={category} value={category}>{category}</option>)}
        </select>
      </label>

      <label className="text-sm font-medium text-stone-700">
        Cover image URL <span className="font-normal text-stone-400">(optional)</span>
        <input name="coverImage" type="url" value={form.coverImage} onChange={change} placeholder="https://example.com/image.jpg" className="mt-2 w-full rounded-xl border border-stone-300 px-4 py-3 text-base outline-none focus:border-emerald-800" />
        <span className="mt-1 block text-xs font-normal text-stone-500">Paste a direct HTTP or HTTPS image URL. File uploads are not supported.</span>
      </label>

      {form.coverImage && <div>
        <p className="mb-2 text-sm font-medium text-stone-700">Image preview</p>
        {previewError
          ? <p role="status" className="rounded-xl bg-stone-100 px-4 py-8 text-center text-sm text-stone-500">Could not load this image preview. Check the URL.</p>
          : <img src={form.coverImage} alt="Cover preview" onError={() => setPreviewError(true)} className="max-h-72 w-full rounded-xl object-cover" />}
      </div>}

      <label className="text-sm font-medium text-stone-700">
        Article content
        <textarea required name="content" value={form.content} onChange={change} rows="12" className="mt-2 w-full rounded-xl border border-stone-300 px-4 py-3 text-base leading-7 outline-none focus:border-emerald-800" />
      </label>

      {error && <p role="alert" className="text-sm text-rose-700">{error}</p>}
      <button disabled={busy} className="w-full rounded-full bg-[#263b32] px-7 py-3.5 text-sm font-medium text-white transition hover:bg-emerald-900 disabled:cursor-not-allowed disabled:opacity-60 sm:w-fit">
        {busy ? (editing ? "Saving..." : "Publishing...") : (editing ? "Save changes" : "Publish article")}
      </button>
    </form>}
  </section>;
}
