import { useState } from 'react';
import { UNIT_CONFIG } from '../constants/unitConfig';
import type { UnitMode } from '../constants/unitConfig';

export interface UseStepNumberResult {
  value: number;
  unit: UnitMode;
  min: number;
  max: number;
  suffix: string;
  isEmpty: boolean;
  isInRange: boolean;
  isValid: boolean;
  onChange: (v: number) => void;
  onUnitChange: (u: UnitMode) => void;
}

export function useStepNumber(initial = 0, initialUnit: UnitMode = 'lbs'): UseStepNumberResult {
  const [value, setValue] = useState(initial);
  const [unit, setUnit] = useState<UnitMode>(initialUnit);

  const { min, max, suffix } = UNIT_CONFIG[unit];
  const isEmpty = value === 0;
  const isInRange = value >= min && value <= max;
  const isValid = !isEmpty && isInRange;

  return { value, unit, min, max, suffix, isEmpty, isInRange, isValid, onChange: setValue, onUnitChange: setUnit };
}
