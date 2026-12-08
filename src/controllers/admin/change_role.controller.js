import User from "../../models/user.model.js";

export const change_role = async (req, res) => {
  try {
    const { role } = req.body;

    const user = await User.findByIdAndUpdate(
      req.params.id,
      { role },
      { new: true },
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
