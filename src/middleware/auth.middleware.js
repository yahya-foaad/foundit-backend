import jwt from "jsonwebtoken";
import User from "../models/user.model.js";

const auth = async (req, res, next) => {
  try {
    const header = req.headers.authorization || "";

    if (!header.startsWith("Bearer ")) {
      return res.status(401).json({ message: "لازم تسجل دخول الأول" });
    }

    const token = header.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findById(decoded.id);
    if (!user) {
      return res.status(401).json({ message: "المستخدم ده مش موجود" });
    }

    req.user = user;
    next();
  } catch (err) {
    // التوكن غلط أو منتهي
    return res.status(401).json({ message: "التوكن غير صالح أو منتهي" });
  }
};

export default auth;
