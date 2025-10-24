import React, { createContext, useState } from "react";

export const CarritoContext = createContext();

export const CarritoProvider = ({ children }) => {
  const [carrito, setCarrito] = useState([]);

  const agregarAuto = (auto) => {
    setCarrito(prev => {
      const existe = prev.find(item => item.id === auto.id);
      if (existe) {
        return prev.map(item =>
          item.id === auto.id ? { ...item, cantidad: item.cantidad + 1 } : item
        );
      } else {
        return [...prev, { ...auto, cantidad: 1 }];
      }
    });
  };

  const eliminarAuto = (id) => {
    setCarrito(prev => prev.filter(auto => auto.id !== id));
  };

  const total = carrito.reduce((acc, auto) => acc + auto.precio * auto.cantidad, 0);

  return (
    <CarritoContext.Provider value={{ carrito, agregarAuto, eliminarAuto, total }}>
      {children}
    </CarritoContext.Provider>
  );
};
