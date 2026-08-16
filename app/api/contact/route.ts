import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const {
      name,
      email,
      brand,
      collaboration,
      message,
    } = body;

    if (!name || !email || !brand || !collaboration || !message) {
      return NextResponse.json(
        {
          success: false,
          message: "Please fill in all required fields.",
        },
        { status: 400 }
      );
    }

    const { data, error } = await resend.emails.send({
      from: "The Sabir Life <onboarding@resend.dev>",
      to: [process.env.CONTACT_EMAIL!],

      subject: `New Collaboration Request — ${brand}`,

      replyTo: email,

      html: `
        <div style="
          font-family: Arial, sans-serif;
          max-width: 650px;
          margin: 0 auto;
          padding: 30px;
          background: #f4f1e8;
          color: #111111;
        ">

          <h1 style="
            font-family: Georgia, serif;
            font-size: 32px;
            margin-bottom: 10px;
          ">
            The Sabir Life
          </h1>

          <p style="
            color: #a27c08;
            font-size: 13px;
            letter-spacing: 3px;
            text-transform: uppercase;
          ">
            New Collaboration Request
          </p>

          <hr style="
            border: none;
            border-top: 1px solid #c9a227;
            margin: 25px 0;
          " />

          <h2>Contact Details</h2>

          <p>
            <strong>Name:</strong><br />
            ${name}
          </p>

          <p>
            <strong>Email:</strong><br />
            ${email}
          </p>

          <p>
            <strong>Brand / Company:</strong><br />
            ${brand}
          </p>

          <p>
            <strong>Collaboration Type:</strong><br />
            ${collaboration}
          </p>

          <h2 style="margin-top: 30px;">
            Message
          </h2>

          <div style="
            background: #ffffff;
            padding: 20px;
            border-left: 3px solid #c9a227;
            line-height: 1.7;
          ">
            ${message}
          </div>

          <p style="
            margin-top: 35px;
            font-size: 12px;
            color: #666666;
          ">
            This inquiry was submitted through The Sabir Life website.
          </p>

        </div>
      `,
    });

    if (error) {
      console.error("Resend Error:", error);

      return NextResponse.json(
        {
          success: false,
          message: "Email could not be sent.",
        },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Thank you for reaching out. I'll get back to you soon.",
      id: data?.id,
    });
  } catch (error) {
    console.error("Contact API Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Something went wrong. Please try again.",
      },
      { status: 500 }
    );
  }
}