import nodemailer from "nodemailer";

interface mailerProps {
  name: string;
  email: string;
  phone: string;
  message: string;
}

export async function sendContactEmail({ name, email, phone, message }: mailerProps) {
  try {
    // Gmail SMTP transporter (aapke .env ke EMAIL_USER / EMAIL_PASS use ho rahe hai)
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS?.replace(/\s/g, "").replace(/"/g, ""),
      },
    });

    const mailOptions = {
      from: `"Aquasoft Contact Form" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_USER,   // email jahan aana hai (abhi aapke khud ki gmail pe)
      replyTo: email,               // user par reply karo to direct user ko jaye
      subject: `New Contact Form Message from ${name}`,
      html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Message:</strong></p>
        <p>${message}</p>
      `,
    };

    await transporter.sendMail(mailOptions);
    return true;
  } catch (error) {
    console.error("Email sending failed:", error);
    return false;
  }
}

// User ko confirmation email (uske apne email pe)
export async function sendUserConfirmationEmail({ name, email, phone, message }: mailerProps) {
  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS?.replace(/\s/g, "").replace(/"/g, ""),
      },
    });

    const mailOptions = {
      from: `"Aquasoft" <${process.env.EMAIL_USER}>`,
      to: email, // yahan form dene wale user ko jayega
      subject: `Thank you for contacting us, ${name}!`,
      html: `
        <h2>Hi ${name},</h2>
        <p>Thank you for reaching out to Aquasoft! We have received your message and our team will get back to you soon.</p>
        <hr />
        <p><strong>Your submitted details:</strong></p>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Message:</strong></p>
        <p>${message}</p>
        <hr />
        <p>Regards,<br/>Team Aquasoft</p>
      `,
    };

    await transporter.sendMail(mailOptions);
    return true;
  } catch (error) {
    console.error("User confirmation email failed:", error);
    return false;
  }
}
