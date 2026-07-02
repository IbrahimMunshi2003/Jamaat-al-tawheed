import mongoose from "mongoose";

const videoSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      default: "",
    },

    videoId: {
      type: String,
      required: true,
      unique: true,
    },

    speaker: {
      type: String,
      default: "",
    },

    category: {
      type: String,
      default: "Lecture",
    },

    featured: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("Video", videoSchema);