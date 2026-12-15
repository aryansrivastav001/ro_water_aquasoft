import connectDB from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";
import { userModel } from "@/lib/model/user.Model";
import { sendContactEmail, sendUserConfirmationEmail } from "@/lib/mailer";

export async function POST(req: NextRequest) {
  try {
    await connectDB();

    const { name, email, phone, message } = await req.json();

    // ✅ Validation - poora form check karo
    if (!name || !email || !phone || !message) {
      return NextResponse.json(
        { error: "All fields (name, email, phone, message) are required" },
        { status: 400 }
      );
    }

    // Email format check
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address" },
        { status: 400 }
      );
    }

    // Phone format check (10 digits)
    const phoneRegex = /^[0-9]{10}$/;
    if (!phoneRegex.test(phone)) {
      return NextResponse.json(
        { error: "Please enter a valid 10-digit phone number" },
        { status: 400 }
      );
    }

    // Form data DB me save karo
    const newForm = await userModel.create({ name, email, phone, message });

    // DB save hone ke baad emails bhejo (aapko + user ko, parallel me)
    const [emailSent, userEmailed] = await Promise.all([
      sendContactEmail({ name, email, phone, message }),
      sendUserConfirmationEmail({ name, email, phone, message }),
    ]);

    if (!emailSent || !userEmailed) {
      // Data DB me save ho gya hai, lekin email fail hua
      return NextResponse.json(
        { success: true, message: "Message sent successfully, but one or both emails could not be delivered", data: newForm },
        { status: 201 }
      );
    }

    return NextResponse.json(
      { success: true, message: "Message sent successfully", data: newForm },
      { status: 201 }
    );
  } catch (error) {
    console.error("Register API Error:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
