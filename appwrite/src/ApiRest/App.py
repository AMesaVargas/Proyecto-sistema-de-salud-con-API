from flask import Flask, jsonify, request
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

# 🔥 SOLO ESTA LÍNEA ES NECESARIA
app.config['JSON_AS_ASCII'] = False

citas = []
next_id = 1

@app.route("/api/citas", methods=["GET"])
def get_citas():
    return jsonify(citas)

@app.route("/api/citas", methods=["POST"])
def crear_cita():
    global next_id
    data = request.get_json()
    
    nueva_cita = {
        "id": next_id,
        "paciente": data.get("paciente"),
        "fecha": data.get("fecha"),
        "hora": data.get("hora"),
        "motivo": data.get("motivo"),
        "especialidad": data.get("especialidad"),
        "estado": "pendiente"
    }
    
    citas.append(nueva_cita)
    next_id += 1
    
    return jsonify({
        "mensaje": "Cita creada con éxito", 
        "cita": nueva_cita
    }), 201

if __name__ == "__main__":
    app.run(debug=True)