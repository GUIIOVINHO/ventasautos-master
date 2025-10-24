import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Checkout() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ nombre: "", direccion: "", ciudad: "", email: "" });

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const pagoExitoso = Math.random() > 0.3;
    navigate(pagoExitoso ? "/compra-exitosa" : "/compra-fallida");
  };

  return (
    <div className="seccion">
      <h2>💳 Checkout</h2>
      <form onSubmit={handleSubmit}>
        <label>Nombre completo</label>
        <input name="nombre" onChange={handleChange} required />
        <label>Dirección</label>
        <input name="direccion" onChange={handleChange} required />
        <label>Ciudad</label>
        <input name="ciudad" onChange={handleChange} required />
        <label>Email</label>
        <input name="email" type="email" onChange={handleChange} required />
        <button type="submit" className="btn-principal">Confirmar compra</button>
      </form>
    </div>
  );
}
