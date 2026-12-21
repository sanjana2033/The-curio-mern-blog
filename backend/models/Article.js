import mongoose from "mongoose";

const articleSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  content: { type: String, required: true },
  coverImage: { type: String, default: "" },
  category: {
    type: String,
    required: true,
    trim: true,
    enum: ["Art", "Food", "Places", "Architecture", "Culture", "Lifestyle", "Miscellaneous", "Other"]
  },
  author: { type: String, default: "Nook Editorial" },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },
  publishedAt: { type: Date, default: Date.now },

  // Like functionality
  likes: {
    type: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
    ],
    default: [],
  },
}, { timestamps: true });

export default mongoose.model("Article", articleSchema);
