import mongoose from "mongoose";

const fakeItemSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    image: [
      {
        imgUrl: {
          type: String,
          default: "",
        },
        img_id: {
          type: String,
          default: "",
        },
      },
    ],

    location: {
      type: String,
      required: true,
      trim: true,
    },

    place: {
      type: String,
      default: "",
      trim: true,
    },

    date: {
      type: Date,
      default: Date.now,
    },

    status: {
      type: String,
      enum: ["review", "approved", "rejected"],
      default: "review",
    },

    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true },
);

export default mongoose.models.FakeItem ||
  mongoose.model("FakeItem", fakeItemSchema);
