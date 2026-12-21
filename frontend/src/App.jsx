import { Navigate, Route, Routes } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import Layout from "./components/Layout";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import Explore from "./pages/Explore";
import Article from "./pages/Article";
import CreateArticle from "./pages/CreateArticle";
import Profile from "./pages/Profile";
import About from "./pages/About";
import MyArticles from "./pages/MyArticles";

export default function App() {
  const { user } = useAuth();
  return <Routes>
    <Route path="/login" element={user?<Navigate to="/" replace/>:<Login/>}/>
    <Route path="/register" element={user?<Navigate to="/" replace/>:<Register/>}/>
    <Route element={<ProtectedRoute/>}>
      <Route element={<Layout/>}>
        <Route path="/" element={<Home/>}/>
        <Route path="/explore" element={<Explore/>}/>
        <Route path="/article/:id" element={<Article/>}/>
        <Route path="/articles/new" element={<CreateArticle/>}/>
        <Route path="/articles/mine" element={<MyArticles/>}/>
        <Route path="/articles/:id/edit" element={<CreateArticle/>}/>
        <Route path="/profile" element={<Profile/>}/>
        <Route path="" element={<About/>}/>
      </Route>
    </Route>
    <Route path="*" element={<Navigate to={user?"/":"/login"} replace/>}/>
  </Routes>;
}
