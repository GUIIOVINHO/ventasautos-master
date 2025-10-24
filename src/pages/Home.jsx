import React from "react";
import "../App.css";

export default function Home() {
  return (
    <main className="home-container">
      <section className="welcome-section">
        <h1>¡Bienvenidos a AUTOSMIOS!</h1>
      </section>
      <section className="video-section">
        <div className="video-container">
          <iframe
            width="560"
            height="315"
            src="https://www.youtube.com/embed/8thjaRPPNnw"
            title="Los 5 modelos mas baratos de nuestro line up"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          ></iframe>
        </div>
      </section>
    </main>
  );
}