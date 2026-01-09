import { useEffect, useState } from "react";
import { useAuthStore } from "./lib/useAuthStore";
import { Loader } from "lucide-react";
import { Navigate, Route, Routes } from "react-router-dom";
import SignupPage from "./pages/SignupPage";
import LoginPage from "./pages/LoginPage";
import HomePage from "./pages/HomePage";
import Home from "./components/Home";
import Profile from "./components/Profile";
import { Toaster } from "react-hot-toast";

const App = () => {
  const { authUser, checkAuth, isCheckAuth } = useAuthStore();
  useEffect(() => { 
    checkAuth();
  }, [checkAuth]);
  
  console.log({ authUser });

  if (isCheckAuth && !authUser)
    return (
      <div className="flex items-center justify-center h-screen">
        <Loader className="size-10 animate-spin" />
      </div>
    );

  return (
    <div>
      <Routes>

        <Route
          path="/"
          element={authUser ? <HomePage /> : <Navigate to="/login" />}
   
        >
          <Route
            path="/"
            element={authUser ? <Home /> : <Navigate to="/login" />}
          />
          <Route
            path="/profile"
            element={authUser ? <Profile /> : <Navigate to="/login" />}
          />
        </Route>
        <Route
          path="/login"
          element={!authUser ? <LoginPage /> : <Navigate to="/" />}
        />
        <Route
          path="/signup"
          element={!authUser ? <SignupPage /> : <Navigate to="/" />}
        />

      </Routes>
      <Toaster />
    </div>
  );
};

export default App;
