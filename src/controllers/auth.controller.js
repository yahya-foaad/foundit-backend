import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/user.model.js";
import cloudinary from "../config/cloudinary.js";
import uploadAvatar from "../services/avatar_upload.js";
const createToken = (user) =>
  jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, {
    expiresIn: "30d",
  });

const publicUser = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  phone: user.phone,
  image: user.avatar?.imgUrl || "",
  role: user.role,
});

export const register = async (req, res, next) => {
  let uploadedImgId = "";

  try {
    const { name, email, phone, password } = req.body;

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
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ message: "الإيميل غير صحيح" });
    }
    if (phone && !/^01[0125]\d{8}$/.test(phone)) {
      return res.status(400).json({ message: "رقم الهاتف غير صحيح" });
    }
    if (!req.file) {
      return res.status(400).json({ message: "الصورة مطلوبة" });
    }

    const exists = await User.findOne({ email: email.toLowerCase() });
    if (exists) {
      return res.status(409).json({ message: "الإيميل ده مستخدم قبل كده" });
    }

    // الرفع بعد كل الفحوصات عشان منرفعش صورة على الفاضي
    const { url, img_id } = await uploadAvatar(req.file.buffer);
    uploadedImgId = img_id;

    const user = await User.create({
      name,
      email: email.toLowerCase(),
      phone,
      password, // الموديل بيشفّره لوحده
      role: "user",
      avatar: { imgUrl: url, img_id },
    });

    res.status(201).json({ token: createToken(user), user: publicUser(user) });
  } catch (err) {
    // لو الإنشاء فشل بعد الرفع، امسح الصورة
    if (uploadedImgId) {
      await cloudinary.uploader.destroy(uploadedImgId).catch(() => {});
    }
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
