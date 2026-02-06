"use client";

import { useFireStore } from "@/store/useFireStore";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { motion } from "framer-motion";
import { Target, Calendar, TrendingUp, ShieldCheck, Flame, Info, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export const FireResultsDashboard = () => {
  const { results, inputs } = useFireStore();

  const chartData = results.projections.filter((p, i) => i % 2 === 0 || p.age === results.fireAge); // Thin data for performance

  const StatCard = ({ title, value, icon: Icon, description, color }: any) => (
    <Card className="glass-card border-none overflow-hidden relative">
      <div className={`absolute top-0 right-0 w-24 h-24 -mr-8 -mt-8 rounded-full blur-3xl opacity-20 bg-${color}-500`} />
      <CardContent className="pt-6">
        <div className="flex items-center gap-4">
          <div className={`p-2 rounded-lg bg-${color}-500/10`}>
            <Icon className={`w-6 h-6 text-${color}-400`} />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">{title}</p>
            <h3 className="text-2xl font-bold">{value}</h3>
          </div>
        </div>
        <p className="text-xs text-muted-foreground mt-2">{description}</p>
      </CardContent>
    </Card>
  );

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <StatCard
          title="FIRE Number"
          value={`₹${(results.fireNumber / 10000000).toFixed(2)} Cr`}
          icon={Target}
          description="Total wealth needed to retire safely"
          color="emerald"
        />
        <Card className="glass-card border-none overflow-hidden relative">
          <div className="absolute top-0 right-0 w-24 h-24 -mr-8 -mt-8 rounded-full blur-3xl opacity-20 bg-cyan-500" />
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="p-2 rounded-lg bg-cyan-500/10">
                <Calendar className="w-6 h-6 text-cyan-400" />
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-baseline">
                  <p className="text-sm text-muted-foreground">FIRE Age</p>
                  <Badge variant="outline" className="text-[10px] h-4 px-1 border-cyan-500/30 text-cyan-400">
                    Target: {inputs.targetFireAge}
                  </Badge>
                </div>
                <h3 className="text-2xl font-bold">
                  {results.fireAge !== -1 ? `${results.fireAge} Years` : "Never"}
                </h3>
              </div>
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              {results.fireAge !== -1 
                ? `${results.yearsToFire} years to reach financial freedom`
                : "Your current plan doesn't reach FIRE. Adjust settings."}
            </p>
            {results.fireAge !== -1 && results.fireAge > (inputs.targetFireAge || 0) && (
              <p className="text-[10px] text-amber-400 mt-1 flex items-center gap-1">
                ⚠️ {results.fireAge - (inputs.targetFireAge || 0)} years behind your target goal
              </p>
            )}
            {results.fireAge !== -1 && results.fireAge <= (inputs.targetFireAge || 0) && (
              <p className="text-[10px] text-emerald-400 mt-1 flex items-center gap-1">
                ✅ On track! You'll reach FIRE {(inputs.targetFireAge || 0) - results.fireAge} years early
              </p>
            )}
          </CardContent>
        </Card>
      </div>

      <Card className="glass-card border-none p-4">
        <CardHeader className="px-2">
          <CardTitle className="text-lg font-semibold flex items-center justify-between">
            Wealth Projection
            <div className="flex gap-4">
              <span className="flex items-center gap-1 text-[10px] text-emerald-400">
                <div className="w-2 h-2 rounded-full bg-emerald-400" /> Wealth
              </span>
              <span className="flex items-center gap-1 text-[10px] text-red-400">
                <div className="w-2 h-2 rounded-full bg-red-400" /> FIRE Point
              </span>
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent className="h-[300px] w-full px-0">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="colorWealth" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#333" />
              <XAxis 
                dataKey="age" 
                stroke="#666" 
                fontSize={12} 
                tickLine={false} 
                axisLine={false}
              />
              <YAxis 
                stroke="#666" 
                fontSize={10} 
                tickLine={false} 
                axisLine={false}
                tickFormatter={(value) => `₹${(value / 100000).toFixed(0)}L`}
              />
              <Tooltip 
                contentStyle={{ backgroundColor: '#18181b', border: 'none', borderRadius: '8px', fontSize: '12px', color: '#fff' }}
                itemStyle={{ color: '#10b981' }}
                formatter={(value: any) => [`₹${value.toLocaleString()}`, 'Total Wealth']}
              />
              <Area 
                type="monotone" 
                dataKey="wealth" 
                stroke="#10b981" 
                fillOpacity={1} 
                fill="url(#colorWealth)" 
                strokeWidth={2}
              />
              {results.fireAge !== -1 && (
                <ReferenceLine 
                  x={results.fireAge} 
                  stroke="#ef4444" 
                  strokeDasharray="3 3"
                  label={{ position: 'top', value: 'FIRE', fill: '#ef4444', fontSize: 10 }} 
                />
              )}
              {(inputs.milestones || []).map((m) => (
                <ReferenceLine
                  key={m.id}
                  x={m.age}
                  stroke="#fbbf24"
                  strokeDasharray="5 5"
                  label={{ 
                    position: 'insideBottomRight', 
                    value: m.name, 
                    fill: '#fbbf24', 
                    fontSize: 8,
                    fontWeight: 'bold'
                  }}
                />
              ))}
            </AreaChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <StatCard
          title="Monthly Freedom Cost"
          value={`₹${Math.round(results.fireNumber / 300).toLocaleString()}`}
          icon={TrendingUp}
          description="Invest this much to secure 1 month of freedom forever"
          color="amber"
        />
        <StatCard
          title="Goal Gap"
          value={inputs.monthlyInvestment >= results.monthlyInvestmentRequired ? "Goal Met" : `₹${(results.monthlyInvestmentRequired - inputs.monthlyInvestment).toLocaleString()}/mo`}
          icon={ShieldCheck}
          description={
            inputs.monthlyInvestment >= results.monthlyInvestmentRequired 
              ? "You're exceeding your savings goal! 🎉" 
              : `Additional investment needed to retire by ${inputs.targetFireAge}`
          }
          color={inputs.monthlyInvestment >= results.monthlyInvestmentRequired ? "emerald" : "violet"}
        />
      </div>

      {/* Wealth at Target Age Analysis */}
      {inputs.targetFireAge && (() => {
        const targetAgeProjection = results.projections.find(p => p.age === inputs.targetFireAge);
        const wealthAtTargetAge = targetAgeProjection?.wealth || 0;
        const requiredAtTargetAge = targetAgeProjection?.requiredFireNumber || results.fireNumber;
        const progressPercentage = Math.min((wealthAtTargetAge / requiredAtTargetAge) * 100, 100);
        
        return (
          <Card className="glass-card border-none p-6 mt-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold flex items-center gap-2">
                <Target className="w-5 h-5 text-cyan-400" />
                Your Wealth at Age {inputs.targetFireAge}
              </h3>
              <Badge className={`${progressPercentage >= 100 ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30' : 'bg-amber-500/20 text-amber-400 border-amber-500/30'}`}>
                {progressPercentage.toFixed(0)}% of Goal
              </Badge>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground">Projected Wealth</p>
                <h4 className="text-2xl font-bold text-emerald-400">₹{(wealthAtTargetAge / 10000000).toFixed(2)} Cr</h4>
                <p className="text-[10px] text-muted-foreground">What you'll have saved</p>
              </div>
              
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground">Required for FIRE</p>
                <h4 className="text-2xl font-bold text-cyan-400">₹{(requiredAtTargetAge / 10000000).toFixed(2)} Cr</h4>
                <p className="text-[10px] text-muted-foreground">What you need to retire</p>
              </div>
              
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground">Surplus / Deficit</p>
                <h4 className={`text-2xl font-bold ${wealthAtTargetAge >= requiredAtTargetAge ? 'text-emerald-400' : 'text-red-400'}`}>
                  {wealthAtTargetAge >= requiredAtTargetAge ? '+' : ''}₹{((wealthAtTargetAge - requiredAtTargetAge) / 10000000).toFixed(2)} Cr
                </h4>
                <p className="text-[10px] text-muted-foreground">
                  {wealthAtTargetAge >= requiredAtTargetAge ? 'Ahead of schedule!' : 'Need to save more'}
                </p>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="mt-4">
              <div className="w-full bg-zinc-800 rounded-full h-2 overflow-hidden">
                <div 
                  className={`h-full transition-all duration-500 ${progressPercentage >= 100 ? 'bg-emerald-500' : 'bg-amber-500'}`}
                  style={{ width: `${progressPercentage}%` }}
                />
              </div>
            </div>
          </Card>
        );
      })()}

      {/* Dreams & Milestones Impact */}
      <div className="mt-8">
        <h2 className="text-xl font-bold flex items-center gap-2 mb-4">
          <Sparkles className="text-amber-400 w-5 h-5" /> The Price of Dreams
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card className="glass-card border-none p-4 flex flex-col justify-between">
            <div>
              <p className="text-xs text-muted-foreground uppercase mb-1">Total Dream Budget</p>
              <h4 className="text-2xl font-bold">₹{((inputs.milestones || []).reduce((acc, m) => acc + m.cost, 0) / 100000).toFixed(0)} Lakh</h4>
            </div>
            <p className="text-[10px] text-muted-foreground mt-2 italic">
              "Buying your time back is the ultimate dream. These goals are milestones on that journey."
            </p>
          </Card>
          <Card className="glass-card border-none p-4">
            <h4 className="text-sm font-semibold mb-2">Upcoming Major Events</h4>
            <div className="space-y-2">
              {(inputs.milestones || []).slice(0, 3).sort((a,b) => a.age - b.age).map(m => (
                <div key={m.id} className="flex justify-between items-center text-xs">
                  <span>{m.name} (Age {m.age})</span>
                  <span className="font-semibold">₹{(m.cost / 100000).toFixed(0)}L</span>
                </div>
              ))}
              {(inputs.milestones || []).length === 0 && <p className="text-[10px] text-muted-foreground">No milestones added yet.</p>}
            </div>
          </Card>
        </div>
      </div>

      {/* FIRE Knowledge Base */}
      <div className="mt-12 space-y-4">
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <ShieldCheck className="text-emerald-400 w-6 h-6" /> FIRE Knowledge Base
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="glass-card border-none p-6 group hover:bg-zinc-800/20 transition-all">
            <div className="flex items-center gap-2 mb-3">
              <Info className="w-5 h-5 text-emerald-400" />
              <h4 className="font-bold text-emerald-400">The 25x Rule</h4>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Standard FIRE suggests you need 25 times your annual expenses. If you spend ₹6 Lakh/year, your FIRE number is ₹1.5 Cr. This assumes you can live off the gains without touching the principal.
            </p>
          </Card>
          <Card className="glass-card border-none p-6 group hover:bg-zinc-800/20 transition-all">
            <div className="flex items-center gap-2 mb-3">
              <Flame className="w-5 h-5 text-cyan-400" />
              <h4 className="font-bold text-cyan-400">4% Rule (SWR)</h4>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              The Safe Withdrawal Rate (SWR) indicates how much you can pull out of your portfolio each year. 4% is considered the safest "gold standard" to ensure your money lasts at least 30 years.
            </p>
          </Card>
          <Card className="glass-card border-none p-6 group hover:bg-zinc-800/20 transition-all">
            <div className="flex items-center gap-2 mb-3">
              <Info className="w-5 h-5 text-violet-400" />
              <h4 className="font-bold text-violet-400">Inflation & Compounding</h4>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              We factor in a {inputs.inflationRate}% inflation rate. This means your future "purchasing power" is protected. Your investment grows at {inputs.expectedReturn}% annually, creating a powerful compounding effect.
            </p>
          </Card>
        </div>
      </div>

      {/* FIRE Strategies Breakdown */}
      <div className="mt-12 space-y-4">
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <Flame className="text-cyan-400 w-6 h-6" /> FIRE Strategies
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="glass-card border-none p-6">
            <Badge className="mb-2 bg-emerald-500/20 text-emerald-400 border-emerald-500/30">Lean FIRE</Badge>
            <h4 className="font-bold mb-2">Minimalist Approach</h4>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Focuses on extreme frugality and minimal living. Lean FIRE proponents aim to retire with a smaller nest egg (usually ₹1 Cr or less) by keeping monthly expenses very low (₹25k - ₹30k). It's the fastest path to freedom for those content with a simple life.
            </p>
          </Card>
          <Card className="glass-card border-none p-6">
            <Badge className="mb-2 bg-violet-500/20 text-violet-400 border-violet-500/30">Fat FIRE</Badge>
            <h4 className="font-bold mb-2">Luxury & Abundance</h4>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Designed for those who want a high-quality lifestyle without ever worrying about costs. Fat FIRE requires a much larger portfolio (₹5 Cr+) to sustain monthly expenses of ₹2 Lakh or more. It takes longer to achieve but offers the ultimate safety net.
            </p>
          </Card>
          <Card className="glass-card border-none p-6 md:col-span-2">
            <Badge className="mb-2 bg-cyan-500/20 text-cyan-400 border-cyan-500/30">Coast FIRE</Badge>
            <h4 className="font-bold mb-2">The Hybrid Method</h4>
            <p className="text-sm text-muted-foreground leading-relaxed">
              The sweet spot: You invest heavily early on until your portfolio is large enough that, even if you never invest another penny, it will grow to your FIRE number by retirement age through compounding. This allows you to "coast" in a low-stress job just to cover current expenses.
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
};
