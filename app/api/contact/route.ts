import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const {
      name,
      email,
      country,
      visa,
      message,
    } = body;

    // EMAIL TO CUSTOMER
    await resend.emails.send({
      from: "Movira-S <onboarding@resend.dev>",
      to: email,
      subject: "Your Consultation Request Has Been Received",
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px;">

          <h1>Welcome to Movira-S</h1>

          <p>Hello ${name},</p>

          <p>
            Thank you for contacting Movira-S.
          </p>

          <p>
            We have successfully received your immigration consultation request.
          </p>

          <p>
            Our team will review your requirements and contact you shortly.
          </p>

          <br />

          <h3>Your Submitted Information</h3>

          <p><strong>Country:</strong> ${country}</p>
          <p><strong>Visa Type:</strong> ${visa}</p>

          <br />

          <p>
            Thank you for choosing Movira-S for your global mobility journey.
          </p>

          <br />

          <p>
            Regards,<br />
            Movira-S Immigration Team
          </p>

        </div>
      `,
    });

    // EMAIL TO ADMIN
    await resend.emails.send({
      from: "Movira-S <onboarding@resend.dev>",
      to: "majeedansari1206@gmail.com",
      subject: "New Immigration Consultation Request",
      html: `
        <div style="font-family: Arial, sans-serif;">

          <h2>New Lead Received</h2>

          <hr />

          <p><strong>Name:</strong> ${name}</p>

          <p><strong>Email:</strong> ${email}</p>

          <p><strong>Country:</strong> ${country}</p>

          <p><strong>Visa Type:</strong> ${visa}</p>

          <p><strong>Message:</strong></p>

          <p>${message}</p>

        </div>
      `,
    });

    return Response.json({
      success: true,
      message: "Consultation request submitted successfully.",
    });

  } catch (error: any) {

    console.error("CONTACT FORM ERROR:", error);

    return Response.json(
      {
        success: false,
        error: error.message,
      },
      {
        status: 500,
      }
    );
  }
}