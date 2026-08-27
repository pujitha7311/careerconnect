import { NextResponse } from "next/server";
import mongoose from "mongoose";
import User from "@/models/User";

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/spiderskill";

async function connectDB() {
  if (mongoose.connection.readyState >= 1) return;
  await mongoose.connect(MONGODB_URI);
}

export async function POST(req: Request) {
  try {
    await connectDB();
    const body = await req.json();
    const { name, email, password, role, companyName, companyType, college, skills } = body;

    if (!email || !password) {
      return NextResponse.json({ success: false, message: "Email and password are required" }, { status: 400 });
    }

    const cleanEmail = email.toLowerCase().trim();
    const formattedRole = role ? role.toUpperCase().trim() : "STUDENT";

    // ఆల్రెడీ ఉంటే అప్‌డేట్ చేసి లాగిన్ చేయడం
    let user = await User.findOne({ email: cleanEmail });

    if (user) {
      user.name = name || user.name;
      user.role = formattedRole;
      if (companyName) user.companyName = companyName;
      if (companyType) user.companyType = companyType;
      if (college) user.college = college;
      if (skills) user.skills = skills;
      await user.save();
    } else {
      user = await User.create({
        name: name || cleanEmail.split("@")[0],
        email: cleanEmail,
        password,
        role: formattedRole,
        companyName: companyName || name || "",
        companyType: companyType || "Startup",
        college: college || "",
        skills: skills || "",
      });
    }

    return NextResponse.json({
      success: true,
      message: "Account processed successfully!",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        companyName: user.companyName || user.name || "Company",
        companyType: user.companyType || "Startup",
        college: user.college || "",
        skills: user.skills || "",
      },
    }, { status: 201 });
  } catch (error: any) {
    console.error("Auth Error:", error);
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}