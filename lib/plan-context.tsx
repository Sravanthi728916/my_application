import React, { createContext, useContext, useState, useMemo, useCallback, ReactNode } from 'react';
import { FloorPlan, Direction, BHKType, generatePlans } from './vastu-engine';

export interface PlanInput {
  plotLength: number;
  plotWidth: number;
  facing: Direction;
  bhkType: BHKType;
  floors: number;
  photoUri: string | null;
}

interface PlanContextValue {
  input: PlanInput;
  setInput: (input: PlanInput) => void;
  plans: FloorPlan[];
  selectedPlan: FloorPlan | null;
  setSelectedPlan: (plan: FloorPlan | null) => void;
  generateAllPlans: (overrideInput?: PlanInput) => void;
  isGenerated: boolean;
}

const defaultInput: PlanInput = {
  plotLength: 40,
  plotWidth: 30,
  facing: 'North',
  bhkType: '2BHK',
  floors: 1,
  photoUri: null,
};

const PlanContext = createContext<PlanContextValue | null>(null);

export function PlanProvider({ children }: { children: ReactNode }) {
  const [input, setInput] = useState<PlanInput>(defaultInput);
  const [plans, setPlans] = useState<FloorPlan[]>([]);
  const [selectedPlan, setSelectedPlan] = useState<FloorPlan | null>(null);
  const [isGenerated, setIsGenerated] = useState(false);

  const generateAllPlans = useCallback((overrideInput?: PlanInput) => {
    const src = overrideInput || input;
    const generated = generatePlans(
      src.plotLength,
      src.plotWidth,
      src.facing,
      src.bhkType,
      src.floors
    );
    setPlans(generated);
    setSelectedPlan(null);
    setIsGenerated(true);
  }, [input]);

  const value = useMemo(() => ({
    input,
    setInput,
    plans,
    selectedPlan,
    setSelectedPlan,
    generateAllPlans,
    isGenerated,
  }), [input, plans, selectedPlan, isGenerated, generateAllPlans]);

  return (
    <PlanContext.Provider value={value}>
      {children}
    </PlanContext.Provider>
  );
}

export function usePlanContext() {
  const ctx = useContext(PlanContext);
  if (!ctx) throw new Error('usePlanContext must be used within PlanProvider');
  return ctx;
}
