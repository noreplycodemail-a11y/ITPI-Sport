import mongoose from "mongoose";

const playerSchema = new mongoose.Schema(
  {
    region: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Region",
      default: null,
    },
    teamLeader: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
    game: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Game",
      required: [true, "Game is required"],
    },
    name: {
      type: String,
      required: [true, "Player name is required"],
      trim: true,
    },
    membershipNo: {
      type: String,
      trim: true,
      default: "",
    },
    dob: {
      type: String,
      trim: true,
      default: "",
    },
    aadharNo: {
      type: String,
      trim: true,
      default: "",
    },
    mailingAddress: {
      type: String,
      trim: true,
      default: "",
    },
    mobile: {
      type: String,
      trim: true,
      default: "",
    },
    email: {
      type: String,
      trim: true,
      lowercase: true,
      default: "",
    },
    photo: {
      type: String,
      default: "",
    },
    playerSignature: {
      type: String,
      default: "",
    },
    chairmanEndorsement: {
      type: String,
      trim: true,
      default: "",
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    teamLeader: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
    addedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "Added by is required"],
    },
  },
  { timestamps: true }
);

export default mongoose.model("Player", playerSchema);
