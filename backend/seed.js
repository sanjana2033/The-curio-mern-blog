import dotenv from "dotenv";
import mongoose from "mongoose";
import Article from "./models/Article.js";

dotenv.config();
const samples = [
  {
    title: "The quiet beauty of everyday art",
    category: "Art",
    author: "Nook Editorial",
    coverImage: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=1200",
    content: "Art does not always live inside a gallery. It can appear in the shape of a shadow, the colours of a market, or the careful arrangement of familiar objects. When we slow down and look closely, ordinary life offers countless small works of art."
  },
  {
    title: "A table full of memories",
    category: "Food",
    author: "Nook Editorial",
    coverImage: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=1200",
    content: "Food connects us to places and people. A familiar recipe can bring back a childhood afternoon, while a new flavour can make an unfamiliar city feel welcoming. Every table has a story worth sharing."
  },
  {
    title: "The joy of getting lost in a new place",
    category: "Places",
    author: "Nook Editorial",
    coverImage: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1200",
    content: "Some of the best travel memories begin when we put away the map. A quiet street, a local bakery or a view around the corner can become the highlight of a day. Exploring is as much about attention as distance."
  },
  {
    title: "Buildings that tell stories",
    category: "Architecture",
    author: "Nook Editorial",
    coverImage: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?w=1200",
    content: "Architecture is more than walls and roofs. Materials, proportions and details reveal how people lived, what they valued and how a place changed. Even a doorway can hold a little piece of history."
  },
  {
    title: "Small rituals, slower days",
    category: "Lifestyle",
    author: "Nook Editorial",
    coverImage: "https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=1200",
    content: "A slow morning, a short walk or a few pages of a book can create space in a busy day. Small rituals do not need to be perfect. They simply invite us to be present."
  },
  {
    title: "Keeping culture close",
    category: "Culture",
    author: "Nook Editorial",
    coverImage: "https://images.unsplash.com/photo-1518998053901-5348d3961a04?w=1200",
    content: "Culture lives in language, music, craft, food and shared celebrations. It is carried forward when people make time to learn, question and pass stories to the next generation."
  }
];

try {
  await mongoose.connect(process.env.MONGO_URI);
  await Article.deleteMany({});
  await Article.insertMany(samples);
  console.log("Sample articles inserted.");
} catch (error) {
  console.error(error);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
