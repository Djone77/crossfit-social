import { useState } from "react";
import { Form, Button, Card, Alert } from "react-bootstrap";
import { api } from "../api/client";
import { useNavigate } from "react-router-dom";

export default function CreatePostPage() {
  const [content, setContent] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [err, setErr] = useState("");
  const navigate = useNavigate();

  async function submit(e) {
    e.preventDefault();
    try {
      await api.post("/posts", { content, image_url: imageUrl || null });
      navigate("/");
    } catch (error) {
      setErr(error.response?.data?.message || "Erreur");
    }
  }

  return (
    <Card className="mx-auto" style={{ maxWidth: 600 }}>
      <Card.Body>
        <Card.Title>Créer un post</Card.Title>
        {err && <Alert variant="danger">{err}</Alert>}
        <Form onSubmit={submit}>
          <Form.Group className="mb-3">
            <Form.Label>Contenu</Form.Label>
            <Form.Control as="textarea" rows={4} value={content} onChange={(e) => setContent(e.target.value)} />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Image (URL optionnelle)</Form.Label>
            <Form.Control value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} />
          </Form.Group>
          <Button variant="danger" type="submit">Publier</Button>
        </Form>
      </Card.Body>
    </Card>
  );
}
<Button
  type="submit"
  style={{
    backgroundColor: "var(--color-primary)",
    border: "none",
    color: "var(--color-white)"
  }}
>
  Publier
</Button>
