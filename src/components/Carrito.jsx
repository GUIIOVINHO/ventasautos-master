import React, { useContext } from "react";
import { CarritoContext } from "../context/CarritoContext";

export default function Carrito() {
  const { carrito, eliminarAuto, total } = useContext(CarritoContext);

  return (
    <main className="seccion">
      <div className="carrito-contenido">
        <h2>Carrito de compras</h2>
        {carrito.length === 0 ? (
          <p className="carrito-vacio">El carrito está vacío</p>
        ) : (
          <ul className="lista-items-carrito">
            {carrito.map(auto => (
              <li key={auto.id} className="item-carrito">
                <div className="item-detalle">
                    <span className="item-nombre">{auto.marca} {auto.modelo}</span> 
                    <span className="item-cantidad">x {auto.cantidad}</span>
                </div>
                <div className="item-precio-accion">
                    <span className="item-precio">${ (auto.precio * auto.cantidad).toLocaleString() }</span>
                    <button onClick={() => eliminarAuto(auto.id)} className="boton-eliminar">❌</button>
                </div>
              </li>
            ))}
          </ul>
        )}
        <p className="total-carrito">
            Total: <strong>${total.toLocaleString()}</strong>
        </p>
        <button className="boton-checkout">Proceder al Pago</button>
      </div>
    </main>
  );
}