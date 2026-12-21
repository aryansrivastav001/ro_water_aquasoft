"use server";

import { headers } from "next/headers";

export type EnquiryState = {
  success?: boolean;
  message?: string;
  errors?: {
    name?: string;
    phone?: string;
    email?: string;
    message?: string;
  };
};

export async function submitEnquiry(
  _prevState: EnquiryState,
  formData: FormData,
): Promise<EnquiryState> {
  const name = (formData.get("name") as string | null)?.trim() ?? "";
  const phone = (formData.get("phone") as string | null)?.trim() ?? "";
  const email = (formData.get("email") as string | null)?.trim() ?? "";
  const message = (formData.get("message") as string | null)?.trim() ?? "";

  const errors: NonNullable<EnquiryState["errors"]> = {};

  if (!name) {
    errors.name = "Please enter your full name.";
  }

  if (!phone) {
    errors.phone = "Please enter your phone number.";
  } else if (!/^[0-9+\-\s()]{7,15}$/.test(phone)) {
    errors.phone = "Please enter a valid phone number.";
  }

  if (!email) {
    errors.email = "Please enter your email address.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (!message) {
    errors.message = "Please enter your message.";
  }

  if (Object.keys(errors).length > 0) {
    return {
      success: false,
      message: "Please fix the errors below and try again.",
      errors,
    };
  }

  try {
    const headersList = await headers();
    const host = headersList.get("host") || "localhost:3000";
    const protocol = headersList.get("x-forwarded-proto") || (process.env.VERCEL_URL ? "https" : "http");
    const baseUrl = `${protocol}://${host}`;
    const response = await fetch(`${baseUrl}/api/auth/register`, {
      method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, phone, message }),
      },
    );

    const data = await response.json();

    if (!response.ok) {
      return {
        success: false,
        message: data.error ?? "Something went wrong. Please try again.",
      };
    }

    return {
      success: true,
      message:
        data.message ?? "Thank you! Your enquiry has been submitted. We will contact you soon.",
    };
  } catch {
    return {
      success: false,
      message:
        "Something went wrong while submitting your enquiry. Please try again later.",
    };
  }
}
