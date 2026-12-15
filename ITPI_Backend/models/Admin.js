const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const BCRYPT_HASH_REGEX = /^\$2[aby]\$\d{2}\$/;

const adminSchema = new mongoose.Schema(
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
      enum: ["Super Admin", "Secretariat Admin", "Moderator"],
      default: "Secretariat Admin",
    },
  },
  {
    timestamps: true,
  }
);

adminSchema.pre("save", async function () {
  if (!this.isModified("password") || !this.password) return;
  if (BCRYPT_HASH_REGEX.test(this.password)) return;

  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

adminSchema.methods.comparePassword = async function (candidatePassword) {
  if (!this.password || !candidatePassword) return false;

  if (BCRYPT_HASH_REGEX.test(this.password)) {
    return bcrypt.compare(candidatePassword, this.password);
  }

  // Fallback for legacy plaintext records before automatic upgrade
  return this.password === candidatePassword;
};

adminSchema.methods.hasHashedPassword = function () {
  return Boolean(this.password && BCRYPT_HASH_REGEX.test(this.password));
};

module.exports = mongoose.model("Admin", adminSchema);
