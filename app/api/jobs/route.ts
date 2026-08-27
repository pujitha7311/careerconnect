import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Opportunity from "@/models/Opportunity";

// 1. Force Next.js to always fetch fresh data from MongoDB (Disables route caching)
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    await connectDB();

    // 2. Case-insensitive regex match so 'job', 'JOB', or 'Job' all match
    const jobs = await Opportunity.find({
      type: { $regex: /^job$/i }, 
    })
      .sort({ createdAt: -1 })
      .lean();

    console.log(`Fetched ${jobs.length} jobs from DB`); // Check terminal logs

    return NextResponse.json({
      success: true,
      jobs,
    });
  } catch (error) {
    console.error("GET JOBS ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message:
          error instanceof Error
            ? error.message
            : "Failed to fetch jobs",
      },
      { status: 500 }
    );
  }
}