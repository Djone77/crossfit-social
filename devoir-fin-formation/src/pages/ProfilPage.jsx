import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { api } from "../api/client";
import { Card } from "react-bootstrap";

export default function ProfilePage() {
  const { user } = useAuth();
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    api.get("/posts").then((res) => {
      setPosts(res.data.filter((p) => p.author_name === user.name));
    });
  }, [user]);

  return (
    <>
      <Card className="mb-3">
        <Card.Body>
          <Card.Title>{user.name}</Card.Title>
          <Card.Text>{user.email}</Card.Text>
        </Card.Body>
      </Card>
      {posts.map((p) => (
        <Card key={p.id} className="mb-2">
          <Card.Body>
            <Card.Text>{p.content}</Card.Text>
            {p.image_url && <img src={p.image_url} alt="" style={{ maxWidth: "100%" }} />}
          </Card.Body>
        </Card>
      ))}
    </>
  );
}
<Card className="profile-card" style={{ backgroundColor: "var(--color-white)" }}>
  <Card.Body>
    <Card.Title style={{ color: "var(--color-primary)" }}>{user.name}</Card.Title>
    <Card.Text style={{ color: "var(--color-dark)" }}>{user.email}</Card.Text>
  </Card.Body>
</Card>
