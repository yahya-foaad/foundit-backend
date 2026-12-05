import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import itemRoutes from "./routes/item.routes.js";
import updateUserRoute from "./routes/update_user.routes.js";
import adminRoutes from "./routes/admin.routes.js";

const app = express();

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
  res.status(200).json({ status:200,message:"Server is running" ,data:null});
});

app.use("/api/items", itemRoutes);

// app.use("/api/v1/profile", updateUserRoute);
// app.use("/api/v1/admin", adminRoutes);

app.use((req, res) => {
  res
    .status(404)
    .json({ status: 404, message: "Route not found", data: null });
});
export default app;
