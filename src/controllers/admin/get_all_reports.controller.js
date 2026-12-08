
import FakeReport from "../../models/fakeReport.model.js";
import "../../models/user.model.js";
import "../../models/fakeItem.model.js";

export const get_all_reports = async (req, res) => {
  try {
    const reports = await FakeReport.find()
      .sort({ createdAt: -1 })
      .populate("reporter", "name email phone faculty avatar")
      .populate("reportedUser", "name email phone faculty avatar")
      .populate("item", "name location place status image")
      .lean();

    return res.status(200).json({
      status: 200,
      message: "Reports fetched successfully",
      data: {
        count: reports.length,
        stats: {
          pendingReports: reports.filter(
            (r) => r.status === "pending",
          ).length,
          reviewedReports: reports.filter(
            (r) => r.status === "reviewed",
          ).length,
          rejectedReports: reports.filter(
            (r) => r.status === "rejected",
          ).length,
        },
        reports: reports.map((r) => ({
          ...r,
          id: r._id,
        })),
      },
    });
  } catch (error) {
    console.error("get_all_reports error:", error);

    return res.status(500).json({
      status: 500,
      message: "Something went wrong",
      data: null,
    });
  }
};
