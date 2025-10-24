import React from "react";
import { Link } from "react-router-dom";

export default function Header() {
  return (
    <nav>
      <ul>
        <li><Link to="/">Inicio</Link></li>
        <li><Link to="/autos">Autos en venta</Link></li>
        <li><Link to="/sobre">Sobre nosotros</Link></li>
        <li><Link to="/contacto">Contacto</Link></li>
        <li><Link to="/carrito">Carrito 🛒</Link></li>
        <li><Link to="/acceder" aria-label="Acceder"><i className="fas fa-user-circle"></i> Acceder</Link></li>
      </ul>
    </nav>
  );
}