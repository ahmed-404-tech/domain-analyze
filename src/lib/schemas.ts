import { z } from 'zod';

export const DomainTypeEnum = z.enum([
    'Brandable',
    'Geo Domain',
    'Exact Match Domain (EMD)',
    'Keyword Domain',
    'LNR (Letter/Number/Random)',
    'Other'
]);

export const PhoneticAnalysisSchema = z.object({
    classification: DomainTypeEnum.describe('The classification of the domain type'),
    easeOfMemory: z.number().min(1).max(10).describe('Score from 1-10 for how easy it is to remember'),
    easeOfPronunciation: z.number().min(1).max(10).describe('Score from 1-10 for how easy it is to pronounce'),
    easeOfWriting: z.number().min(1).max(10).describe('Score from 1-10 for how easy it is to write/spell'),
    cvcvcvCheck: z.boolean().describe('Whether the domain follows a CVCVCV-like easy to pronounce structure'),
    cvcvcvPattern: z.string().describe('The consonant-vowel pattern of the domain (e.g., CVCVC)'),
    brandStrength: z.string().describe('Analysis of the domain/s strength as a potential brand name'),
});

export const MarketingContentSchema = z.object({
    emailSubject: z.string().describe('Catchy subject line for a sales email'),
    emailBody: z.string().describe('Professional sales email body'),
    cta: z.string().describe('Call to action text'),
});

export const AudienceSchema = z.object({
    niche: z.string().describe('The specific market niche'),
    useCase: z.string().describe('How this audience would use the domain'),
});

export const SingleDomainAnalysisSchema = z.object({
    domain: z.string(),
    score: z.number().min(0).max(100).describe('Overall investment score out of 100'),
    estimatedValue: z.number().describe('Estimated value in USD'),
    valueReasoning: z.string().describe('Explanation for the estimated value'),
    phonetics: PhoneticAnalysisSchema,
    audiences: z.array(AudienceSchema).describe('List of 5-7 target audiences'),
    marketing: MarketingContentSchema,
    length: z.number(),
    extension: z.string(),
    isWord: z.boolean().describe('Is it a real dictionary word?'),
});

export const ComparisonSchema = z.object({
    domains: z.array(SingleDomainAnalysisSchema),
    bestInvestment: z.string().describe('The domain name that is the best investment'),
    investmentReasoning: z.string().describe('Detailed reasoning for why this is the best investment'),
    comparisonTable: z.array(z.object({
        domain: z.string(),
        strength: z.string(),
        weakness: z.string(),
        uniqueSellingPoint: z.string(),
    })).describe('Key comparison points for the table'),
});

export type SingleDomainAnalysis = z.infer<typeof SingleDomainAnalysisSchema>;
export type ComparisonResult = z.infer<typeof ComparisonSchema>;
