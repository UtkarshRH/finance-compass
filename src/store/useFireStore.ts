import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { FireInputs, FireResults, calculateFIRE } from '@/lib/fire-logic';

interface FireStore {
  inputs: FireInputs;
  results: FireResults;
  setInputs: (inputs: Partial<FireInputs>) => void;
  resetInputs: () => void;
}

const initialInputs: FireInputs = {
  currentAge: 25,
  monthlyExpenses: 50000,
  monthlyInvestment: 20000,
  expectedReturn: 12,
  inflationRate: 6,
  lifestyleType: 'Normal',
  targetFireAge: 45,
  milestones: [
    { id: '1', name: 'Dream Car', age: 28, cost: 1500000, type: 'One-time' },
    { id: '2', name: 'Luxury House', age: 35, cost: 8000000, type: 'One-time' },
  ],
};

export const useFireStore = create<FireStore>()(
  persist(
    (set, get) => ({
      inputs: initialInputs,
      results: calculateFIRE(initialInputs),
      setInputs: (newInputs) => {
        const updatedInputs = { ...get().inputs, ...newInputs };
        set({
          inputs: updatedInputs,
          results: calculateFIRE(updatedInputs),
        });
      },
      resetInputs: () => {
        set({
          inputs: initialInputs,
          results: calculateFIRE(initialInputs),
        });
      },
    }),
    {
      name: 'fire-compass-storage',
    }
  )
);
