import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import updateUserRoute from "./routes/update_user.routes.js";
import adminRoutes from "./routes/admin.routes.js";

const app = express();

app.use(cors({ origin: process.env.CLIENT_URL, credentials: true }));
app.use(express.json());
app.use(cookieParser());

app.get("/", (req, res) => {
  res.status(200).json({ status:200,message:"Server is running" ,data:null});
});

// app.use("/api/v1/profile", updateUserRoute);
// app.use("/api/v1/admin", adminRoutes);

app.use((req, res) => {
  res
    .status(404)
    .json({ status: 404, message: "Route not found", data: null });
});
export default app;
