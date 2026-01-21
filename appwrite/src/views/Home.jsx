// src/Home.jsx
import React from "react";
import "../styles/Home.css";

const Home = () => {
  return (
    <div className="home">
      {/* Encabezado */}
      <header className="home-header">
        <h1 className="home-title">ProsesTech</h1>
        <p className="home-subtitle">
          Por este portal podrás agendar tus citas médicas, recibir
          notificaciones y gestionar tus medicamentos desde casa.
        </p>
      </header>

      {/* Contenido principal */}
      <main className="home-main">
        <h2 className="home-welcome">Bienvenido a tu portal de salud</h2>

        {/* Opciones - Solo información, sin botones */}
        <div className="home-options">
          {/* Tarjeta 1 */}
          <div className="home-card">
            <h3 className="home-card-title">Agendar Cita</h3>
            <p className="home-card-text">
              Programa una cita médica con facilidad. Accede a nuestro sistema
              para seleccionar especialistas, fechas y horarios disponibles
              según tu conveniencia.
            </p>
            {/* Botón eliminado */}
          </div>

          {/* Tarjeta 2 */}
          <div className="home-card">
            <h3 className="home-card-title">Notificaciones</h3>
            <p className="home-card-text">
              Recibe recordatorios automáticos sobre tus citas programadas y
              medicamentos. Mantente informado sobre tu tratamiento y próximas
              consultas.
            </p>
            {/* Botón eliminado */}
          </div>

          {/* Tarjeta 3 */}
          <div className="home-card">
            <h3 className="home-card-title">Servicios</h3>
            <p className="home-card-text">
              Accede a consultas médicas, gestión de medicamentos y seguimiento
              de tratamientos desde la comodidad de tu hogar. Tu salud en un
              solo lugar.
            </p>
            {/* Botón eliminado */}
          </div>
        </div>

        {/* Mensaje de llamado a la acción */}
        <div className="home-cta-section">
          <p className="home-cta-text">
            <strong>Inicia sesión</strong> para acceder a todas estas
            funcionalidades y gestionar tu salud de manera integral.
          </p>
        </div>
      </main>

      {/* Pie de página */}
      <footer className="home-footer">
        <p>© 2025 ProsesTech - Todos los derechos reservados</p>
      </footer>
    </div>
  );
};

export default Home;
