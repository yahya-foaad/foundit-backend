import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import itemRoutes from "./routes/item.routes.js";

const app = express();

app.use(cors({ origin: process.env.CLIENT_URL, credentials: true }));
app.use(express.json());
app.use(cookieParser());

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.use("/api/items", itemRoutes);

export default app;
