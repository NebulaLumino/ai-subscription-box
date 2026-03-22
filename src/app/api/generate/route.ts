import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.DEEPSEEK_API_KEY || "sk-48987c1a1dc246ecb1b52a01647e8b16",
  baseURL: "https://api.deepseek.com/v1",
});

export async function POST(req: NextRequest) {
  try {
    const { niche, priceTier, frequency, boxSize, targetCustomer } = await req.json();

    const prompt = `You are an expert subscription box business strategist. Generate a comprehensive subscription box product curation plan based on:

- Niche/Category: ${niche}
- Price Tier: ${priceTier}
- Delivery Frequency: ${frequency}
- Box Size: ${boxSize}
- Target Customer: ${targetCustomer}

Create a complete subscription box strategy including:
1. Box Concept Overview
2. Product Curation Strategy
   - Categories of items to include
   - Brand mix (known vs. discovery brands)
   - Seasonal/freshness considerations
3. Monthly Box Theme Ideas (3 sample themes)
4. Product Sourcing Strategy
5. Pricing Strategy
6. Unboxing Experience Design
7. Retention Strategy (reduce churn for subscription boxes)
8. Sample Box Example (with specific product suggestions)
9. Supplier/Vendor Recommendations

Format as a well-structured markdown document with specific, actionable recommendations.`;

    const completion = await client.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        {
          role: "system",
          content:
            "You are an expert subscription box business strategist. Create compelling, profitable subscription box strategies.",
        },
        { role: "user", content: prompt },
      ],
      temperature: 0.6,
      max_tokens: 2500,
    });

    const generatedContent =
      completion.choices[0]?.message?.content || "No output generated.";
    return NextResponse.json({ result: generatedContent });
  } catch (error: unknown) {
    console.error("Error generating subscription box strategy:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to generate strategy" },
      { status: 500 }
    );
  }
}
