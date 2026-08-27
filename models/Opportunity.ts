import mongoose, { Schema, Document, Model } from "mongoose";

export interface IOpportunity extends Document {
  type: "JOB" | "INTERNSHIP";
  title: string;
  company: string;
  location: string;
  description: string;
  skills: string[];
  salary?: string;
  experience?: string;
  deadline: Date;
  createdAt: Date;
  updatedAt: Date;
}

const OpportunitySchema = new Schema<IOpportunity>(
  {
    type: {
      type: String,
      enum: ["JOB", "INTERNSHIP"],
      required: true,
    },

    title: {
      type: String,
      required: true,
      trim: true,
    },

    company: {
      type: String,
      required: true,
      trim: true,
    },

    location: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      required: true,
      trim: true,
    },

    skills: {
      type: [String],
      required: true,
      default: [],
    },

    salary: {
      type: String,
      trim: true,
    },

    experience: {
      type: String,
      trim: true,
    },

    deadline: {
      type: Date,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

const Opportunity: Model<IOpportunity> =
  mongoose.models.Opportunity ||
  mongoose.model<IOpportunity>("Opportunity", OpportunitySchema);

export default Opportunity;