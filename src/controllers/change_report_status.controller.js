
// import Report from "../models/report.model.js";

// export const change_report_status = async (req, res) => {
//   try {
//     const { status } = req.body;

//     if (!["reviewed", "pending", "rejected"].includes(status)) {
//       return res.status(400).json({
//         status: 400,
//         message: "Invalid report status",
//         data: null,
//       });
//     }

//     const report = await Report.findByIdAndUpdate(
//       req.params.id,
//       { status },
//       {
//         new: true,
//         runValidators: true,
//       },
//     );

//     if (!report) {
//       return res.status(404).json({
//         status: 404,
//         message: "Report not found",
//         data: null,
//       });
//     }

//     return res.status(200).json({
//       status: 200,
//       message: "Report status updated successfully",
//       data: {
//         id: report._id,
//         status: report.status,
//       },
//     });
//   } catch (err) {
//     console.error(err);

//     return res.status(500).json({
//       status: 500,
//       message: "Something went wrong",
//       data: null,
//     });
//   }
// };
