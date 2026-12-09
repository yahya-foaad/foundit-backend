import mongoose from "mongoose";
import User from "../../models/user.model.js";

const ALLOWED_ROLES = ["user", "admin"];

export const change_role = async (req, res) => {
  try {
    const { id } = req.params;
    const { role } = req.body;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        status: 400,
        message: "Invalid user ID",
        data: null,
      });
    }

    if (!role || !ALLOWED_ROLES.includes(role)) {
      return res.status(400).json({
        status: 400,
        message: "Invalid role. Allowed roles: user, admin",
        data: null,
      });
    }

    const user = await User.findByIdAndUpdate(
      id,
      { role },
      { new: true, runValidators: true },
    );

    if (!user) {
      return res.status(404).json({
        status: 404,
        message: "User not found",
        data: null,
      });
    }

    res.json({
      status: 200,
      message: "Role updated successfully",
      data: { id: user._id, role: user.role },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      status: 500,
      message: "Something went wrong",
      data: null,
    });
  }
};
