import React from "react";
import { Link } from "react-router-dom";

export default function CompraExitosa() {
  return (
    <div className="seccion">
      <h2 className="text-success">✅ ¡Compra realizada con éxito!</h2>
      <p>Gracias por confiar en AutoMarket.</p>
      <Link to="/" className="btn-principal">Volver al inicio</Link>
    </div>
  );
}
