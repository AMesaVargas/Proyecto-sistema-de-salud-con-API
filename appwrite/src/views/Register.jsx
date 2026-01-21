// views/Register.jsx
import { useState, useContext } from "react";
import "../styles/register-styles.css";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const Register = () => {
  const [user, setUser] = useState({
    name: "",
    lastname: "",
    email: "",
    document: "",
    phone: "",
    birthdate: "",
    age: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { register } = useContext(AuthContext);

  const handleChange = (field, value) => {
    setUser((prevUser) => ({
      ...prevUser,
      [field]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      await register(user);
      alert("Usuario registrado con éxito");
      navigate("/dashboard");
    } catch (err) {
      console.error("Error en registro:", err);
      setError(err.message || "Error al registrar usuario");
    } finally {
      setLoading(false);
    }
  };

  const hasEmptyFields = () => {
    return Object.values(user).some((value) => value === "");
  };

  return (
    <div className="container">
      <form className="register-form" onSubmit={handleSubmit}>
        <h1>Registro de usuarios</h1>

        <TextField
          label="Name"
          variant="outlined"
          value={user.name}
          onChange={(e) => handleChange("name", e.target.value)}
          fullWidth
          margin="normal"
          required
        />

        {/* ... resto de campos ... */}
        <TextField
          label="Last Name"
          variant="outlined"
          value={user.lastname}
          onChange={(e) => handleChange("lastname", e.target.value)}
          fullWidth
          margin="normal"
          required
        />
        <TextField
          label="Email"
          variant="outlined"
          value={user.email}
          onChange={(e) => handleChange("email", e.target.value)}
          fullWidth
          margin="normal"
          required
        />
        <TextField
          label="Document"
          variant="outlined"
          value={user.document}
          onChange={(e) => handleChange("document", e.target.value)}
          fullWidth
          margin="normal"
          required
        />
        <TextField
          label="Phone"
          variant="outlined"
          value={user.phone}
          onChange={(e) => handleChange("phone", e.target.value)}
          fullWidth
          margin="normal"
          required
        />
        <TextField
          label="Birthdate"
          variant="outlined"
          type="date"
          value={user.birthdate}
          onChange={(e) => handleChange("birthdate", e.target.value)}
          fullWidth
          margin="normal"
          required
        />
        <TextField
          label="Age"
          variant="outlined"
          value={user.age}
          onChange={(e) => handleChange("age", e.target.value)}
          fullWidth
          margin="normal"
          required
        />
        <TextField
          label="Password"
          variant="outlined"
          type="password"
          value={user.password}
          onChange={(e) => handleChange("password", e.target.value)}
          fullWidth
          margin="normal"
          required
        />

        {error && (
          <div style={{ color: "red", marginTop: "10px" }}>{error}</div>
        )}

        <Button
          variant="contained"
          type="submit"
          sx={{ mt: 2 }}
          disabled={loading || hasEmptyFields()}
        >
          {loading ? "Registrando..." : "Registrarse"}
        </Button>
      </form>
    </div>
  );
};

export default Register;
