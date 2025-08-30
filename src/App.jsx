import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Aplica from "./pages/Aplica";
import styles from "./App.module.css";
import Header from "./components/Header/Header";
import LoginHeader from "./components/LoginHeader";
import Footer from "./components/Footer";

function AppContent() {
  const location = useLocation();
  const isLoginPage = location.pathname === "/login";

  return (
    <div className={styles.app}>
      {isLoginPage ? <LoginHeader /> : <Header />}
      <main className={styles.main}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/aplica" element={<Aplica />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
