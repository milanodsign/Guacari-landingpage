import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";
import styles from "./Header.module.css";
import logoTop from "../../assets/images/logoTop.png";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      setIsScrolled(scrollTop > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <header
        className={`${styles.header} ${isScrolled ? styles.scrolled : ""}`}
      >
        <div className={styles.container}>
          <div className={styles.headerContent}>
            {/* Left Navigation */}
            <nav className={styles.leftNav}>
              <ul className={styles.leftNavList}>
                <li>
                  <Link to="/nosotros">Nosotros</Link>
                </li>
                <li>
                  <Link to="/#equipo">Nuestro equipo</Link>
                </li>
              </ul>
            </nav>

            {/* Logo - Center */}
            <Link to="/" className={styles.logoContainer}>
              <img
                src={logoTop}
                className={styles.logo}
                alt="Guacarí Capital"
              />
            </Link>

            {/* Right Side - Navigation + Search + Mobile Button */}
            <div className={styles.rightSection}>
              {/* Right Navigation */}
              <nav className={styles.rightNav}>
                <ul className={styles.rightNavList}>
                  <li>
                    <Link to="/#empresas">Nuestras empresas</Link>
                  </li>
                  <li>
                    <Link to="/aplica" className={styles.active}>
                      Aplica
                    </Link>
                  </li>
                </ul>
              </nav>

              {/* Desktop Search Button */}
              <Link to="/login" className={styles.btnSearch}>
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path
                    d="M19 19L14.65 14.65M17 9C17 13.4183 13.4183 17 9 17C4.58172 17 1 13.4183 1 9C1 4.58172 4.58172 1 9 1C13.4183 1 17 4.58172 17 9Z"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Link>

              {/* Mobile Menu Button */}
              <button
                className={styles.mobileMenuButton}
                onClick={toggleMobileMenu}
                aria-label="Toggle mobile menu"
              >
                {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div
        className={`${styles.mobileMenuOverlay} ${
          isMobileMenuOpen ? styles.open : ""
        }`}
      >
        <nav className={styles.mobileNav}>
          <ul className={styles.mobileNavList}>
            <li>
              <Link to="/nosotros" onClick={closeMobileMenu}>
                Nosotros
              </Link>
            </li>
            <li>
              <Link to="/#equipo" onClick={closeMobileMenu}>
                Nuestro equipo
              </Link>
            </li>
            <li>
              <Link to="/proyectos" onClick={closeMobileMenu}>
                Proyectos
              </Link>
            </li>
            <li>
              <Link to="/#empresas" onClick={closeMobileMenu}>
                Nuestras empresas
              </Link>
            </li>
            <li>
              <Link to="/aplica" onClick={closeMobileMenu}>
                Aplica
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </>
  );
};

export default Header;
