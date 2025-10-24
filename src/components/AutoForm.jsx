import React, { useState, useContext } from "react";
import { CarritoContext } from "../context/CarritoContext";

export default function AutoForm() {
  const { agregarAuto } = useContext(CarritoContext);

  const [auto, setAuto] = useState({
    id: "",
    marca: "",
    modelo: "",
    año: "",
    kilometraje: "",
    precio: "",
    imagen: ""
  });

  const handleChange = (e) => {
    setAuto({
      ...auto,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validación mínima
    if (!auto.id || !auto.marca || !auto.modelo || !auto.precio) {
      alert("Completa los campos obligatorios");
      return;
    }

    // Convertir a número los campos que lo necesiten
    const nuevoAuto = {
      ...auto,
      id: Number(auto.id),
      año: Number(auto.año),
      kilometraje: Number(auto.kilometraje),
      precio: Number(auto.precio)
    };

    // Agregar al carrito (opcional)
    agregarAuto(nuevoAuto);

    // Limpiar formulario
    setAuto({
      id: "",
      marca: "",
      modelo: "",
      año: "",
      kilometraje: "",
      precio: "",
      imagen: ""
    });

    alert("Auto agregado al carrito!");
  };

  return (
    <form onSubmit={handleSubmit} className="auto-form">
      <h2>Agregar Auto</h2>
      <input type="number" name="id" placeholder="ID único" value={auto.id} onChange={handleChange} />
      <input type="text" name="marca" placeholder="Marca" value={auto.marca} onChange={handleChange} />
      <input type="text" name="modelo" placeholder="Modelo" value={auto.modelo} onChange={handleChange} />
      <input type="number" name="año" placeholder="Año" value={auto.año} onChange={handleChange} />
      <input type="number" name="kilometraje" placeholder="Kilometraje" value={auto.kilometraje} onChange={handleChange} />
      <input type="number" name="precio" placeholder="Precio" value={auto.precio} onChange={handleChange} />
      <input type="text" name="imagen" placeholder="URL Imagen" value={auto.imagen} onChange={handleChange} />
      <button type="submit">Agregar al carrito</button>
    </form>
  );
}
