"use client";

import { FireInputsForm } from "@/components/fire-compass/FireInputsForm";
import { FireResultsDashboard } from "@/components/fire-compass/FireResultsDashboard";
import { motion } from "framer-motion";
import { Shield, Sparkles, Compass, ArrowLeft } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";

export default function FireCompassPage() {
  return (
    <div className="container mx-auto px-2 py-12">
      {/* Back Button */}
      <Link href="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-white transition-colors mb-8">
        <ArrowLeft className="w-4 h-4" />
        Back to Tools
      </Link>

      {/* Hero Section */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-16 space-y-4"
      >
        <div className="flex justify-center mb-4">
          <Badge variant="outline" className="px-4 py-1 border-emerald-500/30 text-emerald-400 bg-emerald-500/5 backdrop-blur-sm">
            <Compass className="w-3 h-3 mr-2" />
            FIRE Compass
          </Badge>
        </div>
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight">
          Navigate to <span className="bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 via-cyan-400 to-emerald-400 bg-300% animate-gradient">Freedom.</span>
        </h1>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          Understand exactly how much is "enough" and when you can stop working for money, and start making money work for you.
        </p>
      </motion.div>

      {/* Main App Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Inputs (4 cols) */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-4"
        >
          <FireInputsForm />
          
          <div className="mt-8 p-4 glass rounded-xl border-dashed border-zinc-800">
            <div className="flex items-start gap-3">
              <Shield className="w-5 h-5 text-emerald-500 mt-1" />
              <div>
                <h4 className="font-semibold text-sm">Safe Withdrawal Rate</h4>
                <p className="text-xs text-muted-foreground">
                  Our calculations use the 4% rule (25x expenses), the gold standard for long-term sustainability.
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Visuals (8 cols) */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="lg:col-span-8"
        >
          <FireResultsDashboard />
        </motion.div>
      </div>

      {/* Footer / Info */}
      <footer className="mt-24 text-center text-zinc-600 text-sm border-t border-zinc-900 pt-8">
        <p>© 2026 FIRE Compass. Designed for the next generation of financial freedom.</p>
        <div className="flex justify-center gap-4 mt-4">
          <span className="flex items-center gap-1"><Sparkles className="w-3 h-3" /> Educational Tool</span>
          <span className="flex items-center gap-1"><Shield className="w-3 h-3" /> Local Persistence</span>
        </div>
      </footer>
    </div>
  );
}
