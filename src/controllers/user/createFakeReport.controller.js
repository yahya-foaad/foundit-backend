
import mongoose from "mongoose";
import FakeReport from "../../models/fakeReport.model.js";
import FakeItem from "../../models/fakeItem.model.js";

export const create_fake_report = async (req, res) => {
  try {
    const { description } = req.body;
    const { id } = req.params;

    // TEMPORARY: Postman testing
    const { reporter } = req.query;

    // AUTH: For future use
    // const reporter = req.user?.id || req.user?._id;

    // if (!reporter) {
    //   return res.status(401).json({
    //     status: 401,
    //     message: "Authentication required",
    //     data: null,
    //   });
    // }

    if (typeof description !== "string" || !description.trim()) {
      return res.status(400).json({
        status: 400,
        message: "Description is required",
        data: null,
      });
    }

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        status: 400,
        message: "Invalid item ID",
        data: null,
      });
    }

    // TEMPORARY: Validate reporter from query
    if (!mongoose.isValidObjectId(reporter)) {
      return res.status(400).json({
        status: 400,
        message: "Invalid reporter ID",
        data: null,
      });
    }

    const item = await FakeItem.findById(id);

    if (!item) {
      return res.status(404).json({
        status: 404,
        message: "Item not found",
        data: null,
      });
    }

    // Prevent reporting your own item
    if (item.user.toString() === reporter.toString()) {
      return res.status(400).json({
        status: 400,
        message: "You cannot report your own item",
        data: null,
      });
    }

    // Prevent duplicate reports by the same user
    const existingReport = await FakeReport.findOne({
      reporter,
      item: id,
    });

    if (existingReport) {
      return res.status(409).json({
        status: 409,
        message: "You have already reported this item",
        data: null,
      });
    }

    const report = await FakeReport.create({
      description: description.trim(),
      reporter,
      reportedUser: item.user,
      item: item._id,
    });

    const populatedReport = await FakeReport.findById(report._id)
      .populate("reporter", "name email phone faculty avatar")
      .populate("reportedUser", "name email phone faculty avatar")
      .populate("item", "name location place status image");

    return res.status(201).json({
      status: 201,
      message: "Report created successfully",
      data: populatedReport,
    });
  } catch (error) {
    console.error("create_fake_report error:", error);

    return res.status(500).json({
      status: 500,
      message: "Something went wrong",
      data: null,
    });
  }
};
