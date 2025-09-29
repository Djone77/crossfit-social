import { Router } from "express";
import { pool } from "../config/db.js";
import { authenticate } from "../middleware/auth.js";

const router = Router();

router.get("/", async (req, res) => {
  const [rows] = await pool.query(`
    SELECT p.id, p.content, p.image_url, p.created_at,
           u.name as author_name,
           (SELECT COUNT(*) FROM likes WHERE post_id = p.id) as like_count,
           (SELECT COUNT(*) FROM comments WHERE post_id = p.id) as comment_count
    FROM posts p
    JOIN users u ON u.id = p.user_id
    ORDER BY p.created_at DESC
  `);
  res.json(rows);
});

router.post("/", authenticate, async (req, res) => {
  const { content, image_url } = req.body;
  const [result] = await pool.query(
    "INSERT INTO posts (user_id, content, image_url) VALUES (?, ?, ?)",
    [req.user.id, content, image_url || null]
  );
  res.status(201).json({ id: result.insertId });
});

router.post("/:id/like", authenticate, async (req, res) => {
  try {
    await pool.query("INSERT INTO likes (post_id, user_id) VALUES (?, ?)", [req.params.id, req.user.id]);
    res.json({ message: "Post liké" });
  } catch {
    res.json({ message: "Déjà liké" });
  }
});

router.post("/:id/comment", authenticate, async (req, res) => {
  const { content } = req.body;
  await pool.query("INSERT INTO comments (post_id, user_id, content) VALUES (?, ?, ?)", [req.params.id, req.user.id, content]);
  res.status(201).json({ message: "Commentaire ajouté" });
});

export default router;
