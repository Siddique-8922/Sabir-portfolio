import { NextResponse } from "next/server";
import { Resend } from "resend";

const apiKey = process.env.RESEND_API_KEY;
const contactEmail = process.env.CONTACT_EMAIL;

const resend = apiKey ? new Resend(apiKey) : null;

// Escape user input before inserting it into HTML
function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

export async function POST(request: Request) {
  try {
    // --------------------------------------------------
    // 1. Check environment variables
    // --------------------------------------------------

    if (!apiKey) {
      console.error("RESEND_API_KEY is missing.");

      return NextResponse.json(
        {
          success: false,
          message: "Email service is not configured.",
        },
        { status: 500 }
      );
    }

    if (!contactEmail) {
      console.error("CONTACT_EMAIL is missing.");

      return NextResponse.json(
        {
          success: false,
          message: "Contact email is not configured.",
        },
        { status: 500 }
      );
    }

    if (!resend) {
      console.error("Resend client could not be initialized.");

      return NextResponse.json(
        {
          success: false,
          message: "Email service is unavailable.",
        },
        { status: 500 }
      );
    }

    // --------------------------------------------------
    // 2. Read request body
    // --------------------------------------------------

    const body = await request.json();

    const name =
      typeof body.name === "string" ? body.name.trim() : "";

    const email =
      typeof body.email === "string" ? body.email.trim() : "";

    const brand =
      typeof body.brand === "string" ? body.brand.trim() : "";

    const collaboration =
      typeof body.collaboration === "string"
        ? body.collaboration.trim()
        : "";

    const message =
      typeof body.message === "string"
        ? body.message.trim()
        : "";

    // --------------------------------------------------
    // 3. Validate required fields
    // --------------------------------------------------

    if (!name || !email || !brand || !collaboration || !message) {
      return NextResponse.json(
        {
          success: false,
          message: "Please fill in all required fields.",
        },
        { status: 400 }
      );
    }

    // --------------------------------------------------
    // 4. Validate email address
    // --------------------------------------------------

    const emailRegex =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      return NextResponse.json(
        {
          success: false,
          message: "Please enter a valid email address.",
        },
        { status: 400 }
      );
    }

    // --------------------------------------------------
    // 5. Escape user-provided values
    // --------------------------------------------------

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeBrand = escapeHtml(brand);
    const safeCollaboration = escapeHtml(collaboration);
    const safeMessage = escapeHtml(message).replace(/\n/g, "<br />");

    // --------------------------------------------------
    // 6. Send email using Resend
    // --------------------------------------------------

    const { data, error } = await resend.emails.send({
      from: "The Sabir Life <onboarding@resend.dev>",

      // IMPORTANT:
      // Use a STRING here for your current setup.
      to: contactEmail,

      subject: `New Collaboration Request — ${brand}`,

      replyTo: email,

      html: `
        <!DOCTYPE html>

        <html>
          <head>
            <meta charset="UTF-8" />

            <meta
              name="viewport"
              content="width=device-width, initial-scale=1.0"
            />

            <title>New Collaboration Request</title>
          </head>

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
                border: 1px solid #d8c58c;
              "
            >

              <!-- Header -->

              <div
                style="
                  text-align: center;
                  padding-bottom: 25px;
                  border-bottom: 1px solid #d8c58c;
                "
              >

                <h1
                  style="
                    margin: 0;
                    font-family: Georgia, 'Times New Roman', serif;
                    font-size: 34px;
                    font-weight: normal;
                    letter-spacing: 5px;
                  "
                >
                  THE SABIR LIFE
                </h1>

                <p
                  style="
                    margin-top: 12px;
                    margin-bottom: 0;
                    color: #a27c08;
                    font-size: 12px;
                    letter-spacing: 4px;
                    text-transform: uppercase;
                  "
                >
                  New Collaboration Request
                </p>

              </div>

              <!-- Contact Details -->

              <div style="padding-top: 30px;">

                <h2
                  style="
                    font-family: Georgia, 'Times New Roman', serif;
                    font-size: 24px;
                    font-weight: normal;
                    margin-bottom: 25px;
                  "
                >
                  Contact Details
                </h2>

                <div
                  style="
                    margin-bottom: 20px;
                    padding-bottom: 15px;
                    border-bottom: 1px solid #eeeeee;
                  "
                >
                  <p
                    style="
                      margin: 0 0 6px 0;
                      color: #a27c08;
                      font-size: 11px;
                      font-weight: bold;
                      letter-spacing: 3px;
                      text-transform: uppercase;
                    "
                  >
                    Name
                  </p>

                  <p
                    style="
                      margin: 0;
                      font-size: 16px;
                    "
                  >
                    ${safeName}
                  </p>
                </div>

                <div
                  style="
                    margin-bottom: 20px;
                    padding-bottom: 15px;
                    border-bottom: 1px solid #eeeeee;
                  "
                >
                  <p
                    style="
                      margin: 0 0 6px 0;
                      color: #a27c08;
                      font-size: 11px;
                      font-weight: bold;
                      letter-spacing: 3px;
                      text-transform: uppercase;
                    "
                  >
                    Email
                  </p>

                  <p
                    style="
                      margin: 0;
                      font-size: 16px;
                    "
                  >
                    ${safeEmail}
                  </p>
                </div>

                <div
                  style="
                    margin-bottom: 20px;
                    padding-bottom: 15px;
                    border-bottom: 1px solid #eeeeee;
                  "
                >
                  <p
                    style="
                      margin: 0 0 6px 0;
                      color: #a27c08;
                      font-size: 11px;
                      font-weight: bold;
                      letter-spacing: 3px;
                      text-transform: uppercase;
                    "
                  >
                    Brand / Company
                  </p>

                  <p
                    style="
                      margin: 0;
                      font-size: 16px;
                    "
                  >
                    ${safeBrand}
                  </p>
                </div>

                <div
                  style="
                    margin-bottom: 30px;
                    padding-bottom: 15px;
                    border-bottom: 1px solid #eeeeee;
                  "
                >
                  <p
                    style="
                      margin: 0 0 6px 0;
                      color: #a27c08;
                      font-size: 11px;
                      font-weight: bold;
                      letter-spacing: 3px;
                      text-transform: uppercase;
                    "
                  >
                    Collaboration Type
                  </p>

                  <p
                    style="
                      margin: 0;
                      font-size: 16px;
                    "
                  >
                    ${safeCollaboration}
                  </p>
                </div>

                <!-- Message -->

                <h2
                  style="
                    font-family: Georgia, 'Times New Roman', serif;
                    font-size: 24px;
                    font-weight: normal;
                    margin-bottom: 15px;
                  "
                >
                  Message
                </h2>

                <div
                  style="
                    background: #f4f1e8;
                    padding: 22px;
                    border-left: 4px solid #c9a227;
                    font-size: 16px;
                    line-height: 1.7;
                  "
                >
                  ${safeMessage}
                </div>

              </div>

              <!-- Footer -->

              <div
                style="
                  margin-top: 35px;
                  padding-top: 20px;
                  border-top: 1px solid #eeeeee;
                  text-align: center;
                "
              >

                <p
                  style="
                    margin: 0;
                    font-size: 12px;
                    color: #777777;
                  "
                >
                  This inquiry was submitted through
                  <strong>The Sabir Life</strong> website.
                </p>

              </div>

            </div>

          </body>
        </html>
      `,
    });

    // --------------------------------------------------
    // 7. Handle Resend error
    // --------------------------------------------------

    if (error) {
      console.error("Resend Error:", error);

      return NextResponse.json(
        {
          success: false,
          message:
            "Email could not be sent. Please try again later.",
        },
        { status: 500 }
      );
    }

    // --------------------------------------------------
    // 8. Success
    // --------------------------------------------------

    console.log("Collaboration email sent successfully:", data?.id);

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
    // --------------------------------------------------
    // 9. Unexpected error
    // --------------------------------------------------

    console.error("Contact API Error:", error);

    return NextResponse.json(
      {
        success: false,
        message:
          "Something went wrong. Please try again.",
      },
      { status: 500 }
    );
  }
}