import React from "react";
import { Link, useLocation } from "react-router-dom";
import "./Header.css";

function Header() {
  const location = useLocation();

  return (
    <header className="header">
      <img src="/nome.png" alt="Logo Agora ou Nunca" className="logo" />
      <nav>
        <ul>
          <li>
            <Link to="/" className={location.pathname === "/" ? "active" : ""}>
              Home
            </Link>
          </li>
          <li>
            <Link
              to="/sobre"
              className={location.pathname === "/sobre" ? "active" : ""}
            >
              Sobre nós
            </Link>
          </li>
          <li>
            <Link
              to="/produtos"
              className={location.pathname === "/produtos" ? "active" : ""}
            >
              Produtos
            </Link>
          </li>
          <li>
            <Link
              to="/premium"
              className={location.pathname === "/premium" ? "active" : ""}
            >
              AGORA+
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;
