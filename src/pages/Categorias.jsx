import React from "react";
import AutoCard from "../components/AutoCard";
import { getAutos } from "../data/autosData";
import "../App.css";

export default function Categorias() {
  const autos = getAutos();

  return (
    <div className="seccion">
      <h1>Autos en Venta</h1>
      <div className="autos-container">
        {autos.map((auto) => (
          <AutoCard key={auto.id} auto={auto} />
        ))}
      </div>
    </div>
  );
}
