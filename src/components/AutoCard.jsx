import React, { useContext } from "react";
import { CarritoContext } from "../context/CarritoContext";

export default function AutoCard({ auto }) {
  const { agregarAuto } = useContext(CarritoContext);

  return (
    <div className="auto-card">
      <img src={auto.imagen} alt={`${auto.marca} ${auto.modelo}`} />
      <h3>{auto.marca} {auto.modelo}</h3>
      <p>Año: {auto.año}</p>
      <p>Kilometraje: {auto.kilometraje}</p>
      <p className="precio">${auto.precio.toLocaleString()}</p>
      <button className="btn-principal" onClick={() => agregarAuto(auto)}>
        🛒 Agregar al carrito
      </button>
    </div>
  );
}
