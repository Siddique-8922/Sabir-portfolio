import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  try {
    // Check API key
    if (!process.env.RESEND_API_KEY) {
      console.error("RESEND_API_KEY is missing");

      return NextResponse.json(
        {
          success: false,
          message: "Email service is not configured.",
        },
        { status: 500 }
      );
    }

    const body = await request.json();

    const {
      name,
      email,
      brand,
      collaboration,
      message,
    } = body;

    // Validate form
    if (!name || !email || !brand || !collaboration || !message) {
      return NextResponse.json(
        {
          success: false,
          message: "Please fill in all required fields.",
        },
        { status: 400 }
      );
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      return NextResponse.json(
        {
          success: false,
          message: "Please enter a valid email address.",
        },
        { status: 400 }
      );
    }

    /*
      IMPORTANT:

      Resend testing mode allows sending only to
      the email associated with your Resend account.

      Your Resend account:
      thesabirlifecollab@gmail.com
    */

    const { data, error } = await resend.emails.send({
      from: "The Sabir Life <onboarding@resend.dev>",

      // MUST be your Resend account email
      to: ["thesabirlifecollab@gmail.com"],

      // Visitor's email goes here
      // Clicking Reply will reply to the visitor
      replyTo: email,

      subject: `New Collaboration Request — ${brand}`,

      html: `
        <!DOCTYPE html>
        <html>
          <body
            style="
              margin: 0;
              padding: 0;
              background: #f4f1e8;
              font-family: Arial, Helvetica, sans-serif;
              color: #111111;
            "
          >

            <div
              style="
                max-width: 650px;
                margin: 40px auto;
                padding: 35px;
                background: #ffffff;
                border: 1px solid #d6c38a;
              "
            >

              <h1
                style="
                  margin: 0 0 10px 0;
                  font-family: Georgia, serif;
                  font-size: 34px;
                  font-weight: normal;
                "
              >
                The Sabir Life
              </h1>

              <p
                style="
                  margin: 0 0 25px 0;
                  color: #a27c08;
                  font-size: 12px;
                  font-weight: bold;
                  letter-spacing: 4px;
                  text-transform: uppercase;
                "
              >
                New Collaboration Request
              </p>

              <hr
                style="
                  border: none;
                  border-top: 1px solid #c9a227;
                  margin: 25px 0;
                "
              />

              <h2
                style="
                  font-family: Georgia, serif;
                  font-size: 24px;
                  font-weight: normal;
                "
              >
                Contact Details
              </h2>

              <p>
                <strong>Name</strong><br />
                ${name}
              </p>

              <p>
                <strong>Email</strong><br />
                ${email}
              </p>

              <p>
                <strong>Brand / Company</strong><br />
                ${brand}
              </p>

              <p>
                <strong>Collaboration Type</strong><br />
                ${collaboration}
              </p>

              <h2
                style="
                  margin-top: 30px;
                  font-family: Georgia, serif;
                  font-size: 24px;
                  font-weight: normal;
                "
              >
                Message
              </h2>

              <div
                style="
                  padding: 20px;
                  background: #f4f1e8;
                  border-left: 4px solid #c9a227;
                  line-height: 1.7;
                  white-space: pre-wrap;
                "
              >
                ${message}
              </div>

              <hr
                style="
                  border: none;
                  border-top: 1px solid #dddddd;
                  margin: 30px 0;
                "
              />

              <p
                style="
                  margin: 0;
                  font-size: 12px;
                  color: #777777;
                "
              >
                This collaboration request was submitted through
                The Sabir Life website.
              </p>

            </div>

          </body>
        </html>
      `,
    });

    // Resend returned an error
    if (error) {
      console.error("RESEND ERROR:", error);

      return NextResponse.json(
        {
          success: false,
          message: "Email could not be sent. Please try again later.",
        },
        { status: 500 }
      );
    }

    // Success
    console.log("Email sent successfully:", data?.id);

    return NextResponse.json(
      {
        success: true,
        message:
          "Thank you for reaching out. I'll get back to you soon.",
        id: data?.id,
      },
      { status: 200 }
    );

  } catch (error) {
    console.error("CONTACT API ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Something went wrong. Please try again.",
      },
      { status: 500 }
    );
  }
}