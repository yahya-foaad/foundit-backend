// login , register
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";

const createToken = (user) =>
  jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });

const publicUser = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  phone: user.phone,
  image: user.image,
  role: user.role,
});

export const register = async (req, res, next) => {
  try {
    const { name, email, phone, password, image } = req.body;

    if (!name || !email || !password) {
      return res
        .status(400)
        .json({ message: "الاسم والإيميل والباسورد مطلوبين" });
    }
    if (password.length < 8) {
      return res
        .status(400)
        .json({ message: "الباسورد لازم 8 أحرف على الأقل" });
    }
    const exists = await User.findOne({ email: email.toLowerCase() });
    if (exists) {
      return res.status(409).json({ message: "الإيميل ده مستخدم قبل كده" });
    }

    const hashed = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email: email.toLowerCase(),
      phone,
      image,
      password: hashed,
      role: "user",
    });

    res.status(201).json({ token: createToken(user), user: publicUser(user) });
  } catch (err) {
    next(err);
  }
};
export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "الإيميل والباسورد مطلوبين" });
    }

    const user = await User.findOne({ email: email.toLowerCase() }).select(
      "+password",
    );
    const ok = user && (await bcrypt.compare(password, user.password));

    if (!ok) {
      return res.status(401).json({ message: "الإيميل أو الباسورد غلط" });
    }

    res.json({ token: createToken(user), user: publicUser(user) });
  } catch (err) {
    next(err);
  }
};
