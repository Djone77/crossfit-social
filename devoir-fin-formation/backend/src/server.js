import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./routes/auth.js";
import postRoutes from "./routes/posts.js";

dotenv.config();
const app = express();

app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());

app.use("/auth", authRoutes);
app.use("/posts", postRoutes);

app.listen(process.env.PORT, () => {
  console.log(`Serveur backend sur http://localhost:${process.env.PORT}`);
});
