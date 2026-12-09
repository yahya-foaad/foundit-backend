import User from "../../models/user.model.js";
import cloudinary from "../../config/cloudinary.js";
import uploadAvatar from "../../services/avatar_upload.js";

const send = (res, status, message, data = null) =>
  res.status(status).json({ status, message, data });


export const get_profile = async (req, res) => {
  // req.user = await User.findById(req.headers["x-user-id"]);

  const user = req.user;

  return send(res, 200, "Profile fetched successfully", {
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      faculty: user.faculty,
      role: user.role,
      image: user.avatar.imgUrl,
      // image: user.avatar?.imgUrl || "",
    },
  });
};

export const update_user = async (req, res) => {
  // req.user = await User.findById(req.headers["x-user-id"]);

  try {
    const user = await User.findById(req.user._id).select("+password");
    if (!user) return send(res, 404, "User not found");

    const { name, email, phone, faculty, password } = req.body;

    if (name !== undefined) {
      if (!name.trim()) return send(res, 400, "Name can't be empty");
      user.name = name.trim();
    }

    if (email !== undefined) {
      const cleanEmail = email.trim().toLowerCase();
      if (!/^\S+@\S+\.\S+$/.test(cleanEmail))
        return send(res, 400, "Invalid email");
      if (cleanEmail !== user.email) user.email = cleanEmail;
    }

    if (phone !== undefined) {
      const cleanPhone = phone.trim().replace(/^(\+20|0020)/, "0");
      if (!/^01[0125]\d{8}$/.test(cleanPhone))
        return send(res, 400, "Invalid phone number");
      user.phone = cleanPhone;
    }

    if (faculty !== undefined) user.faculty = faculty.trim();

    if (password) {
      if (password.length < 8)
        return send(res, 400, "Password must be at least 8 characters");
      user.password = password;

     
    }
 if (req.file) {
        await cloudinary.uploader.destroy(user.avatar.img_id);
        const img = await uploadAvatar(req.file.buffer);

        user.avatar.imgUrl = img.url;
        user.avatar.img_id = img.img_id;
      }

  //  if (req.file) {
  //     if (user.avatar?.img_id) {
  //       await cloudinary.uploader.destroy(user.avatar.img_id);
  //     }

  //     const img = await uploadAvatar(req.file.buffer);

  //     user.avatar.imgUrl = img.url;
  //     user.avatar.img_id = img.img_id;
  //   }



    await user.save();

    return send(res, 200, "Profile updated successfully", {
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        faculty: user.faculty,
        role: user.role,
        // image: user.avatar?.imgUrl || "",
        image: user.avatar.imgUrl,
      },
    });
  } catch (err) {
    if (err.code === 11000) return send(res, 409, "Email already in use");
    if (err.name === "ValidationError") return send(res, 400, err.message);

    console.error(err);
    return send(res, 500, "Something went wrong");
  }
};
export default update_user;
