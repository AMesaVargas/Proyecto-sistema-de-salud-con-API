import React, { useState, useContext, useEffect } from "react";
import { AuthContext } from "../context/AuthContext";

const Dashboard = () => {
  const { user, logout } = useContext(AuthContext);
  const [activeTab, setActiveTab] = useState("home");
  const [mensaje, setMensaje] = useState("");

  // Limpiar mensaje después de 3 segundos
  useEffect(() => {
    if (mensaje) {
      const timer = setTimeout(() => {
        setMensaje("");
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [mensaje]);

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <div
        style={{
          background: "#252e96ff",
          color: "white",
          padding: "20px",
          borderRadius: "10px",
          marginBottom: "20px",
          position: "relative"
        }}
      >
        <h1>Hola, {user?.perfil?.name || user?.name}!</h1>
        <p>¿Qué necesitas hacer hoy?</p>
        
        {/* Mensaje pequeño */}
        {mensaje && (
          <div style={{
            position: "absolute",
            top: "10px",
            right: "10px",
            background: "#252e96ff",
            color: "white",
            padding: "10px 15px",
            borderRadius: "5px",
            border: "2px solid white",
            fontSize: "14px"
          }}>
            {mensaje}
          </div>
        )}
      </div>

      {/* Navegación Simple */}
      <div
        style={{
          display: "flex",
          gap: "10px",
          marginBottom: "20px",
          flexWrap: "wrap",
        }}
      >
        <button
          onClick={() => setActiveTab("home")}
          style={{
            padding: "10px 20px",
            border: "none",
            background: activeTab === "home" ? "#252e96ff" : "#ddd",
            color: activeTab === "home" ? "white" : "black",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          🏠 Inicio
        </button>
        <button
          onClick={() => setActiveTab("citas")}
          style={{
            padding: "10px 20px",
            border: "none",
            background: activeTab === "citas" ? "#4CAF50" : "#ddd",
            color: activeTab === "citas" ? "white" : "black",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          📅 Citas
        </button>
        <button
          onClick={() => setActiveTab("medicamentos")}
          style={{
            padding: "10px 20px",
            border: "none",
            background: activeTab === "medicamentos" ? "#4CAF50" : "#ddd",
            color: activeTab === "medicamentos" ? "white" : "black",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          💊 Medicamentos
        </button>
        <button
          onClick={() => setActiveTab("notificaciones")}
          style={{
            padding: "10px 20px",
            border: "none",
            background: activeTab === "notificaciones" ? "#4CAF50" : "#ddd",
            color: activeTab === "notificaciones" ? "white" : "black",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          🔔 Notificaciones
        </button>
        <button
          onClick={logout}
          style={{
            padding: "10px 20px",
            border: "none",
            background: "#ff6b6b",
            color: "white",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          🚪 Salir
        </button>
      </div>

      {/* Contenido Simple */}
      <div
        style={{
          background: "white",
          padding: "20px",
          borderRadius: "10px",
          boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
        }}
      >
        {activeTab === "home" && <HomeTab user={user} />}
        {activeTab === "citas" && <CitasTab setMensaje={setMensaje} user={user} />}
        {activeTab === "medicamentos" && <MedicamentosTab />}
        {activeTab === "notificaciones" && <NotificacionesTab setMensaje={setMensaje} />}
      </div>
    </div>
  );
};

// Componente Home Simple
const HomeTab = ({ user }) => (
  <div>
    <h2>Tu Información</h2>
    <div style={{ display: "grid", gap: "15px" }}>
      <div
        style={{
          padding: "15px",
          border: "1px solid #ddd",
          borderRadius: "5px",
        }}
      >
        <p>
          <strong>Nombre:</strong> {user?.perfil?.name || user?.name}
        </p>
        <p>
          <strong>Email:</strong> {user?.email}
        </p>
        <p>
          <strong>Documento:</strong> {user?.perfil?.document}
        </p>
      </div>
    </div>
  </div>
);

// Componente Medicamentos
const MedicamentosTab = () => (
  <div>
    <h2>💊 Gestión de Medicamentos</h2>
    
    <div style={{
      padding: "20px",
      background: "#f0f8ff",
      borderRadius: "10px",
      border: "2px solid #e0e0e0",
      textAlign: "center",
      marginBottom: "20px"
    }}>
      <div style={{ fontSize: "48px", marginBottom: "15px" }}>🚧</div>
      <h3 style={{ color: "#252e96ff", marginBottom: "15px" }}>
        Próximamente disponible
      </h3>
      <p style={{ fontSize: "16px", lineHeight: "1.6", color: "#666" }}>
        Por este portal próximamente podrás visualizar si tienes medicamentos pendientes por reclamar y consultar disponibilidad
      </p>
    </div>

    <div style={{
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
      gap: "15px",
      marginTop: "20px"
    }}>
      <div style={{
        padding: "15px",
        background: "#fff",
        border: "1px solid #ddd",
        borderRadius: "8px",
        textAlign: "center"
      }}>
        <div style={{ fontSize: "24px", marginBottom: "10px" }}>📋</div>
        <h4>Medicamentos Pendientes</h4>
        <p style={{ fontSize: "14px", color: "#666" }}>Revisa tus medicamentos por reclamar</p>
      </div>

      <div style={{
        padding: "15px",
        background: "#fff",
        border: "1px solid #ddd",
        borderRadius: "8px",
        textAlign: "center"
      }}>
        <div style={{ fontSize: "24px", marginBottom: "10px" }}>🔍</div>
        <h4>Consultar Disponibilidad</h4>
        <p style={{ fontSize: "14px", color: "#666" }}>Verifica stock de medicamentos</p>
      </div>

      <div style={{
        padding: "15px",
        background: "#fff",
        border: "1px solid #ddd",
        borderRadius: "8px",
        textAlign: "center"
      }}>
        <div style={{ fontSize: "24px", marginBottom: "10px" }}>📱</div>
        <h4>Notificaciones</h4>
        <p style={{ fontSize: "14px", color: "#666" }}>Alertas sobre tus medicamentos</p>
      </div>
    </div>
  </div>
);

// Componente Citas Simple - MODIFICADO PARA USAR API
const CitasTab = ({ setMensaje, user }) => {
  const [form, setForm] = useState({
    fecha: "",
    hora: "",
    especialidad: "",
    motivo: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  // NUEVA FUNCIÓN handleSubmit que usa la API
  const handleSubmit = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (isSubmitting) {
      return;
    }

    console.log("✅ Botón presionado - Formulario enviado a la API");

    // Validar que todos los campos estén llenos
    if (!form.fecha || !form.hora || !form.especialidad || !form.motivo) {
      setMensaje("❌ Por favor completa todos los campos");
      return;
    }

    setIsSubmitting(true);

    try {
      // Datos para enviar a la API
      const citaData = {
    fecha: form.fecha,
    hora: form.hora,
    especialidad: form.especialidad,
    motivo: form.motivo,
  usuario_id: user.id
};


      console.log("Enviando a API:", citaData);

      // Llamar a la API Flask
      const response = await fetch('http://localhost:5000/api/citas', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(citaData)
      });

      if (!response.ok) {
        throw new Error('Error en la respuesta de la API');
      }

      const result = await response.json();
      console.log("Respuesta API:", result);

      // También guardar en localStorage (opcional - para mantener tu funcionalidad actual)
      let citas = [];
      try {
        const citasGuardadas = localStorage.getItem("citas");
        if (citasGuardadas) {
          citas = JSON.parse(citasGuardadas);
        }
      } catch (error) {
        console.log("Error al leer localStorage:", error);
        citas = [];
      }

      const nuevaCita = {
        ...form,
        id: Date.now(),
        fechaCreacion: new Date().toLocaleString(),
        estado: "pendiente"
      };

      const citasActualizadas = [...citas, nuevaCita];
      localStorage.setItem("citas", JSON.stringify(citasActualizadas));

      // Resetear formulario
      setForm({ fecha: "", hora: "", especialidad: "", motivo: "" });
      
      // Mostrar mensaje de éxito
      setMensaje("✅ Cita agendada exitosamente en el servidor!");
      
      console.log("✅ Cita guardada en API y localStorage");

    } catch (error) {
      console.error("Error al guardar la cita en la API:", error);
      setMensaje("❌ Error al conectar con el servidor. Intenta de nuevo.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Función para manejar cambios en los inputs
  const handleInputChange = (field, value) => {
    setForm(prevForm => ({
      ...prevForm,
      [field]: value
    }));
  };

  return (
    <div>
      <h2>Agendar Cita Rápida</h2>

      <form
        onSubmit={handleSubmit}
        style={{ display: "grid", gap: "15px", maxWidth: "400px" }}
      >
        <div>
          <label htmlFor="fecha">Fecha:</label>
          <input
            id="fecha"
            type="date"
            value={form.fecha}
            onChange={(e) => handleInputChange("fecha", e.target.value)}
            required
            min={new Date().toISOString().split('T')[0]} // No permitir fechas pasadas
            style={{ 
              width: "100%", 
              padding: "8px", 
              marginTop: "5px",
              border: "1px solid #ddd",
              borderRadius: "4px"
            }}
          />
        </div>

        <div>
          <label htmlFor="hora">Hora:</label>
          <select
            id="hora"
            value={form.hora}
            onChange={(e) => handleInputChange("hora", e.target.value)}
            required
            style={{ 
              width: "100%", 
              padding: "8px", 
              marginTop: "5px",
              border: "1px solid #ddd",
              borderRadius: "4px"
            }}
          >
            <option value="">Selecciona hora</option>
            <option value="08:00">08:00 AM</option>
            <option value="09:00">09:00 AM</option>
            <option value="10:00">10:00 AM</option>
            <option value="11:00">11:00 AM</option>
            <option value="14:00">02:00 PM</option>
            <option value="15:00">03:00 PM</option>
            <option value="16:00">04:00 PM</option>
            <option value="17:00">05:00 PM</option>
          </select>
        </div>

        <div>
          <label htmlFor="especialidad">Especialidad:</label>
          <select
            id="especialidad"
            value={form.especialidad}
            onChange={(e) => handleInputChange("especialidad", e.target.value)}
            required
            style={{ 
              width: "100%", 
              padding: "8px", 
              marginTop: "5px",
              border: "1px solid #ddd",
              borderRadius: "4px"
            }}
          >
            <option value="">Selecciona especialidad</option>
            <option value="Medicina General">Medicina General</option>
            <option value="Pediatría">Pediatría</option>
            <option value="Ginecología">Ginecología</option>
            <option value="Cardiología">Cardiología</option>
            <option value="Dermatología">Dermatología</option>
            <option value="Ortopedia">Ortopedia</option>
            <option value="Odontología">Odontología</option>
            <option value="Psicología">Psicología</option>
            <option value="Neurología">Neurología</option>
            <option value="Oftalmología">Oftalmología</option>
          </select>
        </div>

        <div>
          <label htmlFor="motivo">Motivo:</label>
          <textarea
            id="motivo"
            value={form.motivo}
            onChange={(e) => handleInputChange("motivo", e.target.value)}
            required
            style={{
              width: "100%",
              padding: "8px",
              marginTop: "5px",
              height: "80px",
              border: "1px solid #ddd",
              borderRadius: "4px",
              resize: "vertical"
            }}
            placeholder="¿Por qué necesitas la cita? Describe brevemente tus síntomas o el motivo de la consulta..."
          />
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          style={{
            background: isSubmitting ? "#cccccc" : "#4CAF50",
            color: "white",
            padding: "12px",
            border: "none",
            borderRadius: "5px",
            cursor: isSubmitting ? "not-allowed" : "pointer",
            fontSize: "16px",
            fontWeight: "bold",
            transition: "background-color 0.3s ease"
          }}
          onMouseOver={(e) => {
            if (!isSubmitting) {
              e.target.style.background = "#45a049";
            }
          }}
          onMouseOut={(e) => {
            if (!isSubmitting) {
              e.target.style.background = "#4CAF50";
            }
          }}
        >
          {isSubmitting ? "⏳ Agendando..." : "📅 Agendar Cita"}
        </button>
      </form>

      {/* Información adicional */}
      <div style={{
        marginTop: "20px",
        padding: "15px",
        background: "#f0f8ff",
        borderRadius: "5px",
        border: "1px solid #e0e0e0"
      }}>
        <h4 style={{ margin: "0 0 10px 0", color: "#333" }}>ℹ️ Información importante:</h4>
        <ul style={{ margin: 0, paddingLeft: "20px", color: "#666" }}>
          <li>Por este portal podras agendar tus citas en las 24 horas del dia</li>
          <li>Recibirás una confirmación en la sección de notificaciones</li>
         </ul>
      </div>
    </div>
  );
};

// Componente Notificaciones - MODIFICADO PARA CARGAR DESDE API
const NotificacionesTab = ({ setMensaje }) => {
  const [citas, setCitas] = useState([]);

  // Cargar citas al montar el componente - DESDE LA API
  useEffect(() => {
    const cargarCitas = async () => {
      try {
        // Intentar cargar desde la API
        const response = await fetch('http://localhost:5000/api/citas');
        if (response.ok) {
          const citasAPI = await response.json();
          setCitas(citasAPI);
        } else {
          // Si falla la API, cargar desde localStorage
          throw new Error('API no disponible');
        }
      } catch (error) {
        console.log("Cargando desde localStorage:", error);
        try {
          const citasGuardadas = localStorage.getItem("citas");
          if (citasGuardadas) {
            const citasParseadas = JSON.parse(citasGuardadas);
            setCitas(citasParseadas);
          } else {
            setCitas([]);
          }
        } catch (localError) {
          console.log("Error cargando citas:", localError);
          setCitas([]);
        }
      }
    };

    cargarCitas();
    
    // También escuchar cambios en localStorage
    const handleStorageChange = () => {
      cargarCitas();
    };
    
    window.addEventListener('storage', handleStorageChange);
    
    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  const confirmarCita = (id) => {
    const citasActualizadas = citas.map(cita => 
      cita.id === id ? { ...cita, estado: "confirmada" } : cita
    );
    localStorage.setItem("citas", JSON.stringify(citasActualizadas));
    setCitas(citasActualizadas);
    setMensaje("✅ Cita confirmada exitosamente!");
  };

  const cancelarCita = async (id) => {
    if (!window.confirm("¿Estás seguro de que quieres cancelar esta cita?")) {
      return;
    }

    try {
      // Eliminar de la base de datos primero
      const response = await fetch(`http://localhost:5000/api/citas/${id}`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
        }
      });

      if (!response.ok) {
        // Si la API falla, intentar obtener el mensaje de error
        let errorMessage = 'Error al eliminar la cita del servidor';
        try {
          const errorData = await response.json();
          errorMessage = errorData.error || errorMessage;
        } catch (e) {
          errorMessage = `Error ${response.status}: ${response.statusText}`;
        }
        throw new Error(errorMessage);
      }

      // Si se eliminó exitosamente de la base de datos, actualizar el estado local
      const citasActualizadas = citas.filter(cita => cita.id !== id);
      setCitas(citasActualizadas);
      
      // También eliminar de localStorage si existe
      try {
        const citasGuardadas = localStorage.getItem("citas");
        if (citasGuardadas) {
          const citasParseadas = JSON.parse(citasGuardadas);
          const citasLocalActualizadas = citasParseadas.filter(cita => cita.id !== id);
          localStorage.setItem("citas", JSON.stringify(citasLocalActualizadas));
        }
      } catch (localError) {
        console.log("Error al actualizar localStorage:", localError);
      }

      setMensaje("✅ Cita cancelada y eliminada exitosamente del sistema");
      console.log("✅ Cita eliminada exitosamente de la base de datos y de la página");

    } catch (error) {
      console.error("❌ Error al cancelar la cita:", error);
      setMensaje(`❌ Error al cancelar la cita: ${error.message}`);
    }
  };

  return (
    <div>
      <h2>🔔 Mis Citas Agendadas</h2>
      
      {citas.length === 0 ? (
        <div style={{
          textAlign: "center",
          padding: "40px",
          background: "#f8f9fa",
          borderRadius: "10px",
          color: "#666"
        }}>
          <p style={{ fontSize: "18px" }}>No tienes citas agendadas</p>
          <p>Cuando agendes una cita, aparecerá aquí</p>
        </div>
      ) : (
        <div style={{ display: "grid", gap: "15px" }}>
          {citas
            .sort((a, b) => new Date(a.fecha) - new Date(b.fecha)) // Ordenar por fecha
            .map((cita) => (
            <div
              key={cita.id}
              style={{
                padding: "20px",
                border: "2px solid #e0e0e0",
                borderRadius: "10px",
                background: "#f8f9fa"
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div>
                  <p><strong>📅 Fecha:</strong> {cita.fecha}</p>
                  <p><strong>⏰ Hora:</strong> {cita.hora}</p>
                  <p><strong>🏥 Especialidad:</strong> {cita.especialidad}</p>
                  <p><strong>📝 Motivo:</strong> {cita.motivo}</p>
                  <p><strong>👤 Paciente:</strong> {cita.paciente}</p>
                  <p><strong>🔄 Estado:</strong> 
                    <span style={{ 
                      color: cita.estado === "pendiente" ? "#ffa500" : "#4CAF50",
                      fontWeight: "bold",
                      marginLeft: "5px"
                    }}>
                      {cita.estado === "pendiente" ? "⏳ Pendiente" : "✅ Confirmada"}
                    </span>
                  </p>
                  {cita.fechaCreacion && (
                    <p><strong>📋 Agendada:</strong> {cita.fechaCreacion}</p>
                  )}
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
                  {cita.estado === "pendiente" && (
                    <button
                      onClick={() => confirmarCita(cita.id)}
                      style={{
                        background: "#4CAF50",
                        color: "white",
                        padding: "8px 12px",
                        border: "none",
                        borderRadius: "5px",
                        cursor: "pointer",
                        fontSize: "12px"
                      }}
                    >
                      ✅ Confirmar
                    </button>
                  )}
                  <button
                    onClick={() => cancelarCita(cita.id)}
                    style={{
                      background: "#ff6b6b",
                      color: "white",
                      padding: "8px 12px",
                      border: "none",
                      borderRadius: "5px",
                      cursor: "pointer",
                      fontSize: "12px"
                    }}
                  >
                    ❌ Cancelar
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;