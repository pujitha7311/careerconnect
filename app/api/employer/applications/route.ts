import { NextResponse } from "next/server";
import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/spiderskill";

async function connectDB() {
  if (mongoose.connection.readyState >= 1) return;
  await mongoose.connect(MONGODB_URI);
}

// Sample Applications Schema/Collection fallback
export async function GET(req: Request) {
  try {
    await connectDB();

    // తాత్కాలిక డెమో డేటా (డేటాబేస్ లో అప్లికేషన్స్ మోడల్ కనెక్ట్ అయ్యేంత వరకు)
    const applications = [
      {
        _id: "app1",
        studentName: "Rahul Sharma",
        studentEmail: "rahul@example.com",
        skills: "React, Next.js, Tailwind CSS",
        jobTitle: "Frontend Developer",
        jobType: "JOB",
        appliedDate: "2026-08-25",
        status: "Pending",
      },
      {
        _id: "app2",
        studentName: "Sneha Reddy",
        studentEmail: "sneha@example.com",
        skills: "Node.js, Express, MongoDB",
        jobTitle: "Backend Intern",
        jobType: "INTERNSHIP",
        appliedDate: "2026-08-26",
        status: "Shortlisted",
      },
    ];

    return NextResponse.json({ success: true, applications });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}