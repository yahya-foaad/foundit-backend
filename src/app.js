import mongoose from "mongoose";
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import connectDB from "./config/db.js";
import itemRoutes from "./routes/item.routes.js";
// import userRoutes from "./routes/user.routes.js";
import updateUserRoute from "./routes/update_user.routes.js";
import adminRoutes from "./routes/admin.routes.js";
import authRoutes from "./routes/auth.routes.js";
import errorHandler from "./middleware/error.middleware.js";

const app = express();

connectDB().catch((err) => console.error("DB error:", err));

const allowedOrigins = process.env.CLIENT_URL
  ? process.env.CLIENT_URL.split(",").map((o) => o.trim())
  : true;

app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
  }),
);
app.use(express.json());
app.use(cookieParser());

app.get("/", (req, res) => {
  res
    .status(200)
    .json({ status: 200, message: "Server is running", data: null });
});

app.use("/api/v1/items", itemRoutes);

app.use("/api/v1/profile", updateUserRoute);

app.use("/api/v1/admin/users", adminRoutes);

app.use((err, req, res, next) => {
  if (err.code === "LIMIT_UNEXPECTED_FILE") {
    return res.status(400).json({
      status: 400,
      message: `Unexpected file field: ${err.field}`,
      data: null,
    });
  }
  if (err.code === "LIMIT_FILE_SIZE") {
    return res
      .status(413)
      .json({ status: 413, message: "Image must be under 2MB", data: null });
  }
  if (err.code === "INVALID_FILE_TYPE") {
    return res
      .status(400)
      .json({ status: 400, message: err.message, data: null });
  }
  console.error(err);
  res
    .status(500)
    .json({ status: 500, message: "Something went wrong", data: null });
});
app.use("/api/auth", authRoutes);
app.use(errorHandler);
export default app;
