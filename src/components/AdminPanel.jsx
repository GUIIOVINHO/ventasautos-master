import React, { useState } from "react";
import { getAutos, addAuto, deleteAuto } from "../data/autosData";

export default function AdminPanel() {
  const [autos, setAutos] = useState(getAutos());
  const [nuevo, setNuevo] = useState({ marca: "", modelo: "", precio: "", categoria: "", oferta: false });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setNuevo({ ...nuevo, [name]: type === "checkbox" ? checked : value });
  };

  const handleAdd = () => {
    addAuto(nuevo);
    setAutos(getAutos());
    setNuevo({ marca: "", modelo: "", precio: "", categoria: "", oferta: false });
  };

  const handleDelete = (id) => {
    deleteAuto(id);
    setAutos(getAutos());
  };

  return (
    <div className="seccion">
      <h2>🧰 Panel de Administración</h2>
      <div className="card p-3 mb-4">
        <input name="marca" placeholder="Marca" value={nuevo.marca} onChange={handleChange} />
        <input name="modelo" placeholder="Modelo" value={nuevo.modelo} onChange={handleChange} />
        <input name="precio" type="number" placeholder="Precio" value={nuevo.precio} onChange={handleChange} />
        <input name="categoria" placeholder="Categoría" value={nuevo.categoria} onChange={handleChange} />
        <label><input type="checkbox" name="oferta" checked={nuevo.oferta} onChange={handleChange} /> En oferta</label>
        <button className="btn-principal mt-2" onClick={handleAdd}>Agregar</button>
      </div>

      <table className="table">
        <thead>
          <tr><th>ID</th><th>Marca</th><th>Modelo</th><th>Precio</th><th>Categoría</th><th>Oferta</th><th></th></tr>
        </thead>
        <tbody>
          {autos.map(a => (
            <tr key={a.id}>
              <td>{a.id}</td>
              <td>{a.marca}</td>
              <td>{a.modelo}</td>
              <td>${a.precio}</td>
              <td>{a.categoria}</td>
              <td>{a.oferta ? "Sí" : "No"}</td>
              <td><button className="btn btn-danger btn-sm" onClick={() => handleDelete(a.id)}>Eliminar</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
