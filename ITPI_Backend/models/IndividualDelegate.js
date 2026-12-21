import mongoose from "mongoose";

const individualDelegateSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: [true, "Full name is required"],
      trim: true,
      minlength: [3, "Full name must be at least 3 characters"],
    },
    itpiNumber: {
      type: String,
      required: [true, "ITPI membership number is required"],
      trim: true,
    },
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
    email: {
      type: String,
      required: [true, "Email address is required"],
      lowercase: true,
      trim: true,
    },
    mobile: {
      type: String,
      required: [true, "Mobile / WhatsApp number is required"],
      trim: true,
    },
    participationRole: {
      type: String,
      enum: ["playing", "delegate"],
      default: "playing",
    },
    tshirtSize: {
      type: String,
      enum: ["S", "M", "L", "XL", "XXL"],
      default: "L",
    },
    selectedSports: {
      type: [String],
      default: [],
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

export default mongoose.model("IndividualDelegate", individualDelegateSchema);
