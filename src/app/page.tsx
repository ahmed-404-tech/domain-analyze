'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Home() {
  const [domain, setDomain] = useState('');
  const router = useRouter();

  const handleAnalyze = (e: React.FormEvent) => {
    e.preventDefault();
    if (domain) {
      router.push(`/analyze?domain=${encodeURIComponent(domain)}`);
    }
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-primary/20 blur-[120px] rounded-full pointer-events-none" />

      <div className="z-10 max-w-4xl w-full text-center space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm font-medium text-primary-foreground mb-6 backdrop-blur-sm">
            <Sparkles className="w-4 h-4 text-secondary" />
            <span>AI-Powered Domain Intelligence</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-white to-white/60 mb-6">
            Domain Analyzer <br /> & Valuator
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
            Uncover the true value of any domain name with our advanced AI. Get instant valuation, phonetic analysis, and brand potential reports.
          </p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          onSubmit={handleAnalyze}
          className="relative max-w-lg mx-auto flex gap-2 p-2 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md shadow-2xl"
        >
          <div className="absolute inset-x-0 -bottom-px h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

          <Input
            placeholder="example.com"
            value={domain}
            onChange={(e) => setDomain(e.target.value)}
            className="h-14 bg-transparent border-0 text-lg px-6 focus-visible:ring-0 focus-visible:ring-offset-0 placeholder:text-muted-foreground/50"
          />
          <Button
            type="submit"
            size="lg"
            className="h-14 px-8 rounded-xl bg-primary hover:bg-primary/90 text-lg font-semibold shadow-[0_0_20px_rgba(139,92,246,0.3)] transition-all hover:shadow-[0_0_30px_rgba(139,92,246,0.5)] active:scale-95"
          >
            <Search className="mr-2 w-5 h-5" />
            Analyze
          </Button>
        </motion.form>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="pt-12 grid grid-cols-1 md:grid-cols-3 gap-6 text-left max-w-3xl mx-auto"
        >
          {[
            { title: "Smart Valuation", desc: "Get data-driven price estimates based on market trends." },
            { title: "Phonetic Analysis", desc: "Understand memorability, pronunciation, and flow." },
            { title: "Marketing Kit", desc: "Generate sales emails and target audience breakdown." },
          ].map((item, i) => (
            <div key={i} className="p-6 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
              <h3 className="text-lg font-semibold text-white mb-2">{item.title}</h3>
              <p className="text-sm text-muted-foreground">{item.desc}</p>
            </div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="pt-8"
        >
          <Button variant="ghost" onClick={() => router.push('/compare')} className="text-muted-foreground hover:text-white">
            Compare Multiple Domains →
          </Button>
        </motion.div>
      </div>
    </main>
  );
}
