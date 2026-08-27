import mongoose, { Schema, models } from "mongoose";

const ApplicationSchema = new Schema(
  {
    jobId: {
      type: String,
      required: true,
    },
    studentId: {
      type: String,
      required: true,
    },
    studentName: {
      type: String,
      required: true,
      trim: true,
    },
    studentEmail: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
    },
    skills: {
      type: String,
      default: "",
    },
    jobTitle: {
      type: String,
      required: true,
    },
    company: {
      type: String,
      required: true,
    },
    jobType: {
      type: String,
      enum: ["JOB", "INTERNSHIP"],
      default: "JOB",
    },
    status: {
      type: String,
      enum: ["Pending", "Reviewed", "Shortlisted", "Rejected"],
      default: "Pending",
    },
  },
  { timestamps: true }
);

const Application = models.Application || mongoose.model("Application", ApplicationSchema);

export default Application;