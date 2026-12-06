import { useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import {Loader2} from "lucide-react";
import DashboardPage from "./pages/DashboardPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import { useAuthStore } from "./store/useAuthStore";
import Layout from "./components/Layout";
import ApplicationsPage from "./pages/ApplicationsPage";
import BoardPage from "./pages/BoardPage";

function App() {
  const { authUser, checkAuth, isCheckingAuth } = useAuthStore();

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  if(isCheckingAuth && !authUser) {
    return (
      <div className="flex h-dvh items-center justify-center bg-[#FFFAEB]">
        <Loader2 className="size-10 animate-spin text-[#9A6B00]" />
      </div>
    );
  }

  return(
    <div className="min-h-dvh bg-[#FFFAEB]">
      <Routes>
        <Route element={authUser ? <Layout /> : <Navigate to="/login" />}>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/board" element={<BoardPage />} />
        <Route path="/applications" element={<ApplicationsPage />} />
        </Route>
        <Route path="/login" element={!authUser ? <LoginPage /> : <Navigate to="/" />} />
        <Route path="/register" element={!authUser ? <RegisterPage /> :<Navigate to="/" />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
      <Toaster />
    </div>
  );
 
}
export default App;