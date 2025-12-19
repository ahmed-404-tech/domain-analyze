'use client';

import { Suspense, useEffect, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { LoadingSpinner } from '@/components/loading-spinner';
import { ScoreGauge } from '@/components/score-gauge';
// import { SingleDomainAnalysis } from '@/lib/schemas'; // Can't import type here easily if not purely type import, Zod needs careful handling in client.
// We'll define a local interface or just use `any` or strict typing if we export type.
// Actually, importing type is fine.

import { ArrowLeft, Check, Copy, Share2, TrendingUp, Mic, Type, Target, Mail } from 'lucide-react';
import { motion } from 'framer-motion';

// Move this to a separate file later if large
interface AnalysisData {
    domain: string;
    score: number;
    estimatedValue: number;
    valueReasoning: string;
    phonetics: {
        classification: string;
        easeOfMemory: number;
        easeOfPronunciation: number;
        easeOfWriting: number;
        cvcvcvCheck: boolean;
        brandStrength: string;
    };
    audiences: Array<{ niche: string; useCase: string }>;
    marketing: {
        emailSubject: string;
        emailBody: string;
        cta: string;
    };
}

function AnalysisContent() {
    const searchParams = useSearchParams();
    const domain = searchParams.get('domain');
    const router = useRouter();

    const [data, setData] = useState<AnalysisData | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [marketingTab, setMarketingTab] = useState<'email' | 'audiences'>('audiences');

    useEffect(() => {
        if (!domain) {
            router.push('/');
            return;
        }

        const fetchData = async () => {
            try {
                setLoading(true);
                setError('');
                const res = await fetch('/api/analyze', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ domain }),
                });

                if (!res.ok) {
                    const err = await res.json();
                    throw new Error(err.error || 'Failed to analyze domain');
                }

                const result = await res.json();
                setData(result);
            } catch (err: any) {
                setError(err.message || 'Something went wrong');
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [domain, router]);

    if (loading) return <div className="min-h-screen flex items-center justify-center"><LoadingSpinner text={`Analyzing ${domain}...`} /></div>;
    if (error) return (
        <div className="min-h-screen flex flex-col items-center justify-center gap-4">
            <p className="text-destructive font-medium">{error}</p>
            <Button onClick={() => router.push('/')}>Go Back</Button>
        </div>
    );
    if (!data) return null;

    return (
        <div className="min-h-screen p-4 md:p-8 space-y-8 max-w-7xl mx-auto">
            {/* Header */}
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
            >
                <div className="flex items-center gap-4">
                    <Button variant="ghost" size="icon" onClick={() => router.push('/')} className="rounded-full">
                        <ArrowLeft className="w-5 h-5" />
                    </Button>
                    <div>
                        <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-white/70">{data.domain}</h1>
                        <p className="text-muted-foreground">{data.phonetics.classification} • {data.phonetics.brandStrength}</p>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    {/* Actions */}
                    <Button variant="outline" size="sm" onClick={() => navigator.clipboard.writeText(window.location.href)}>
                        <Share2 className="w-4 h-4 mr-2" /> Share
                    </Button>
                </div>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Score & Valuation */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 }}
                    className="md:col-span-1 space-y-6"
                >
                    <Card className="flex flex-col items-center justify-center py-8">
                        <ScoreGauge score={data.score} />
                        <div className="mt-6 text-center">
                            <p className="text-sm text-muted-foreground uppercase tracking-widest font-medium">Estimated Value</p>
                            <p className="text-4xl font-bold text-green-400 mt-2">
                                ${data.estimatedValue.toLocaleString()}
                            </p>
                        </div>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle className="text-lg flex items-center gap-2">
                                <TrendingUp className="w-5 h-5 text-primary" /> Valuation Logic
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm text-muted-foreground leading-relaxed">{data.valueReasoning}</p>
                        </CardContent>
                    </Card>
                </motion.div>

                {/* Detailed Analysis */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="md:col-span-2 space-y-6"
                >
                    {/* Phonetics Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        {[
                            { icon: Mic, label: "Pronunciation", val: data.phonetics.easeOfPronunciation },
                            { icon: Type, label: "Memory", val: data.phonetics.easeOfMemory },
                            { icon: Check, label: "Spelling", val: data.phonetics.easeOfWriting },
                        ].map((m, i) => (
                            <Card key={i} className="p-4 flex items-center gap-4">
                                <div className="p-3 rounded-lg bg-primary/10 text-primary">
                                    <m.icon className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="text-sm text-muted-foreground">{m.label}</p>
                                    <div className="flex items-center gap-2">
                                        <span className="text-xl font-bold">{m.val}</span>
                                        <span className="text-xs text-muted-foreground">/ 10</span>
                                    </div>
                                </div>
                            </Card>
                        ))}
                    </div>

                    {/* Marketing & Audiences Tab */}
                    <Card className="h-full">
                        <div className="border-b border-white/10 flex p-2 gap-2">
                            <Button
                                variant={marketingTab === 'audiences' ? 'secondary' : 'ghost'}
                                onClick={() => setMarketingTab('audiences')}
                                className="flex-1"
                            >
                                <Target className="w-4 h-4 mr-2" /> Target Audience
                            </Button>
                            <Button
                                variant={marketingTab === 'email' ? 'secondary' : 'ghost'}
                                onClick={() => setMarketingTab('email')}
                                className="flex-1"
                            >
                                <Mail className="w-4 h-4 mr-2" /> Email Pitch
                            </Button>
                        </div>

                        <CardContent className="p-6 h-[400px] overflow-y-auto">
                            {marketingTab === 'audiences' ? (
                                <div className="space-y-4">
                                    {data.audiences.map((aud, idx) => (
                                        <div key={idx} className="flex gap-4 p-4 rounded-xl bg-white/5 border border-white/5">
                                            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-secondary/20 flex items-center justify-center text-secondary font-bold text-sm">
                                                {idx + 1}
                                            </div>
                                            <div>
                                                <h4 className="font-semibold text-white">{aud.niche}</h4>
                                                <p className="text-sm text-muted-foreground mt-1">{aud.useCase}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="space-y-6">
                                    <div className="space-y-2">
                                        <label className="text-xs font-medium text-muted-foreground uppercase">Subject Line</label>
                                        <div className="p-3 rounded-lg bg-black/20 border border-white/10 text-sm font-medium flex justify-between items-center group">
                                            {data.marketing.emailSubject}
                                            <Button
                                                size="icon"
                                                variant="ghost"
                                                className="h-6 w-6 opacity-0 group-hover:opacity-100"
                                                onClick={() => navigator.clipboard.writeText(data.marketing.emailSubject)}
                                            >
                                                <Copy className="w-3 h-3" />
                                            </Button>
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-xs font-medium text-muted-foreground uppercase">Email Body</label>
                                        <div className="p-4 rounded-lg bg-black/20 border border-white/10 text-sm whitespace-pre-wrap leading-relaxed relative group">
                                            {data.marketing.emailBody}
                                            <Button
                                                size="icon"
                                                variant="ghost"
                                                className="absolute top-2 right-2 h-6 w-6 opacity-0 group-hover:opacity-100 bg-black/50"
                                                onClick={() => navigator.clipboard.writeText(data.marketing.emailBody)}
                                            >
                                                <Copy className="w-3 h-3" />
                                            </Button>
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-xs font-medium text-muted-foreground uppercase">Call To Action</label>
                                        <div className="p-3 rounded-lg bg-black/20 border border-white/10 text-sm font-medium">
                                            {data.marketing.cta}
                                        </div>
                                    </div>
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </motion.div>
            </div>
        </div>
    );
}

export default function AnalyzePage() {
    return (
        <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><LoadingSpinner /></div>}>
            <AnalysisContent />
        </Suspense>
    );
}
