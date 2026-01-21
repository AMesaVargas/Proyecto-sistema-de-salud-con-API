import React, { useContext, useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { Menu, X, User } from "lucide-react"; // iconos modernos
import logo from "../assets/PROCESTECH.png";
import "../styles/navbar-styles.css";

const Navbar = () => {
  const { user, logout, loading } = useContext(AuthContext);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (loading) return null;

  const displayName = user?.perfil?.name || user?.name || user?.$id;

  return (
    <nav className={`navbar ${scrolled ? "navbar-scrolled" : ""}`}>
      <Link to="/" className="logo">
        <img src={logo} alt="logo de la web" className="navbar-logo" />
      </Link>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
      >
        {menuOpen ? <X size={26} color="#fff" /> : <Menu size={26} color="#fff" />}
      </button>

      <div className={`nav-links ${menuOpen ? "open" : ""}`}>
        <Link to="/" className={location.pathname === "/" ? "active" : ""}>
          Home
        </Link>
        <Link
          to="/nosotros"
          className={location.pathname === "/nosotros" ? "active" : ""}
        >
          About
        </Link>
        <Link
          to="/servicios"
          className={location.pathname === "/servicios" ? "active" : ""}
        >
          Servicios
        </Link>

        {user ? (
          <>
            <span className="user-name">
              <User size={16} /> {displayName}
            </span>
            <button onClick={logout} className="logout-btn">
              Cerrar sesión
            </button>
          </>
        ) : (
          <>
            <Link to="/registro">Registrarse</Link>
            <Link to="/login" className="login-btn">
              Login
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
