
import mongoose from "mongoose";
import FakeReport from "../../models/fakeReport.model.js";

export const get_single_report = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        status: 400,
        message: "Invalid report id",
        data: null,
      });
    }

    const report = await FakeReport.findById(id)
      .populate("reporter", "name email phone faculty avatar")
      .populate("reportedUser", "name email phone faculty avatar")
      .populate("item", "name location place status image")
      .lean();

    if (!report) {
      return res.status(404).json({
        status: 404,
        message: "Report not found",
        data: null,
      });
    }

    return res.status(200).json({
      status: 200,
      message: "Report fetched successfully",
      data: {
        ...report,
        id: report._id,
      },
    });
  } catch (error) {
    console.error("get_single_report error:", error);

    return res.status(500).json({
      status: 500,
      message: "Something went wrong",
      data: null,
    });
  }
};
