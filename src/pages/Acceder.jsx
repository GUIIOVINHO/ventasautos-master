import React, { useState } from "react";
import "../App.css"; 

export default function Acceder() {
  // Estado para alternar entre 'login' y 'register'
  const [isLoginMode, setIsLoginMode] = useState(true);

  // Estado para manejar los datos del formulario (opcional, pero buena práctica)
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    confirmPassword: "", // Solo para registro
  });

  // Función genérica para manejar cambios en el input
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Función para manejar el envío del formulario
  const handleSubmit = (e) => {
    e.preventDefault();
    if (isLoginMode) {
      console.log("Iniciando Sesión con:", formData.email, formData.password);
      // Aquí iría la lógica de autenticación (fetch a API)
    } else {
      console.log("Registrando nuevo usuario:", formData.email, formData.password);
      // Aquí iría la lógica de registro (fetch a API)
    }
    // Opcional: limpiar formulario
    setFormData({ email: "", password: "", confirmPassword: "" });
  };

  // Función para cambiar de modo
  const switchModeHandler = () => {
    setIsLoginMode(prevMode => !prevMode);
    // Limpiar campos al cambiar de modo
    setFormData({ email: "", password: "", confirmPassword: "" });
  };

  return (
    // Usa la clase que tiene flex-grow: 1 para empujar el footer
    <main className="seccion"> 
      <section className="acceder-container">
        
        {/* Título dinámico */}
        <h1>{isLoginMode ? "Iniciar Sesión" : "Crear Cuenta"}</h1>

        {/* Formulario */}
        <form className="auth-form" onSubmit={handleSubmit}>
          
          <input
            type="email"
            name="email"
            placeholder="Correo Electrónico"
            required
            value={formData.email}
            onChange={handleChange}
          />
          
          <input
            type="password"
            name="password"
            placeholder="Contraseña"
            required
            value={formData.password}
            onChange={handleChange}
          />
          
          {/* Campo "Confirmar Contraseña" solo en modo Registro */}
          {!isLoginMode && (
            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirmar Contraseña"
              required
              value={formData.confirmPassword}
              onChange={handleChange}
            />
          )}

          {/* Botón de Enviar (dinámico) */}
          <button type="submit">
            {isLoginMode ? "Acceder" : "Registrarse"}
          </button>
        </form>

        {/* Alternador de Modo */}
        <div className="switch-mode">
          {isLoginMode ? "¿No tienes una cuenta?" : "¿Ya tienes cuenta?"}
          <button type="button" onClick={switchModeHandler} className="link-button">
            {isLoginMode ? "Regístrate aquí" : "Inicia Sesión"}
          </button>
        </div>

      </section>
    </main>
  );
}