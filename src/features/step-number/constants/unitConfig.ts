export type UnitMode = 'kg' | 'lbs';

export interface UnitConfig {
  label: string;
  min: number;
  max: number;
  suffix: string;
}

export const UNIT_CONFIG: Record<UnitMode, UnitConfig> = {
  'lbs': { label: 'lbs', min: 22, max: 485, suffix: 'lbs' },
  'kg': { label: 'kg', min: 10, max: 200, suffix: 'kg' },
};

export const UNIT_MODES: UnitMode[] = ['lbs', 'kg'];
