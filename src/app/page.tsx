"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ChevronRight, Shield, Zap, BarChart3, Package } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background selection:bg-primary selection:text-primary-foreground">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 glass border-b border-white/5 py-4 px-8 flex justify-between items-center">
        <div className="text-2xl font-orbitron font-bold text-primary emerald-glow tracking-tighter">
          GREENVAULT
        </div>
        <div className="flex gap-6 items-center">
          <Link href="/login" className="text-sm font-bold uppercase tracking-widest hover:text-primary transition-colors">
            Operations Access
          </Link>
          <Button className="bg-primary text-primary-foreground font-bold emerald-glow">
            REQUEST DEMO
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-40 pb-20 px-8 overflow-hidden">
        <div className="absolute top-20 right-[-10%] w-[50%] h-[50%] bg-primary/10 rounded-full blur-[150px]" />
        
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Badge className="bg-primary/10 text-primary border-primary/20 mb-6 py-1 px-4 text-[10px] uppercase tracking-[0.2em] font-bold">
              Next-Gen Cannabis ERP
            </Badge>
            <h1 className="text-6xl lg:text-8xl font-orbitron font-black text-foreground leading-[0.9] tracking-tighter mb-8">
              MODERN <span className="text-primary emerald-glow">DISPENSARY</span> OPERATIONS.
            </h1>
            <p className="text-xl text-muted-foreground mb-10 max-w-lg leading-relaxed">
              GreenVault provides high-revenue dispensaries with elite inventory control, fast-billing POS, and real-time business intelligence.
            </p>
            <div className="flex gap-4">
              <Link href="/login">
                <Button size="lg" className="h-16 px-8 bg-primary text-primary-foreground font-bold text-lg emerald-glow">
                  LAUNCH SYSTEM <ChevronRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="h-16 px-8 glass border-white/10 font-bold text-lg">
                EXPLORE FEATURES
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="relative"
          >
            <div className="glass rounded-3xl p-4 border-white/10 shadow-[0_0_50px_rgba(16,185,129,0.1)]">
              <div className="bg-background rounded-2xl overflow-hidden aspect-video relative border border-white/5">
                <div className="absolute inset-0 cyber-grid opacity-20" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-primary/20 font-orbitron text-4xl font-black">
                  GREENVAULT OS
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 px-8 bg-white/[0.02]">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { icon: Zap, title: "Nano-POS", desc: "Ultra-fast billing engine optimized for high volume." },
            { icon: Package, title: "Batch Track", desc: "Complete seed-to-sale inventory visibility." },
            { icon: BarChart3, title: "Neuro-Analytics", desc: "AI-driven sales forecasting and insights." },
            { icon: Shield, title: "Vault-Security", desc: "Enterprise RBAC and audit logging." }
          ].map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="p-8 rounded-2xl glass border-white/5 hover:border-primary/30 transition-all group"
            >
              <f.icon className="w-10 h-10 text-primary mb-6 group-hover:scale-110 transition-transform" />
              <h3 className="text-sm font-bold font-orbitron text-foreground mb-3 uppercase tracking-wider">{f.title}</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 px-8 border-t border-white/5 text-center">
        <p className="text-[10px] text-muted-foreground uppercase tracking-[0.5em]">
          &copy; 2026 GREENVAULT OPERATIONS PLATFORM | ALL RIGHTS RESERVED
        </p>
      </footer>
    </div>
  );
}

import { Badge } from "@/components/ui/badge";
