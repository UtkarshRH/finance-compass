"use client";

import { motion } from "framer-motion";
import { Compass, TrendingUp, Home as HomeIcon, Calculator, PiggyBank, Sparkles, ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";

const tools = [
  {
    id: 'fire-compass',
    name: 'FIRE Compass',
    description: 'Calculate your path to Financial Independence and Early Retirement',
    icon: Compass,
    color: 'emerald',
    status: 'Live',
    href: '/fire-compass'
  },
  {
    id: 'sip-calculator',
    name: 'SIP Calculator',
    description: 'Plan your Systematic Investment Plan and see wealth growth',
    icon: TrendingUp,
    color: 'cyan',
    status: 'Coming Soon',
    href: '#'
  },
  {
    id: 'emi-calculator',
    name: 'EMI Calculator',
    description: 'Calculate loan EMIs for home, car, and personal loans',
    icon: HomeIcon,
    color: 'violet',
    status: 'Coming Soon',
    href: '#'
  },
  {
    id: 'retirement-planner',
    name: 'Retirement Planner',
    description: 'Comprehensive retirement planning with inflation and expenses',
    icon: PiggyBank,
    color: 'amber',
    status: 'Coming Soon',
    href: '#'
  },
  {
    id: 'tax-optimizer',
    name: 'Tax Optimizer',
    description: 'Optimize your tax savings under various sections',
    icon: Calculator,
    color: 'rose',
    status: 'Coming Soon',
    href: '#'
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-zinc-950 via-zinc-900 to-zinc-950">
      <div className="container mx-auto px-4 py-16">
        {/* Hero Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16 space-y-6"
        >
          <div className="flex justify-center mb-4">
            <Badge variant="outline" className="px-4 py-2 border-emerald-500/30 text-emerald-400 bg-emerald-500/5 backdrop-blur-sm">
              <Sparkles className="w-4 h-4 mr-2" />
              Financial Freedom Tools
            </Badge>
          </div>
          <h1 className="text-6xl md:text-8xl font-extrabold tracking-tight">
            Navigate Your <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 via-cyan-400 to-violet-400">
              Financial Future
            </span>
          </h1>
          <p className="text-muted-foreground text-xl max-w-3xl mx-auto leading-relaxed">
            A suite of powerful calculators and planners to help you make informed financial decisions, 
            achieve your goals, and build lasting wealth.
          </p>
        </motion.div>

        {/* Tools Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {tools.map((tool, index) => {
            const Icon = tool.icon;
            const isLive = tool.status === 'Live';
            
            return (
              <motion.div
                key={tool.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Link href={isLive ? tool.href : '#'} className={!isLive ? 'pointer-events-none' : ''}>
                  <Card className={`glass-card border-none overflow-hidden relative group ${isLive ? 'hover:bg-zinc-800/40 cursor-pointer' : 'opacity-60'} transition-all duration-300`}>
                    <div className={`absolute top-0 right-0 w-32 h-32 -mr-12 -mt-12 rounded-full blur-3xl opacity-20 bg-${tool.color}-500`} />
                    
                    <CardContent className="pt-6 pb-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className={`p-3 rounded-xl bg-${tool.color}-500/10 group-hover:bg-${tool.color}-500/20 transition-colors`}>
                          <Icon className={`w-6 h-6 text-${tool.color}-400`} />
                        </div>
                        <Badge 
                          variant="outline" 
                          className={`text-[10px] h-5 px-2 ${isLive ? 'border-emerald-500/30 text-emerald-400 bg-emerald-500/10' : 'border-zinc-700 text-zinc-500'}`}
                        >
                          {tool.status}
                        </Badge>
                      </div>
                      
                      <h3 className="text-xl font-bold mb-2 group-hover:text-white transition-colors">
                        {tool.name}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                        {tool.description}
                      </p>
                      
                      {isLive && (
                        <div className="flex items-center text-sm text-emerald-400 group-hover:gap-2 transition-all">
                          <span>Launch Tool</span>
                          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            );
          })}
        </div>

        {/* Info Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-24 text-center"
        >
          <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-zinc-900/50 border border-zinc-800">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-sm text-muted-foreground">All calculations run locally. Your data never leaves your device.</span>
          </div>
        </motion.div>

        {/* Footer */}
        <footer className="mt-24 text-center text-zinc-600 text-sm border-t border-zinc-900 pt-8">
          <p>© 2026 Financial Freedom Tools. Built for the next generation of wealth builders.</p>
        </footer>
      </div>
    </div>
  );
}
