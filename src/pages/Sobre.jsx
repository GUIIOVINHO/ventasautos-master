import React from "react";
import "../App.css";

export default function Sobre() {
    return (
        <main>
            <section className="seccion">
                <h1>Conócenos: Tu Automotora de Confianza 🤝</h1>
                <p>
                    Hola, somos el equipo detrás de esta pasión por los autos. Más que una página, somos un puente que conecta a personas con su próximo vehículo soñado.
                    Nuestra misión es hacer el proceso de compra y venta de autos lo más transparente y emocionante posible.
                </p>
                <p>
                    Contamos con años de experiencia combinada en el mundo automotor, desde la mecánica hasta la atención al cliente,
                    garantizando que cada transacción sea un éxito. ¡Gracias por confiar en nosotros!
                </p>
            </section>

            <section className="seccion">
                <h2>Nuestra Misión y Valores</h2>
                <div className="card-container">
                    <div className="card">
                        <h3>Pasión por los Autos 🏎️</h3>
                        <p style={{ textAlign: "center" }}>
                            Amamos lo que hacemos. Nuestra pasión nos impulsa a buscar los mejores vehículos y a ofrecer un servicio excepcional.
                        </p>
                    </div>
                    <div className="card">
                        <h3>Transparencia y Confianza ✨</h3>
                        <p style={{ textAlign: "center" }}>
                            Creemos en relaciones honestas. Toda la información que necesitas, sin letra pequeña. Tu confianza es nuestro motor.
                        </p>
                    </div>
                    <div className="card">
                        <h3>Servicio de Calidad 👍</h3>
                        <p style={{ textAlign: "center" }}>
                            Estamos aquí para ayudarte. Te acompañamos en cada paso del camino, resolviendo tus dudas y facilitando tu decisión.
                        </p>
                    </div>
                </div>
            </section>
        </main>
    );
}