import { useState,useEffect } from "react";
import "./App.css";
import AnimatedBackground from "./components/AnimatedBackground";
import Header from "./components/header";
import HeroServices from "./screen/Home/HeroServices";
import LogInBox from "./screen/login/LogInBox";
import {restoreSession} from "./app/authSlice"
import { useSelector, useDispatch } from "react-redux";


function App() {
  const isAuthenticated = useSelector((s) => s.auth.isAuthenticated);
  const [loginOpen, setLoginOpen] = useState(false);
  const [loginMode, setLoginMode] = useState("login");
  const [openProfileAfterLogin, setOpenProfileAfterLogin] = useState(false);

   const dispatch = useDispatch();
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      dispatch(restoreSession(token));
    }
  });

  const openLogin = () => {
    setLoginMode("login");
    setLoginOpen(true);
  };

  const openProfile = () => {
    if (isAuthenticated) {
      setLoginMode("profile");
      setLoginOpen(true);
    } else {
      setLoginMode("login");
      setLoginOpen(true);

      // flag for switching to profile
      setOpenProfileAfterLogin(true);
    }
  };
  // this is fired by MobileOtpLogin
  const handleLoginSuccess = (user, token) => {
    if (openProfileAfterLogin) {
      setLoginMode("profile");
      setOpenProfileAfterLogin(false);
      return;
    }
    setLoginOpen(false);
  };

  return (
    <div
      className="hero"
      style={{ position: "relative", minHeight: "100vh", overflow: "hidden" }}
    >
      <AnimatedBackground />
      <div
        className="App"
        style={{ position: "relative", paddingTop: "120px", zIndex: 2 }}
      >
        <Header onLoginClick={openLogin} onProfileClick={openProfile} />
        <HeroServices />
        <LogInBox
          open={loginOpen}
          mode={loginMode}
          onClose={() => {
            setLoginOpen(false);
            setOpenProfileAfterLogin(false);
          }}
          onLoginSuccess={handleLoginSuccess}
        />
      </div>
    </div>
  );
}

export default App;
