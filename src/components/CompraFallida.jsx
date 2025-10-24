import React from "react";
import { Link } from "react-router-dom";

export default function CompraFallida() {
  return (
    <div className="seccion">
      <h2 className="text-danger">❌ Error al procesar el pago</h2>
      <p>Hubo un problema con tu compra. Intenta nuevamente.</p>
      <Link to="/checkout" className="btn-principal">Volver al checkout</Link>
    </div>
  );
}
