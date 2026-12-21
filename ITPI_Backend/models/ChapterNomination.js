import mongoose from "mongoose";

const chapterNominationSchema = new mongoose.Schema(
  {
    chapter: {
      type: String,
      required: [true, "Regional chapter is required"],
      trim: true,
    },
    chapterCode: {
      type: String,
      trim: true,
      default: "",
    },
    managerName: {
      type: String,
      required: [true, "Secretary / Manager name is required"],
      trim: true,
      minlength: [3, "Name must be at least 3 characters"],
    },
    itpiNumber: {
      type: String,
      trim: true,
      default: "",
    },
    email: {
      type: String,
      lowercase: true,
      trim: true,
      default: "",
    },
    mobile: {
      type: String,
      required: [true, "Mobile / WhatsApp number is required"],
      trim: true,
    },
    squadSize: {
      type: String,
      default: "16",
    },
    selectedSports: {
      type: [String],
      validate: {
        validator: (arr) => Array.isArray(arr) && arr.length > 0,
        message: "Please select at least 1 sport discipline",
      },
    },
    accommodation: {
      type: String,
      enum: ["yes", "no"],
      default: "yes",
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("ChapterNomination", chapterNominationSchema);
