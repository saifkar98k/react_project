import { useState, useEffect } from "react";
import Home from "./pages/Home/Home";
import About from "./pages/About/About";
import MainLayout from "./layouts/MainLayout";
import { Routes, Route } from "react-router-dom";
import Explore from "./pages/Explore/Explore";
import { useDispatch } from "react-redux";
import authServices from "./appwrite/auth";
import { login, logout } from "./store/authSlice";
import Login from "./pages/Login/Login";
import Register from "./pages/Register/Register";
import CreateBlog from "./pages/CreateBlog/CreateBlog";
import ProtectedRoute from "./components/ProtectedRoute";
import PostDetail from "./pages/PostDetail/PostDetail";
import NotFound from "./pages/NotFound/NotFound";

export default function App() {
  const [loading, setLoading] = useState(true);
  const dispatch = useDispatch();

  useEffect(() => {
    let isActive = true;

    const restoreSession = async () => {
      try {
        const userData = await authServices.currentUser();
        if (isActive) {
          dispatch(userData ? login({ userData }) : logout());
        }
      } catch (error) {
        console.error("Unable to restore the Appwrite session:", error);
        if (isActive) dispatch(logout());
      } finally {
        if (isActive) setLoading(false);
      }
    };

    restoreSession();
    return () => {
      isActive = false;
    };
  }, [dispatch]);

  if (loading) {
    return (
      <div className="app-loading" role="status" aria-live="polite">
        Loading BlogSpot...
      </div>
    );
  }

  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/explore" element={<Explore />} />
        <Route
          path="/post/:postId"
          element={
            <ProtectedRoute>
              <PostDetail />
            </ProtectedRoute>
          }
        />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route
          path="/create-blog"
          element={
            <ProtectedRoute>
              <CreateBlog />
            </ProtectedRoute>
          }
        />
        <Route
          path="/edit-blog/:postId"
          element={
            <ProtectedRoute>
              <CreateBlog />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
