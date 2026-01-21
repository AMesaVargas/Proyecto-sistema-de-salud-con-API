import React from "react";
import "./about.css";
const About = () => {
  return (
    <div className="about">
      <h1>Sobre nosotros</h1>
      <p>
        En <strong>ProsesTech</strong>, nos dedicamos a crear soluciones de
        software innovadoras, especialmente enfocadas en el sector salud.
      </p>

      <div className="about-cards">
        <div className="card">
          <h2>💡 Misión</h2>
          <p>
            Desarrollar herramientas digitales que mejoren la calidad de vida de
            los pacientes y optimicen los servicios de salud.
          </p>
        </div>

        <div className="card">
          <h2>🚀 Visión</h2>
          <p>
            Ser líderes en soluciones de software de salud en Latinoamérica,
            destacándonos por innovación y excelencia.
          </p>
        </div>

        <div className="card">
          <h2>🌍 Valores</h2>
          <p>
            Innovación, compromiso, responsabilidad social y pasión por
            transformar la atención médica.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
