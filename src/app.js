import express from "express";
import cors from "cors";
import connectDB from "./config/db.js";
import fakeItemRoutes from "./routes/fakeItem.routes.js";
import updateUserRoute from "./routes/update_user.routes.js";
import adminRoutes from "./routes/admin.routes.js";
import authRoutes from "./routes/auth.routes.js";
import errorHandler from "./middleware/error.middleware.js";
import { apiLimiter } from "./middleware/globalRateLimit.middleware.js";

const app = express();

connectDB().catch((err) => console.error("DB error:", err));

app.set("trust proxy", 1);

const allowedOrigins = (process.env.CLIENT_URL || "")
  .split(",")
  .map((o) => o.trim())
  .filter(Boolean);

app.use(
  cors({
    origin: allowedOrigins,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: false,
  }),
);
app.use(express.json());
app.use("/api", apiLimiter);

app.get("/", (req, res) => {
  res
    .status(200)
    .json({ status: 200, message: "Server is running", data: null });
});

app.use("/api/auth", authRoutes);
app.use("/api/v1/fake-items", fakeItemRoutes);
app.use("/api/v1/profile", updateUserRoute);
app.use("/api/v1/admin", adminRoutes);

app.use(errorHandler);

export default app;
