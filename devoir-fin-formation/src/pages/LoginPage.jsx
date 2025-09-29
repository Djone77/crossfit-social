import { useState } from "react";
import { Form, Button, Card, Alert } from "react-bootstrap";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function LoginPage() {
  const { login, register } = useAuth();
  const [mode, setMode] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      if (mode === "login") {
        await login(email, password);
        navigate("/");
      } else {
        await register(name, email, password);
        setMode("login");
      }
    } catch (error) {
      setErr(error.response?.data?.message || "Erreur");
    }
  }

  return (
    <Card className="mx-auto" style={{ maxWidth: 400 }}>
      <Card.Body>
        <Card.Title>{mode === "login" ? "Connexion" : "Inscription"}</Card.Title>
        {err && <Alert variant="danger">{err}</Alert>}
        <Form onSubmit={handleSubmit}>
          {mode === "register" && (
            <Form.Group className="mb-3">
              <Form.Label>Nom</Form.Label>
              <Form.Control value={name} onChange={(e) => setName(e.target.value)} />
            </Form.Group>
          )}
          <Form.Group className="mb-3">
            <Form.Label>Email</Form.Label>
            <Form.Control type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Mot de passe</Form.Label>
            <Form.Control type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
          </Form.Group>
          <Button variant="danger" type="submit" className="w-100">
            {mode === "login" ? "Se connecter" : "S'inscrire"}
          </Button>
        </Form>
        <Button
          variant="link"
          className="mt-2"
          onClick={() => setMode(mode === "login" ? "register" : "login")}
        >
          {mode === "login" ? "Créer un compte" : "J'ai déjà un compte"}
        </Button>
      </Card.Body>
    </Card>
  );
}
