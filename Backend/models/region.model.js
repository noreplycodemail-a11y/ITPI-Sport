import mongoose from "mongoose";

const regionSchema = new mongoose.Schema(
  {
    regionId: {
      type: String,
      required: [true, "Region ID is required"],
      unique: true,
      trim: true,
      uppercase: true,
    },
    name: {
      type: String,
      required: [true, "Region name is required"],
      trim: true,
    },
    code: {
      type: String,
      trim: true,
      default: "",
      unique: true,
    },
    representative: {
      type: String,
      trim: true,
      default: "",
    },
    role: {
      type: String,
      trim: true,
      default: "",
    },
    isHost: {
      type: Boolean,
      default: false,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    addedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
  },
  { timestamps: true }
);

const Region = mongoose.model("Region", regionSchema);

export default Region;