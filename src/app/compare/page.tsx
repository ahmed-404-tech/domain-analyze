'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { LoadingSpinner } from '@/components/loading-spinner';
import { ScoreGauge } from '@/components/score-gauge';
import { Plus, Trash2, ArrowLeft, Trophy, AlertCircle, X, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Types (simplified for client)
interface ComparisonResult {
    domains: Array<{
        domain: string;
        score: number;
        estimatedValue: number;
        phonetics: { classification: string; brandStrength: string };
        audiences: Array<{ niche: string }>;
    }>;
    bestInvestment: string;
    investmentReasoning: string;
    comparisonTable: Array<{
        domain: string;
        strength: string;
        weakness: string;
        uniqueSellingPoint: string;
    }>;
}

export default function ComparePage() {
    const router = useRouter();
    const [inputs, setInputs] = useState<string[]>(['', '']); // Start with 2
    const [loading, setLoading] = useState(false);
    const [data, setData] = useState<ComparisonResult | null>(null);
    const [error, setError] = useState('');

    const addInput = () => {
        if (inputs.length < 5) setInputs([...inputs, '']);
    };

    const removeInput = (idx: number) => {
        if (inputs.length > 2) {
            const newInputs = [...inputs];
            newInputs.splice(idx, 1);
            setInputs(newInputs);
        }
    };

    const updateInput = (idx: number, val: string) => {
        const newInputs = [...inputs];
        newInputs[idx] = val;
        setInputs(newInputs);
    };

    const handleCompare = async () => {
        const validDomains = inputs.filter(d => d.trim().length > 0);
        if (validDomains.length < 2) {
            setError('Please enter at least 2 domains to compare.');
            return;
        }

        setLoading(true);
        setError('');

        try {
            const res = await fetch('/api/compare', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ domains: validDomains }),
            });

            if (!res.ok) {
                const err = await res.json();
                throw new Error(err.error || 'Comparison failed');
            }

            const result = await res.json();
            setData(result);
        } catch (err: any) {
            setError(err.message || 'Something went wrong');
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <div className="min-h-screen flex items-center justify-center"><LoadingSpinner text="Comparing Domains..." /></div>;

    return (
        <div className="min-h-screen p-4 md:p-8 max-w-7xl mx-auto space-y-8">
            {/* Header */}
            <div className="flex items-center gap-4">
                <Button variant="ghost" size="icon" onClick={() => router.push('/')} className="rounded-full">
                    <ArrowLeft className="w-5 h-5" />
                </Button>
                <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-white/70">Compare Domains</h1>
            </div>

            {!data ? (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="max-w-2xl mx-auto space-y-6"
                >
                    <Card>
                        <CardHeader>
                            <CardTitle>Add Domains to Compare</CardTitle>
                            <CardDescription>Enter up to 5 domains to see which one is the best investment.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <AnimatePresence>
                                {inputs.map((inp, idx) => (
                                    <motion.div
                                        key={idx}
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: 'auto' }}
                                        exit={{ opacity: 0, height: 0 }}
                                        className="flex gap-2"
                                    >
                                        <Input
                                            placeholder={`Domain ${idx + 1} (e.g. example.com)`}
                                            value={inp}
                                            onChange={(e) => updateInput(idx, e.target.value)}
                                        />
                                        {inputs.length > 2 && (
                                            <Button variant="ghost" size="icon" onClick={() => removeInput(idx)} className="text-muted-foreground hover:text-red-400">
                                                <Trash2 className="w-4 h-4" />
                                            </Button>
                                        )}
                                    </motion.div>
                                ))}
                            </AnimatePresence>

                            {inputs.length < 5 && (
                                <Button variant="outline" onClick={addInput} className="w-full border-dashed border-white/20">
                                    <Plus className="w-4 h-4 mr-2" /> Add Another Domain
                                </Button>
                            )}

                            {error && (
                                <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm flex items-center gap-2">
                                    <AlertCircle className="w-4 h-4" /> {error}
                                </div>
                            )}

                            <Button onClick={handleCompare} className="w-full bg-primary hover:bg-primary/90 mt-4" size="lg">
                                Run Comparison Analysis
                            </Button>
                        </CardContent>
                    </Card>
                </motion.div>
            ) : (
                <div className="space-y-8">
                    {/* Winner Banner */}
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="p-8 rounded-2xl bg-gradient-to-r from-yellow-500/20 to-orange-500/20 border border-yellow-500/30 flex flex-col md:flex-row items-center gap-6 text-center md:text-left"
                    >
                        <div className="p-4 rounded-full bg-yellow-500/20 text-yellow-500 shadow-[0_0_30px_rgba(234,179,8,0.3)]">
                            <Trophy className="w-10 h-10" />
                        </div>
                        <div>
                            <h2 className="text-2xl font-bold text-yellow-100">Recommended Investment: {data.bestInvestment}</h2>
                            <p className="text-yellow-200/80 mt-2 max-w-3xl">{data.investmentReasoning}</p>
                        </div>
                    </motion.div>

                    {/* Comparison Table */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Detailed Comparison</CardTitle>
                        </CardHeader>
                        <CardContent className="overflow-x-auto">
                            <table className="w-full text-sm text-left">
                                <thead className="text-xs text-muted-foreground uppercase bg-white/5">
                                    <tr>
                                        <th className="px-6 py-3 rounded-tl-lg">Domain</th>
                                        <th className="px-6 py-3">Score</th>
                                        <th className="px-6 py-3">Est. Value</th>
                                        <th className="px-6 py-3">Key Strength</th>
                                        <th className="px-6 py-3 rounded-tr-lg">Unique Selling Point</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {data.comparisonTable.map((row, i) => {
                                        const domainData = data.domains.find(d => d.domain === row.domain);
                                        return (
                                            <tr key={i} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                                                <td className="px-6 py-4 font-medium text-white">{row.domain}</td>
                                                <td className="px-6 py-4">
                                                    <span className={`px-2 py-1 rounded-full text-xs font-bold ${(domainData?.score || 0) >= 80 ? "bg-green-500/20 text-green-400" :
                                                            (domainData?.score || 0) >= 50 ? "bg-yellow-500/20 text-yellow-400" : "bg-red-500/20 text-red-400"
                                                        }`}>
                                                        {domainData?.score || 0}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 font-mono text-green-400">${domainData?.estimatedValue.toLocaleString()}</td>
                                                <td className="px-6 py-4 text-emerald-300">{row.strength}</td>
                                                <td className="px-6 py-4 text-blue-300">{row.uniqueSellingPoint}</td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </CardContent>
                    </Card>

                    {/* Back to Input */}
                    <div className="flex justify-center">
                        <Button variant="outline" onClick={() => setData(null)}>Compare Different Domains</Button>
                    </div>
                </div>
            )}
        </div>
    );
}
