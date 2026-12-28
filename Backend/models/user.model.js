import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: [6, "Password must be at least 6 characters"],
      select: false,
    },
    role: {
      type: String,
      enum: ["Admin", "Teamleader"],
      default: "",
      required: true,
    },
    game: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Game",
      default: null,
    },
    region: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Region",
      default: null,
    },
    isVerified: {
      type: Boolean,
      default: false,
    },
    registrationMailStatus: {
      type: String,
      enum: ["pending", "sent", "failed"],
      default: "pending",
    },
    registrationMailSentAt: {
      type: Date,
      default: null,
    },
    registrationMailError: {
      type: String,
      default: "",
    },
  },
  { timestamps: true }
);


const User = mongoose.model("User", userSchema);

export default User;
