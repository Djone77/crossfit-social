import { useEffect, useState } from "react";
import { Card, Button, Row, Col, Spinner } from "react-bootstrap";
import { api } from "../api/client";

export default function FeedPage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Charger les posts depuis l’API
  async function loadPosts() {
    try {
      setLoading(true);
      const res = await api.get("/posts");
      setPosts(res.data);
    } catch (error) {
      console.error("Erreur lors du chargement des posts :", error);
    } finally {
      setLoading(false);
    }
  }

  // Liker un post
  async function likePost(id) {
    try {
      await api.post(`/posts/${id}/like`);
      loadPosts(); // recharger les posts pour mettre à jour le compteur
    } catch (error) {
      console.error("Erreur lors du like :", error);
    }
  }

  // Charger les posts au montage du composant
  useEffect(() => {
    loadPosts();
  }, []);

  if (loading) {
    return (
      <div className="text-center mt-5">
        <Spinner animation="border" variant="danger" />
        <p>Chargement du fil d’actualité...</p>
      </div>
    );
  }

  return (
    <Row>
      {posts.length === 0 ? (
        <p className="text-center">Aucun post pour le moment.</p>
      ) : (
        posts.map((post) => (
          <Col md={6} key={post.id} className="mb-3">
            <Card>
              <Card.Body>
                <Card.Title style={{ color: "var(--color-primary)" }}>
                  {post.author_name}
                </Card.Title>
                <Card.Text>{post.content}</Card.Text>

                {post.image_url && (
                  <img
                    src={post.image_url}
                    alt="post"
                    style={{ maxWidth: "100%", borderRadius: "6px" }}
                  />
                )}

                <div className="d-flex gap-2 mt-3">
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => likePost(post.id)}
                  >
                    ❤️ {post.like_count}
                  </Button>
                  <Button
                    variant="secondary"
                    size="sm"
                    disabled
                  >
                    💬 {post.comment_count}
                  </Button>
                </div>
              </Card.Body>
              <Card.Footer className="text-muted">
                Publié le {new Date(post.created_at).toLocaleString("fr-FR")}
              </Card.Footer>
            </Card>
          </Col>
        ))
      )}
    </Row>
  );
}
