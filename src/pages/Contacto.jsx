import React, { useState } from "react";
import "../App.css";

export default function Contacto() {
    const [form, setForm] = useState({ nombre: "", email: "", mensaje: "" });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((f) => ({ ...f, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Aquí puedes integrar envío a API o servicio de correo.
        alert("¡Mensaje enviado con éxito!");
        setForm({ nombre: "", email: "", mensaje: "" });
    };

    return (
        <main className="seccion">
            <h1>Contacto</h1>
            <p>¿Tienes alguna pregunta o estás interesado en un auto? Puedes contactarme a través de los siguientes medios:</p>
            <ul>
                <li>Email: ventas@autosmios.com</li>
                <li>Teléfono: +56 9 3303 7702</li>
                <li>Instagram: @autosmios</li>
            </ul>

            <h2>Envíame un mensaje</h2>
            <form onSubmit={handleSubmit}>
                <label htmlFor="nombre">Nombre:</label><br />
                <input
                    type="text"
                    id="nombre"
                    name="nombre"
                    required
                    value={form.nombre}
                    onChange={handleChange}
                /><br /><br />

                <label htmlFor="email">Correo electrónico:</label><br />
                <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                /><br /><br />

                <label htmlFor="mensaje">Mensaje:</label><br />
                <textarea
                    id="mensaje"
                    name="mensaje"
                    rows="5"
                    required
                    value={form.mensaje}
                    onChange={handleChange}
                ></textarea><br /><br />

                <button type="submit">Enviar</button>
            </form>
        </main>
    );
}