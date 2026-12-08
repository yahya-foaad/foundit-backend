
import User from "../models/user.model.js";

export const change_status = async (req, res) => {
  try {
    const { status } = req.body;

    const user = await User.findByIdAndUpdate(
      req.params.id,
      { status },
      {
        new: true,
        runValidators: true,
      },
    );

    if (!user) {
      return res.status(404).json({
        status: 404,
        message: "User not found",
        data: null,
      });
    }

    if (!["active", "inactive"].includes(status)) {
      return res.status(400).json({
        status: 400,
        message: "Invalid status",
        data: null,
      });
    }

    return res.status(200).json({
      status: 200,
      message: "User status updated successfully",
      data: {
        id: user._id,
        status: user.status,
      },
    });
  } catch (err) {
    console.error(err);

    return res.status(500).json({
      status: 500,
      message: "Something went wrong",
      data: null,
    });
  }
};
