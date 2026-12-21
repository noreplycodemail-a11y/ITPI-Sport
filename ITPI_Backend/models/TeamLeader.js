import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const TOURNAMENTS_10 = [
  "Cricket (Men)",
  "Cricket (Women)",
  "Badminton",
  "Table Tennis",
  "Chess",
  "Carrom",
  "Golf",
  "Tug of War",
  "Sudoku & Logic",
  "5K Heritage Marathon",
];

const teamLeaderSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Full name is required"],
      trim: true,
      minlength: [3, "Full name must be at least 3 characters"],
    },
    email: {
      type: String,
      required: [true, "Email address is required"],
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
    tournament: {
      type: String,
      required: [true, "Tournament game is required"],
      enum: TOURNAMENTS_10,
    },
    region: {
      type: String,
      required: [true, "Region / Chapter is required"],
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

teamLeaderSchema.pre("save", async function () {
  if (!this.isModified("password") || !this.password) return;
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

export default mongoose.model("TeamLeader", teamLeaderSchema);
