
import mongoose from "mongoose";
import FakeReport from "../../models/fakeReport.model.js";
import FakeItem from "../../models/fakeItem.model.js";
import User from "../../models/user.model.js";

export const change_report_status = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body ?? {};

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        status: 400,
        message: "Invalid report id",
        data: null,
      });
    }

    if (!["reviewed", "rejected"].includes(status)) {
      return res.status(400).json({
        status: 400,
        message: "Invalid report status",
        data: null,
      });
    }

    const report = await FakeReport.findById(id);

    if (!report) {
      return res.status(404).json({
        status: 404,
        message: "Report not found",
        data: null,
      });
    }

    if (report.status !== "pending") {
      return res.status(409).json({
        status: 409,
        message: "Report was already reviewed",
        data: null,
      });
    }

    const data = { id: report._id, status };

    // Accepting the report: reject the item and deactivate its owner
    if (status === "reviewed") {
      const item = await FakeItem.findByIdAndUpdate(
        report.item,
        { status: "rejected" },
        { new: true },
      );

      const user = await User.findByIdAndUpdate(
        report.reportedUser,
        { status: "inactive" },
        { new: true },
      );

      data.item = item ? { id: item._id, status: item.status } : null;
      data.reportedUser = user
        ? { id: user._id, status: user.status }
        : null;
    }

    // Update report status last
    report.status = status;
    await report.save();

    return res.status(200).json({
      status: 200,
      message: "Report status updated successfully",
      data,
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
