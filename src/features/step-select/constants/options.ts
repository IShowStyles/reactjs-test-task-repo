export interface WizardOption {
  id: string;
  label: string;
  emoji: string;
}

export const WIZARD_OPTIONS: WizardOption[] = [
  { id: 'data-processing', label: 'Data Processing', emoji: '😌' },
  { id: 'report-generation', label: 'Report Generation', emoji: '🤩' },
  { id: 'file-conversion', label: 'File Conversion', emoji: '⚖️' },
  { id: 'batch-analysis', label: 'Batch Analysis', emoji: '💚' },
  { id: 'system-sync', label: 'System Sync', emoji: '😊' },
];
