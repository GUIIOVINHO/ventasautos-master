import React from "react";
import { getAutos } from "../data/autosData";
import AutoCard from "./AutoCard";

export default function Ofertas() {
  const autos = getAutos().filter(a => a.oferta);

  return (
    <div className="seccion">
      <h2>🔥 Autos en Oferta</h2>
      <div className="autos-container">
        {autos.map(a => (
          <AutoCard key={a.id} auto={a} />
        ))}
      </div>
    </div>
  );
}
