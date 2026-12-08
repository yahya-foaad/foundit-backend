import mongoose from "mongoose";
// import Report from "../models/report.model.js";
// import Item from "../models/item.model.js"; // use your real item model file name
import User from "../models/user.model.js";

export const change_report_status = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body ?? {};

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ status: 400, message: "Invalid report id", data: null });
    }
    if (!["reviewed", "rejected"].includes(status)) {
      return res.status(400).json({ status: 400, message: "Invalid report status", data: null });
    }

    const report = await Report.findById(id);
    if (!report) {
      return res.status(404).json({ status: 404, message: "Report not found", data: null });
    }
    if (report.status !== "pending") {
      return res.status(409).json({ status: 409, message: "Report was already reviewed", data: null });
    }

    const data = { id: report._id, status };

    if (status === "reviewed") {
      const item = await Item.findByIdAndUpdate(report.item, { status: "rejected" }, { new: true });
      await User.findByIdAndUpdate(report.founder, { status: "inactive" });

      data.item = item ? { id: item._id, status: item.status } : null;
      data.founder = { id: report.founder, status: "inactive" };
    }

    report.status = status;
    await report.save();

    return res.status(200).json({
      status: 200,
      message: "Report status updated successfully",
      data,
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ status: 500, message: "Something went wrong", data: null });
  }
};