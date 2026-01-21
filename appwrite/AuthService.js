import { account, databases, ID } from "./AppwriteService";

class AuthService {
  dbId = "68ee747a002bcd1809ca";
  profileCollection = "users";

  async register({
    email,
    password,
    name,
    lastname,
    document,
    phone,
    birthdate,
    age,
  }) {
    try {
      // 1️⃣ Crear usuario en el sistema de autenticación
      const newUser = await account.create(ID.unique(), email, password, name);

      // 2️⃣ Pequeña pausa para asegurar que el usuario se creó
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // 3️⃣ Crear sesión
      await account.createEmailPasswordSession(email, password);

      // 4️⃣ Crear documento del perfil - CONVERTIR A NÚMERO
      await databases.createDocument(
        this.dbId,
        this.profileCollection,
        newUser.$id,
        {
          name,
          lastname,
          document: parseInt(document, 10), // ← Convertir a número entero
          phone: parseInt(phone, 10), // ← Convertir a número entero
          birthdate,
          age: parseInt(age, 10), // ← Convertir a número entero
          email,
        },
      );

      // 5️⃣ Registrar también en MySQL a través de la API Flask
      try {
        await fetch('http://localhost:5000/api/usuarios', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            nombre: name,
            apellido: lastname,
            email: email,
            documento: document.toString(), // Asegurar que sea string
            telefono: phone.toString(), // Asegurar que sea string
            fecha_nacimiento: birthdate,
            edad: parseInt(age, 10),
            password: password, // La API Flask lo hasheará
          }),
        });
        console.log("✅ Usuario registrado también en MySQL");
      } catch (mysqlError) {
        console.warn("⚠️ No se pudo registrar en MySQL (puede que la API no esté corriendo):", mysqlError);
        // No lanzamos error para no interrumpir el registro en Appwrite
      }

      return await this.getUserProfile();
    } catch (err) {
      console.error("❌ Error al registrar:", err);

      // Si falla la creación del perfil, eliminar el usuario de auth
      if (err.code === 401 || err.code === 403) {
        try {
          await account.delete();
        } catch (deleteError) {
          console.error("No se pudo eliminar el usuario:", deleteError);
        }
      }

      throw err;
    }
  }

  // 🔹 Iniciar sesión
  async login(email, password) {
    try {
      await account.createEmailPasswordSession(email, password);
      const userProfile = await this.getUserProfile();
      localStorage.setItem("authState", "loggedIn"); // ← Bandera
      return userProfile;
    } catch (err) {
      console.error("Error al iniciar sesión:", err);
      throw err;
    }
  }

  // 🔹 Obtener el perfil del usuario actual
  async getUserProfile() {
    const user = await account.get();
    const perfil = await databases.getDocument(
      this.dbId,
      this.profileCollection,
      user.$id,
    );
    return { ...user, perfil };
  }

  // 🔹 Cerrar sesión
  async logout() {
    try {
      await account.deleteSession("current");
      localStorage.setItem("authState", "loggedOut"); // ← Bandera
      console.log("Sesión cerrada correctamente");
    } catch (err) {
      console.error("Error cerrando sesión:", err);
    }
  }

  // 🔹 Verificar si hay sesión activa
  async isLoggedIn() {
    try {
      await account.get();
      return true;
    } catch {
      return false;
    }
  }

  // 🔹 Eliminar cuenta (y su perfil)
  async deleteAccount() {
    const user = await account.get();
    await databases.deleteDocument(this.dbId, this.profileCollection, user.$id);
    await account.delete();
  }
}

export default new AuthService();
