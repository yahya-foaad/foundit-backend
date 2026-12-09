import FakeReport from "../../models/fakeReport.model.js";
import "../../models/user.model.js";
import "../../models/fakeItem.model.js";

const ALLOWED_STATUS = ["pending", "reviewed", "rejected"];

export const get_my_reports = async (req, res) => {
  try {
    const filter = { reporter: req.user._id };

    if (req.query.status !== undefined) {
      if (!ALLOWED_STATUS.includes(req.query.status)) {
        return res.status(400).json({
          status: 400,
          message: "Invalid status",
          data: null,
        });
      }
      filter.status = req.query.status;
    }

    const reports = await FakeReport.find(filter)
      .sort({ createdAt: -1 })
      .populate("item", "name location place status image.imgUrl")
      .populate("reportedUser", "name avatar.imgUrl")
      .lean();

    return res.status(200).json({
      status: 200,
      message: "Reports fetched successfully",
      data: {
        count: reports.length,
        reports: reports.map((r) => ({ ...r, id: r._id })),
      },
    });
  } catch (error) {
    console.error("get_my_reports error:", error);

    return res.status(500).json({
      status: 500,
      message: "Something went wrong",
      data: null,
    });
  }
};
