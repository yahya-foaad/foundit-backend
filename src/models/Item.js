import mongoose from "mongoose";

const itemSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    image: { type: String, default: "" },
    images: { type: [String], default: [] },
    location: { type: String, required: true, trim: true },
    place: { type: String, default: "", trim: true },
    date: { type: Date, default: Date.now },
    status: {
      type: String,
      enum: ["review", "approved", "rejected"],
      default: "review",
    },
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
      transform: (doc, ret) => {
        delete ret._id;
        delete ret.__v;
        return ret;
      },
    },
  },
);

export default mongoose.models.Item || mongoose.model("Item", itemSchema);
