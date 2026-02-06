export interface Milestone {
  id: string;
  name: string;
  age: number;
  cost: number;
  type: 'One-time' | 'Recurring';
}

export interface FireInputs {
  currentAge: number;
  monthlyExpenses: number;
  monthlyInvestment: number;
  expectedReturn: number;
  inflationRate: number;
  lifestyleType: 'Lean' | 'Normal' | 'Fat';
  targetFireAge?: number;
  milestones: Milestone[];
}

export interface YearProjection {
  year: number;
  age: number;
  wealth: number;
  expenses: number;
  requiredFireNumber: number;
  isFireReached: boolean;
}

export interface FireResults {
  fireNumber: number;
  fireAge: number;
  yearsToFire: number;
  projections: YearProjection[];
  monthlyInvestmentRequired: number;
}

export const calculateFIRE = (inputs: FireInputs): FireResults => {
  const {
    currentAge,
    monthlyExpenses,
    monthlyInvestment,
    expectedReturn,
    inflationRate,
    lifestyleType,
    targetFireAge,
  } = inputs;

  let multiplier = 1;
  if (lifestyleType === 'Lean') multiplier = 0.8;
  if (lifestyleType === 'Fat') multiplier = 1.8;

  const initialAnnualExpenses = monthlyExpenses * 12 * multiplier;
  const annualInvestment = monthlyInvestment * 12;
  const returnRate = expectedReturn / 100;
  const inflation = inflationRate / 100;

  let currentWealth = 0;
  let currentYearExpenses = initialAnnualExpenses;
  const projections: YearProjection[] = [];
  let fireAge = -1;

  for (let age = currentAge; age <= 100; age++) {
    const year = age - currentAge;
    const fireNumberForYear = currentYearExpenses * 25;
    const isFireReached = currentWealth >= fireNumberForYear;

    if (isFireReached && fireAge === -1) {
      fireAge = age;
    }

    projections.push({
      year,
      age,
      wealth: Math.round(currentWealth),
      expenses: Math.round(currentYearExpenses),
      requiredFireNumber: Math.round(fireNumberForYear),
      isFireReached,
    });

    // Handle Milestones
    let milestoneCostForYear = 0;
    (inputs.milestones || []).forEach(m => {
      if (m.type === 'One-time' && m.age === age) {
        milestoneCostForYear += m.cost;
      } else if (m.type === 'Recurring' && age >= m.age) {
        // Recurring costs also inflate? For MVP let's assume yes or provided cost is real-time
        milestoneCostForYear += m.cost;
      }
    });

    // Wealth Growth: (Wealth + Investment - MilestoneCosts) * Return
    // Subtracting milestone cost from the investment/wealth for that year
    currentWealth = (currentWealth + annualInvestment - milestoneCostForYear) * (1 + returnRate);
    
    // Ensure wealth doesn't go below 0 (though ideally users should plan for it)
    if (currentWealth < 0) currentWealth = 0;

    currentYearExpenses = currentYearExpenses * (1 + inflation);
  }

  const fireNumber = initialAnnualExpenses * 25;
  const yearsToFire = fireAge !== -1 ? fireAge - currentAge : -1;

  // Calculate required investment if targetFireAge is provided
  let monthlyInvestmentRequired = monthlyInvestment;
  if (targetFireAge && targetFireAge > currentAge) {
    const years = targetFireAge - currentAge;
    const targetAnnualExpenses = initialAnnualExpenses * Math.pow(1 + inflation, years);
    const targetFireNumber = targetAnnualExpenses * 25;
    
    // Using formula for Future Value of Annuity: FV = PMT * [((1+r)^n - 1) / r] * (1+r)
    // We want FV = targetFireNumber
    // PMT = targetFireNumber / ([((1+r)^n - 1) / r] * (1+r))
    const r = returnRate;
    const n = years;
    const denominator = ((Math.pow(1 + r, n) - 1) / r) * (1 + r);
    const requiredAnnual = targetFireNumber / denominator;
    monthlyInvestmentRequired = Math.round(requiredAnnual / 12);
  }

  return {
    fireNumber,
    fireAge,
    yearsToFire,
    projections,
    monthlyInvestmentRequired,
  };
};
