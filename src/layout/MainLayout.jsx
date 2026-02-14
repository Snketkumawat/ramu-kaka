import AnimatedBackground from "../components/AnimatedBackground";
import Header from "../components/header";
import Footer from "../components/footer";
import LogInBox from "../screen/login/LogInBox";
import { Outlet } from "react-router-dom";
import React from "react";

function MainLayout({
  openLogin,
  openProfile,
  loginOpen,
  loginMode,
  handleLoginSuccess,
  setLoginOpen,
  setOpenProfileAfterLogin,
}) {
  return (
    <div
      className="hero"
      style={{ position: "relative", minHeight: "100vh", overflow: "hidden" }}>
      <AnimatedBackground />

      <div
        className="App"
        style={{ position: "relative", paddingTop: "100px", zIndex: 2 }}>
        <Header onLoginClick={openLogin} onProfileClick={openProfile} />

        {/* PAGE CONTENT */}
        <Outlet context={{ requireLogin: openLogin }} />

        <LogInBox
          open={loginOpen}
          mode={loginMode}
          onClose={() => {
            setLoginOpen(false);
            setOpenProfileAfterLogin(false);
          }}
          onLoginSuccess={handleLoginSuccess}
        />
        <Footer />
      </div>
    </div>
  );
}

export default React.memo(MainLayout);
