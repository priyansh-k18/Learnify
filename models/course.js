import mongoose from "mongoose";

const courseSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
      trim: true,
    },
    price: {
      type: Number,
      default: 0,
      min: 0,
    },
    creator: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    thumbnail: {
      type: String,
      default: "",
    },
    lessons: [
      {
        title: {
          type: String,
          required: true,
          trim: true,
        },
        videoUrl: {
          type: String,
          required: true,
        },
      },
    ],
  },
  { timestamps: true }
);

export const Course = mongoose.model("Course", courseSchema);

