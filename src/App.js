import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Categorias from "./pages/Categorias";
import Contacto from "./pages/Contacto";
import Sobre from "./pages/Sobre";
import Carrito from "./components/Carrito";
import Acceder from "./pages/Acceder";
import { CarritoProvider } from "./context/CarritoContext";

function App() {
  return (
    <CarritoProvider>
      <Router>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/autos" element={<Categorias />} />
          <Route path="/carrito" element={<Carrito />} />
          <Route path="/contacto" element={<Contacto />} />
          <Route path="/sobre" element={<Sobre />} />
          <Route path="/acceder" element={<Acceder />} />
          {/* otras rutas */}
        </Routes>
        <Footer />
      </Router>
    </CarritoProvider>
  );
}

export default App;
