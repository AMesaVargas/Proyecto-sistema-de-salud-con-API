import React from "react";
import "../styles/services.css";

const Services = () => {
  return (
    <div className="services">
      {/* Encabezado */}
      <header className="services-header">
        <h1>Nuestros Servicios</h1>
        <p>
          Ofrecemos soluciones digitales especializadas en el sector salud, 
          diseñadas para optimizar la atención al paciente y la gestión médica.
        </p>
      </header>

      {/* Tarjetas de servicios */}
      <section className="services-cards">
        <div className="service-card">
          <h3>📅 Gestión de Citas</h3>
          <p>Permite a los pacientes agendar, modificar o cancelar citas médicas en línea.</p>
        </div>

        <div className="service-card">
          <h3>🔔 Notificaciones</h3>
          <p>Envía recordatorios automáticos de citas y medicamentos a los pacientes.</p>
        </div>

        <div className="service-card">
          <h3>💊 Control de Medicamentos</h3>
          <p>Facilita el seguimiento de prescripciones y pedidos de medicamentos.</p>
        </div>

        <div className="service-card">
          <h3>📊 Reportes y Análisis</h3>
          <p>Brinda reportes detallados sobre citas, tratamientos y gestión hospitalaria.</p>
        </div>
      </section>
    </div>
  );
};

export default Services;
