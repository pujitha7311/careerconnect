export const dynamic = "force-dynamic";

import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Opportunity from "@/models/Opportunity";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    console.log("POST OPPORTUNITY BODY:", body);

    const {
      type,
      title,
      company,
      location,
      description,
      skills,
      salary,
      experience,
      deadline,
    } = body;

    // Validate required fields
    if (
      !type ||
      !title ||
      !company ||
      !location ||
      !description ||
      !skills ||
      !deadline
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Please fill all required fields.",
        },
        { status: 400 }
      );
    }

    // Validate opportunity type
    if (type !== "JOB" && type !== "INTERNSHIP") {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid opportunity type.",
        },
        { status: 400 }
      );
    }

    // Connect MongoDB
    await connectDB();

    console.log("MongoDB connected");

    // Convert skills string into array
    const skillsArray = Array.isArray(skills)
      ? skills
      : skills
          .split(",")
          .map((skill: string) => skill.trim())
          .filter(Boolean);

    // Create opportunity
    const opportunity = await Opportunity.create({
      type,
      title,
      company,
      location,
      description,
      skills: skillsArray,
      salary: salary || "",
      experience: experience || "",
      deadline: new Date(deadline),
    });

    console.log(
      "OPPORTUNITY CREATED:",
      opportunity._id.toString()
    );

    return NextResponse.json(
      {
        success: true,
        message: "Opportunity posted successfully.",
        opportunity,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("CREATE OPPORTUNITY ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message:
          error instanceof Error
            ? error.message
            : "Failed to create opportunity.",
      },
      { status: 500 }
    );
  }
}

/* =====================================
   GET JOBS / INTERNSHIPS
===================================== */

export async function GET(request: Request) {
  try {
    // Connect MongoDB
    await connectDB();

    // Read query parameter
    const { searchParams } = new URL(request.url);

    const type = searchParams.get("type");

    // Create filter
    const filter: Record<string, string> = {};

    if (type === "JOB" || type === "INTERNSHIP") {
      filter.type = type;
    }

    // Get opportunities
    const opportunities = await Opportunity.find(filter)
      .sort({ createdAt: -1 })
      .lean();

    console.log(
      "OPPORTUNITIES FOUND:",
      opportunities.length
    );

    return NextResponse.json({
      success: true,
      opportunities,
    });
  } catch (error) {
    console.error("GET OPPORTUNITIES ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch opportunities.",
      },
      { status: 500 }
    );
  }
}