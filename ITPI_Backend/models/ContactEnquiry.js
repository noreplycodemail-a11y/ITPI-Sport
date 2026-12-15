import mongoose from "mongoose";

const QUERY_TOPICS = [
  "General Inquiry",
  "Registration Help",
  "Sports Rules & Discipline Regulations",
  "Accommodation & Hotel Bookings",
  "Airport / Station Transit Assistance",
  "Sponsorship & Exhibition Stalls",
];

const contactEnquirySchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: [true, "Full name is required"],
      trim: true,
      minlength: [3, "Full name must be at least 3 characters"],
    },
    email: {
      type: String,
      required: [true, "Email address is required"],
      lowercase: true,
      trim: true,
    },
    phone: {
      type: String,
      trim: true,
      default: "",
    },
    queryTopic: {
      type: String,
      enum: QUERY_TOPICS,
      default: "General Inquiry",
    },
    message: {
      type: String,
      trim: true,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("ContactEnquiry", contactEnquirySchema);
