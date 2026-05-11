import { prisma } from "@/lib/prisma";
import nodemailer from "nodemailer";

export async function POST(req: Request) {
  try {
    const { email } = await req.json();

    if (!email) {
      return new Response("Email required", { status: 400 });
    }

    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      return new Response("User not found", { status: 404 });
    }

    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    // ✅ FIXED (use oTP)
    await prisma.oTP.create({
      data: {
        email,
        otp,
        expiresAt: new Date(Date.now() + 5 * 60 * 1000),
      },
    });

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const info = await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: email,
      subject: "Password Reset OTP",
      html: `
        <div style="font-family: Arial; padding: 20px">
          <h2>Password Reset</h2>
          <p>Your OTP is:</p>
          <h1 style="color: #4f46e5;">${otp}</h1>
          <p>This OTP is valid for 5 minutes.</p>
        </div>
      `,
    });

    console.log("📨 Mail sent:", info.response);
    console.log(`✅ OTP sent successfully to ${email}`);

    return new Response("OTP sent successfully");
  } catch (err) {
    console.error("❌ Error sending OTP:", err);
    return new Response("Failed to send OTP", { status: 500 });
  }
}