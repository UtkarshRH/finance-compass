"use client";

import { useFireStore } from "@/store/useFireStore";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { motion } from "framer-motion";

export const FireInputsForm = () => {
  const { inputs, setInputs } = useFireStore();

  const handleSliderChange = (name: string, value: number[]) => {
    setInputs({ [name]: value[0] });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setInputs({ [name]: parseFloat(value) || 0 });
  };

  return (
    <Card className="glass-card border-none">
      <CardHeader>
        <CardTitle className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-cyan-400">
          Your FIRE Settings
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          <div className="flex justify-between">
            <Label className="text-muted-foreground">Current Age</Label>
            <span className="font-bold text-emerald-400">{inputs.currentAge} years</span>
          </div>
          <Slider
            value={[inputs.currentAge]}
            onValueChange={(val) => handleSliderChange("currentAge", val)}
            max={70}
            min={18}
            step={1}
            className="cursor-pointer"
          />
        </div>

        <div className="space-y-4">
          <div className="flex justify-between">
            <Label className="text-muted-foreground">Monthly Expenses (₹)</Label>
            <span className="font-bold text-emerald-400">₹{inputs.monthlyExpenses.toLocaleString()}</span>
          </div>
          <Input
            type="number"
            name="monthlyExpenses"
            value={inputs.monthlyExpenses}
            onChange={handleInputChange}
            className="bg-zinc-900/50 border-zinc-800"
          />
          <Slider
            value={[inputs.monthlyExpenses]}
            onValueChange={(val) => handleSliderChange("monthlyExpenses", val)}
            max={500000}
            min={5000}
            step={1000}
          />
        </div>

        <div className="space-y-4">
          <div className="flex justify-between">
            <Label className="text-muted-foreground">Monthly Investment (₹)</Label>
            <span className="font-bold text-emerald-400">₹{inputs.monthlyInvestment.toLocaleString()}</span>
          </div>
          <Input
            type="number"
            name="monthlyInvestment"
            value={inputs.monthlyInvestment}
            onChange={handleInputChange}
            className="bg-zinc-900/50 border-zinc-800"
          />
          <Slider
            value={[inputs.monthlyInvestment]}
            onValueChange={(val) => handleSliderChange("monthlyInvestment", val)}
            max={500000}
            min={1000}
            step={1000}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label className="text-xs text-muted-foreground">Expected Return (%)</Label>
            <Input
              type="number"
              name="expectedReturn"
              value={inputs.expectedReturn}
              onChange={handleInputChange}
              className="bg-zinc-900/50 border-zinc-800"
            />
          </div>
          <div className="space-y-2">
            <Label className="text-xs text-muted-foreground">Inflation Rate (%)</Label>
            <Input
              type="number"
              name="inflationRate"
              value={inputs.inflationRate}
              onChange={handleInputChange}
              className="bg-zinc-900/50 border-zinc-800"
            />
          </div>
        </div>

        <div className="space-y-4 pt-4 border-t border-zinc-800">
          <div className="flex justify-between">
            <Label className="text-muted-foreground">Target FIRE Age</Label>
            <span className="font-bold text-cyan-400">{inputs.targetFireAge} years</span>
          </div>
          <Slider
            value={[inputs.targetFireAge || 45]}
            onValueChange={(val) => handleSliderChange("targetFireAge", val)}
            max={80}
            min={inputs.currentAge + 1}
            step={1}
            className="cursor-pointer"
          />
          <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Goal Setting</p>
        </div>

        <div className="space-y-4 pt-4 border-t border-zinc-800">
          <Label className="text-muted-foreground flex justify-between items-center">
            Life Milestones & Dreams
            <button 
              onClick={() => {
                const newMilestone = {
                  id: Math.random().toString(36).substr(2, 9),
                  name: 'New Goal',
                  age: inputs.currentAge + 5,
                  cost: 1000000,
                  type: 'One-time' as const
                };
                setInputs({ milestones: [...(inputs.milestones || []), newMilestone] });
              }}
              className="text-[10px] bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20 px-2 py-1 rounded border border-emerald-500/30 transition-colors"
            >
              + Add Goal
            </button>
          </Label>
          <div className="space-y-3">
            {(inputs.milestones || []).map((m) => (
              <div key={m.id} className="p-3 bg-zinc-900/50 rounded-lg border border-zinc-800 space-y-2 group">
                <div className="flex justify-between items-center">
                  <input 
                    value={m.name}
                    onChange={(e) => {
                      const updated = (inputs.milestones || []).map(ms => ms.id === m.id ? { ...ms, name: e.target.value } : ms);
                      setInputs({ milestones: updated });
                    }}
                    className="bg-transparent text-sm font-semibold focus:outline-none w-2/3"
                  />
                  <button 
                    onClick={() => {
                      setInputs({ milestones: (inputs.milestones || []).filter(ms => ms.id !== m.id) });
                    }}
                    className="text-red-500 opacity-0 group-hover:opacity-100 transition-opacity p-1"
                  >
                    ×
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div className="space-y-1">
                    <Label className="text-[10px] text-zinc-500">Planned Age</Label>
                    <input 
                      type="number"
                      value={m.age}
                      onChange={(e) => {
                        const updated = (inputs.milestones || []).map(ms => ms.id === m.id ? { ...ms, age: parseInt(e.target.value) || 0 } : ms);
                        setInputs({ milestones: updated });
                      }}
                      className="bg-zinc-800 rounded px-2 py-1 text-xs w-full outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <Label className="text-[10px] text-zinc-500">Approx Cost (₹)</Label>
                    <input 
                      type="number"
                      value={m.cost}
                      onChange={(e) => {
                        const updated = (inputs.milestones || []).map(ms => ms.id === m.id ? { ...ms, cost: parseInt(e.target.value) || 0 } : ms);
                        setInputs({ milestones: updated });
                      }}
                      className="bg-zinc-800 rounded px-2 py-1 text-xs w-full outline-none"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <Label className="text-muted-foreground">Lifestyle Type</Label>
          <Tabs
            value={inputs.lifestyleType}
            onValueChange={(val) => setInputs({ lifestyleType: val as any })}
            className="w-full"
          >
            <TabsList className="grid grid-cols-3 bg-zinc-900">
              <TabsTrigger value="Lean" className="data-[state=active]:bg-emerald-500">Lean</TabsTrigger>
              <TabsTrigger value="Normal" className="data-[state=active]:bg-emerald-500">Normal</TabsTrigger>
              <TabsTrigger value="Fat" className="data-[state=active]:bg-emerald-500">Fat</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
      </CardContent>
    </Card>
  );
};
