import { NextResponse } from "next/server";
import mongoose from "mongoose";
import Application from "../../../models/Applications";

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/spiderskill";

async function connectDB() {
  if (mongoose.connection.readyState >= 1) return;
  try {
    await mongoose.connect(MONGODB_URI);
  } catch (err) {
    console.error("MongoDB Connection Failed:", err);
  }
}

// 1. POST: Apply to Job
export async function POST(req: Request) {
  try {
    await connectDB();
    const body = await req.json();
    const { jobId, studentId, studentName, studentEmail, skills, jobTitle, company, jobType } = body;

    if (!jobId || !studentEmail || !jobTitle) {
      return NextResponse.json(
        { success: false, message: "Missing required application details" },
        { status: 400 }
      );
    }

    const cleanEmail = String(studentEmail).toLowerCase().trim();

    // Prevent duplicate applications
    const alreadyApplied = await Application.findOne({
      jobId: String(jobId),
      studentEmail: cleanEmail,
    });

    if (alreadyApplied) {
      return NextResponse.json(
        { success: false, message: "You have already applied for this position!" },
        { status: 400 }
      );
    }

    const newApplication = await Application.create({
      jobId: String(jobId),
      studentId: studentId || "temp_student",
      studentName: studentName || "Student",
      studentEmail: cleanEmail,
      skills: skills || "Not specified",
      jobTitle: jobTitle || "Role",
      company: company || "Company",
      jobType: jobType || "JOB",
      status: "Pending",
    });

    return NextResponse.json(
      {
        success: true,
        message: "Application submitted successfully!",
        application: newApplication,
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error("Apply API Error:", error);
    return NextResponse.json(
      { success: false, message: error.message || "Internal Server Error" },
      { status: 500 }
    );
  }
}

// 2. GET: Get Applications
export async function GET(req: Request) {
  try {
    await connectDB();
    const { searchParams } = new URL(req.url);
    const email = searchParams.get("email");

    const filter = email ? { studentEmail: email.toLowerCase().trim() } : {};
    const applications = await Application.find(filter).sort({ createdAt: -1 });

    return NextResponse.json({ success: true, applications });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message || "Failed to fetch applications" },
      { status: 500 }
    );
  }
}

// 3. PATCH: Update Status
export async function PATCH(req: Request) {
  try {
    await connectDB();
    const body = await req.json();
    const { id, status } = body;

    const updated = await Application.findByIdAndUpdate(id, { status }, { new: true });
    return NextResponse.json({ success: true, application: updated });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message || "Failed to update status" },
      { status: 500 }
    );
  }
}