import { Router } from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { pool } from "../config/db.js";

const router = Router();

router.post("/register", async (req, res) => {
  const { name, email, password } = req.body;
  const [exists] = await pool.query("SELECT id FROM users WHERE email = ?", [email]);
  if (exists.length) return res.status(409).json({ message: "Email déjà utilisé" });

  const hash = await bcrypt.hash(password, 10);
  await pool.query("INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)", [name, email, hash]);
  res.status(201).json({ message: "Utilisateur créé" });
});

router.post("/login", async (req, res) => {
  const { email, password } = req.body;
  const [rows] = await pool.query("SELECT * FROM users WHERE email = ?", [email]);
  if (!rows.length) return res.status(404).json({ message: "Utilisateur non trouvé" });

  const user = rows[0];
  const ok = await bcrypt.compare(password, user.password_hash);
  if (!ok) return res.status(401).json({ message: "Mot de passe incorrect" });

  const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: "2h" });
  res.json({ token, user: { id: user.id, name: user.name, email: user.email } });
});

export default router;
