from flask import Flask, jsonify, request
from flask_cors import CORS
from database import db, crear_base_datos
from models import Usuario, Cita
from datetime import datetime

app = Flask(__name__)
CORS(app)

# Crear base de datos
crear_base_datos()

# Configuración MySQL
app.config["SQLALCHEMY_DATABASE_URI"] = (
    "mysql+pymysql://root:alex1214@localhost:3306/sistema_salud"
)
app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = True

db.init_app(app)

# Crear tablas
with app.app_context():
    db.create_all()
    print("✅ Tablas creadas/verificadas")

@app.route("/")
def home():
    return "API conectada correctamente 🚀"


@app.route("/api/usuarios", methods=["POST"])
def crear_usuario():
    try:
        data = request.get_json()
        
        # Validar que los datos existan
        if not data:
            return jsonify({"error": "No se recibieron datos"}), 400

        usuario = Usuario(
            nombre=data["nombre"],
            apellido=data["apellido"],
            email=data["email"],
            documento=data["documento"],
            telefono=data["telefono"],
            fecha_nacimiento=datetime.strptime(data["fecha_nacimiento"], "%Y-%m-%d"),
            edad=data["edad"],
            password=data["password"]
        )

        db.session.add(usuario)
        db.session.commit()

        return jsonify({
            "mensaje": "Usuario registrado con éxito",
            "id": usuario.id
        }), 201
        
    except Exception as e:
        db.session.rollback()
        print(f"❌ Error al crear usuario: {str(e)}")
        import traceback
        traceback.print_exc()
        return jsonify({"error": f"Error al crear usuario: {str(e)}"}), 500

@app.route("/api/usuarios/<int:id>", methods=["GET"])
def obtener_usuario(id):
    try:
        usuario = Usuario.query.get(id)
        
        if not usuario:
            return jsonify({"error": "Usuario no encontrado"}), 404
        
        return jsonify({
            "id": usuario.id,
            "nombre": usuario.nombre,
            "apellido": usuario.apellido,
            "email": usuario.email,
            "documento": usuario.documento,
            "telefono": usuario.telefono,
            "edad": usuario.edad
        })
        
    except Exception as e:
        print(f"❌ Error al obtener usuario: {str(e)}")
        return jsonify({"error": f"Error al obtener usuario: {str(e)}"}), 500

#
@app.route("/api/citas", methods=["POST"])
def crear_cita():
    try:
        data = request.get_json()
        
        # Log para debugging
        print("📥 Datos recibidos:", data)
        
        # Validar que los datos existan
        if not data:
            return jsonify({"error": "No se recibieron datos"}), 400
        
        # Validar campos requeridos
        campos_requeridos = ["fecha", "hora", "especialidad", "motivo"]
        for campo in campos_requeridos:
            if campo not in data or not data[campo]:
                return jsonify({"error": f"Falta el campo '{campo}'"}), 400
        
        # Obtener usuario_id (puede ser None)
        usuario_id = data.get("usuario_id")
        
        # Si hay usuario_id, validar que exista
        if usuario_id:
            usuario = Usuario.query.get(usuario_id)
            if not usuario:
                return jsonify({"error": f"Usuario con id {usuario_id} no existe"}), 404
        
        # Crear la cita
        cita = Cita(
            fecha=data["fecha"],
            hora=data["hora"],
            especialidad=data["especialidad"],
            motivo=data["motivo"],
            usuario_id=usuario_id
        )

        db.session.add(cita)
        db.session.commit()
        
        print("✅ Cita creada exitosamente con ID:", cita.id)

        return jsonify({
            "mensaje": "Cita creada con éxito",
            "id": cita.id,
            "fecha": cita.fecha,
            "hora": cita.hora,
            "especialidad": cita.especialidad
        }), 201
        
    except Exception as e:
        db.session.rollback()
        print(f"❌ Error al crear cita: {str(e)}")
        import traceback
        traceback.print_exc()  # Esto imprimirá el stack trace completo
        return jsonify({"error": f"Error al crear cita: {str(e)}"}), 500

@app.route("/api/citas", methods=["GET"])
def obtener_citas():
    try:
        citas = Cita.query.all()

        return jsonify([
            {
                "id": c.id,
                "fecha": c.fecha,
                "hora": c.hora,
                "especialidad": c.especialidad,
                "motivo": c.motivo,
                "estado": c.estado,
                "paciente": f"{c.usuario.nombre} {c.usuario.apellido}" if c.usuario else "Sin asignar"
            }
            for c in citas
        ])
        
    except Exception as e:
        print(f"❌ Error al obtener citas: {str(e)}")
        return jsonify({"error": f"Error al obtener citas: {str(e)}"}), 500

@app.route("/api/citas/<int:id>", methods=["GET"])
def obtener_cita(id):
    try:
        cita = Cita.query.get(id)
        
        if not cita:
            return jsonify({"error": "Cita no encontrada"}), 404
        
        return jsonify({
            "id": cita.id,
            "fecha": cita.fecha,
            "hora": cita.hora,
            "especialidad": cita.especialidad,
            "motivo": cita.motivo,
            "estado": cita.estado,
            "paciente": f"{cita.usuario.nombre} {cita.usuario.apellido}" if cita.usuario else "Sin asignar"
        })
        
    except Exception as e:
        print(f"❌ Error al obtener cita: {str(e)}")
        return jsonify({"error": f"Error al obtener cita: {str(e)}"}), 500

@app.route("/api/citas/<int:id>", methods=["PUT"])
def actualizar_cita(id):
    try:
        cita = Cita.query.get(id)
        
        if not cita:
            return jsonify({"error": "Cita no encontrada"}), 404
        
        data = request.get_json()
        
        # Actualizar campos si existen en la petición
        if "fecha" in data:
            cita.fecha = data["fecha"]
        if "hora" in data:
            cita.hora = data["hora"]
        if "especialidad" in data:
            cita.especialidad = data["especialidad"]
        if "motivo" in data:
            cita.motivo = data["motivo"]
        if "estado" in data:
            cita.estado = data["estado"]
        
        db.session.commit()
        
        print(f"✅ Cita {id} actualizada exitosamente")
        
        return jsonify({
            "mensaje": "Cita actualizada con éxito",
            "id": cita.id
        })
        
    except Exception as e:
        db.session.rollback()
        print(f"❌ Error al actualizar cita: {str(e)}")
        return jsonify({"error": f"Error al actualizar cita: {str(e)}"}), 500

@app.route("/api/citas/<int:id>", methods=["DELETE"])
def eliminar_cita(id):
    try:
        cita = Cita.query.get(id)
        
        if not cita:
            return jsonify({"error": "Cita no encontrada"}), 404
        
        db.session.delete(cita)
        db.session.commit()
        
        print(f"✅ Cita {id} eliminada exitosamente")
        
        return jsonify({
            "mensaje": "Cita eliminada con éxito"
        })
        
    except Exception as e:
        db.session.rollback()
        print(f"❌ Error al eliminar cita: {str(e)}")
        return jsonify({"error": f"Error al eliminar cita: {str(e)}"}), 500


@app.route("/api/test", methods=["GET"])
def test():
    return jsonify({
        "mensaje": "API funcionando correctamente",
        "endpoints": {
            "usuarios": "/api/usuarios",
            "citas": "/api/citas"
        }
    })

if __name__ == "__main__":
    app.run(debug=True, port=5000)