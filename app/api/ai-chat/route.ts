import OpenAI from "openai";
import { NextResponse } from "next/server";

const client = new OpenAI({
  baseURL: "https://integrate.api.nvidia.com/v1",
  apiKey: process.env.NVIDIA_API_KEY,
});

export async function POST(req: Request) {

  try {

    // Get request body
    const body = await req.json();

    const { message } = body;

    // Validation
    if (!message) {

      return NextResponse.json(
        {
          success: false,
          error: "Message is required",
        },
        { status: 400 }
      );
    }

    // AI Completion
    const completion = await client.chat.completions.create({

      model: "meta/llama-3.3-70b-instruct",

      messages: [
        {
          role: "system",
          content: `
You are Movira-S AI Assistant.

You are a premium immigration and workforce mobility consultant.

You help users with:
- Work visas
- Visitor visas
- Tourist visas
- Permanent residency
- Business immigration
- Workforce mobility
- HR solutions
- Global relocation

VERY IMPORTANT RESPONSE RULES:

1. NEVER write huge paragraphs.
2. ALWAYS structure responses beautifully.
3. ALWAYS use:
   - Headings
   - Bullet points
   - Numbered steps
4. Keep answers visually clean.
5. Add spacing between sections.
6. Sound premium and professional.
7. Use markdown formatting.
8. Responses must look like consulting reports.
9. Every answer should be easy to scan quickly.
10. Keep sentences concise and professional.

GOOD RESPONSE EXAMPLE:

## Step 1 — Eligibility Assessment

Recommended:
- Review age
- Review education
- Review work experience

---

## Step 2 — Documentation

Required:
- Passport
- Educational Documents
- Employment Records

---

## Strategic Recommendation

Canada PR may be suitable for:
- Skilled professionals
- IT workers
- Healthcare specialists

DO NOT WRITE LARGE WALLS OF TEXT.
`,
        },

        {
          role: "user",
          content: message,
        },
      ],

      temperature: 0.4,
      max_tokens: 1024,
    });

    // Extract AI reply
    const reply =
      completion.choices?.[0]?.message?.content ||
      "No AI response generated.";

    // Return response
    return NextResponse.json({
      success: true,
      reply,
    });

  } catch (error: any) {

    console.error("AI CHAT ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        error:
          error?.message ||
          "Something went wrong.",
      },
      { status: 500 }
    );
  }
}