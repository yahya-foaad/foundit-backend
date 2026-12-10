import mongoose from "mongoose";
import User from "../../models/user.model.js";
import cloudinary from "../../config/cloudinary.js";

const send = (res, status, message, data = null) =>
  res.status(status).json({ status, message, data });

const format_user = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  phone: user.phone,
  faculty: user.faculty,
  role: user.role,
    status: user.status,
  image: user.avatar?.imgUrl || "",
  createdAt: user.createdAt,
});

export const get_all_users = async (req, res) => {
  try {
    const users = await User.find().sort({ createdAt: -1 });

    return send(res, 200, "Users fetched successfully", {
      count: users.length,
      users: users.map(format_user),
    });
  } catch (err) {
    console.error(err);
    return send(res, 500, "Something went wrong");
  }
};

export const get_single_user = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return send(res, 400, "Invalid user id");
    }

    const user = await User.findById(id);
    if (!user) return send(res, 404, "User not found");

    return send(res, 200, "User fetched successfully", {
      user: format_user(user),
    });
  } catch (err) {
    console.error(err);
    return send(res, 500, "Something went wrong");
  }
};
export const delete_user = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return send(res, 400, "Invalid user id");
    }

    // TEMPORARY: Postman testing (authentication not implemented yet)
    // No self-deletion check for now.

    // AUTH: Original code (enable when authentication is working)
    // if (String(req.user._id) === id) {
    //   return send(res, 400, "You can't delete your own account");
    // }

    const user = await User.findByIdAndDelete(id);
    if (!user) return send(res, 404, "User not found");

    if (user.avatar?.img_id) {
      cloudinary.uploader.destroy(user.avatar.img_id).catch(console.error);
    }

    return send(res, 200, "User deleted successfully", { id: user._id });
  } catch (err) {
    console.error(err);
    return send(res, 500, "Something went wrong");
  }
};