import express from "express";
import cors from "cors";
import connectDB from "./config/db.js";
import fakeItemRoutes from "./routes/fakeItem.routes.js";
import updateUserRoute from "./routes/update_user.routes.js";
import adminRoutes from "./routes/admin.routes.js";
import authRoutes from "./routes/auth.routes.js";
import errorHandler from "./middleware/error.middleware.js";

const app = express();

connectDB().catch((err) => console.error("DB error:", err));

app.set("trust proxy", 1);

const allowedOrigins = (process.env.CLIENT_URL || "")
  .split(",")
  .map((o) => o.trim().replace(/\/$/, ""))
  .filter(Boolean);

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      return callback(new Error(`CORS blocked origin: ${origin}`));
    },
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: false,
    optionsSuccessStatus: 204,
  }),
);
app.use(express.json());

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
