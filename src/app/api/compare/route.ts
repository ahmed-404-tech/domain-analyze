import { NextRequest, NextResponse } from 'next/server';
import { model, generationConfig } from '@/lib/gemini';
import { ComparisonSchema } from '@/lib/schemas';

export async function POST(req: NextRequest) {
    try {
        const { domains } = await req.json();

        if (!domains || !Array.isArray(domains) || domains.length < 2 || domains.length > 5) {
            return NextResponse.json({ error: 'Please provide between 2 and 5 domains to compare.' }, { status: 400 });
        }

        const prompt = `
      Compare the following ${domains.length} domains for a domain investor:
      ${domains.map(d => `- ${d}`).join('\n')}

      Perform a full analysis for EACH domain (valuation, phonetics, branding, marketing potential).
      Then, compare them against each other.
      Identify the BEST investment choice and explain why.
      Create a comparison table highlighting strengths, weaknesses, and unique selling points.

      Return the result strictly as a valid JSON object matching this structure:
      {
        "domains": [
          // Array of SingleDomainAnalysis objects for each domain.
          // MUST match the SingleDomainAnalysis structure exactly for each domain.
          {
            "domain": "string",
            "score": number (0-100),
            "estimatedValue": number,
            "valueReasoning": "string",
            "length": number,
            "extension": "string",
            "isWord": boolean,
            "phonetics": {
               "classification": "Brandable" | "Geo Domain" | "Exact Match Domain (EMD)" | "Keyword Domain" | "LNR (Letter/Number/Random)" | "Other",
               "easeOfMemory": number,
               "easeOfPronunciation": number,
               "easeOfWriting": number,
               "cvcvcvCheck": boolean,
               "cvcvcvPattern": "string",
               "brandStrength": "string"
            },
            "audiences": [{ "niche": "string", "useCase": "string" }],
            "marketing": { "emailSubject": "string", "emailBody": "string", "cta": "string" }
          }
        ],
        "bestInvestment": "The domain name of the best one",
        "investmentReasoning": "Detailed reasoning",
        "comparisonTable": [
           {
             "domain": "string",
             "strength": "string",
             "weakness": "string",
             "uniqueSellingPoint": "string"
           }
        ]
      }

      Ensure the output is clean JSON without markdown code blocks.
    `;

        const result = await model.generateContent({
            contents: [{ role: "user", parts: [{ text: prompt }] }],
            generationConfig: generationConfig,
        });

        const response = result.response;
        const text = response.text();

        // Clean up
        const jsonString = text.replace(/```json/g, '').replace(/```/g, '').trim();

        const data = JSON.parse(jsonString);

        // Validate
        const parsedData = ComparisonSchema.safeParse(data);

        if (!parsedData.success) {
            console.error("Zod Validation Failed:", parsedData.error);
            return NextResponse.json({ error: 'Failed to parse AI response', details: parsedData.error }, { status: 500 });
        }

        return NextResponse.json(parsedData.data);
    } catch (error) {
        console.error("API Error:", error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
