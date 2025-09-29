import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { Container, Navbar, Nav } from "react-bootstrap";
import LoginPage from "./pages/LoginPage";
import FeedPage from "./pages/FeedPage";
import CreatePostPage from "./pages/CreatePostPage";
import ProfilePage from "./pages/ProfilePage";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar bg="dark" variant="dark">
        <Container>
          <Navbar.Brand as={Link} to="/">WOD Connect</Navbar.Brand>
          <Nav>
            <Nav.Link as={Link} to="/">Accueil</Nav.Link>
            <Nav.Link as={Link} to="/create">Créer un post</Nav.Link>
            <Nav.Link as={Link} to="/profile">Profil</Nav.Link>
            <Nav.Link as={Link} to="/login">Connexion</Nav.Link>
          </Nav>
        </Container>
      </Navbar>
      <Container className="mt-4">
        <Routes>
          <Route path="/" element={<FeedPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/create" element={<CreatePostPage />} />
          <Route path="/profile" element={<ProfilePage />} />
        </Routes>
      </Container>
    </BrowserRouter>
  );
}
<Navbar style={{ backgroundColor: "var(--color-dark)" }} variant="dark">
  <Container>
    <Navbar.Brand style={{ color: "var(--color-primary)" }} as={Link} to="/">
      WOD Connect
    </Navbar.Brand>
    <Nav>
      <Nav.Link as={Link} to="/" style={{ color: "var(--color-white)" }}>
        Accueil
      </Nav.Link>
      <Nav.Link as={Link} to="/create" style={{ color: "var(--color-white)" }}>
        Créer un post
      </Nav.Link>
      <Nav.Link as={Link} to="/profile" style={{ color: "var(--color-white)" }}>
        Profil
      </Nav.Link>
    </Nav>
  </Container>
</Navbar>
