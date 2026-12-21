
import { useState, useEffect } from "react";
import { Heart } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";

export default function LikeButton({ article }) {
  const { user } = useAuth();

  const [likes, setLikes] = useState(article.likes || []);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLikes(article.likes || []);
  }, [article.likes]);

  const isLiked = likes.some(
    (id) => String(id?._id || id) === String(user?.id)
  );

  const handleLike = async () => {
    if (!user) {
      alert("Please login to like this article.");
      return;
    }

    if (loading) return;

    setLoading(true);

    try {
      const response = isLiked
        ? await api.delete(`/articles/${article._id}/like`)
        : await api.put(`/articles/${article._id}/like`);

      setLikes(response.data.likes);

    } catch (error) {
      console.error("Like error:", error);
      alert(error.response?.data?.message || "Could not update like.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleLike}
      disabled={loading}
      aria-label={isLiked ? "Unlike article" : "Like article"}
      className="flex items-center gap-2 text-stone-500 transition hover:text-red-500 disabled:opacity-50"
    >
      <Heart
        size={21}
        className={isLiked ? "fill-red-500 text-red-500" : ""}
      />

      <span className="text-sm font-medium">
        {likes.length}
      </span>
    </button>
  );
}
