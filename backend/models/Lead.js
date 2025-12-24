import mongoose from "mongoose";

const leadSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: String,
    phone: String,
    company: String,

    status: {
      type: String,
      enum: ["New", "Follow Up", "Prospect", "Closed"],
      default: "New",
    },

    // 🔴 THIS FIELD MUST EXIST
    result: {
      type: String,
      enum: ["Won", "Lost", null],
      default: null,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Lead", leadSchema, "crm_data");
