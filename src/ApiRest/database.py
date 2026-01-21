from flask_sqlalchemy import SQLAlchemy
import pymysql

db = SQLAlchemy()

def crear_base_datos():
    connection = pymysql.connect(
        host="localhost",
        user="root",
        password="alex1214"
    )
    cursor = connection.cursor()
    cursor.execute("CREATE DATABASE IF NOT EXISTS sistema_salud")
    connection.commit()
    cursor.close()
    connection.close()
    print("✅ Base de datos verificada/creada")
