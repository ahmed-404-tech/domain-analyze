import { NextRequest, NextResponse } from 'next/server';
import { model, generationConfig } from '@/lib/gemini';
import { SingleDomainAnalysisSchema } from '@/lib/schemas';

export async function POST(req: NextRequest) {
    try {
        const { domain } = await req.json();

        if (!domain) {
            return NextResponse.json({ error: 'Domain is required' }, { status: 400 });
        }

        const prompt = `
      Analyze the domain name "${domain}" for a domain investor.
      Provide a detailed valuation and marketing analysis.
      
      Return the result strictly as a valid JSON object matching this structure:
      {
        "domain": "${domain}",
        "score": number (0-100),
        "estimatedValue": number (in USD),
        "valueReasoning": "string",
        "length": number,
        "extension": "string",
        "isWord": boolean,
        "phonetics": {
          "classification": "Brandable" | "Geo Domain" | "Exact Match Domain (EMD)" | "Keyword Domain" | "LNR (Letter/Number/Random)" | "Other",
          "easeOfMemory": number (1-10),
          "easeOfPronunciation": number (1-10),
          "easeOfWriting": number (1-10),
          "cvcvcvCheck": boolean,
          "cvcvcvPattern": "string" (e.g. CVCVC),
          "brandStrength": "string"
        },
        "audiences": [
          { "niche": "string", "useCase": "string" }
        ],
        "marketing": {
          "emailSubject": "string",
          "emailBody": "string",
          "cta": "string"
        }
      }

      Ensure the output is clean JSON without markdown code blocks.
    `;

        const result = await model.generateContent({
            contents: [{ role: "user", parts: [{ text: prompt }] }],
            generationConfig: generationConfig,
        });

        const response = result.response;
        const text = response.text();

        // Clean up if markdown is present (though responseMimeType should handle it)
        const jsonString = text.replace(/```json/g, '').replace(/```/g, '').trim();

        const data = JSON.parse(jsonString);

        // Validate with Zod
        const parsedData = SingleDomainAnalysisSchema.safeParse(data);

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
