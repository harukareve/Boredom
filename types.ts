export enum ModuleType {
  MICRO_LUMINOSITY = 'MICRO_LUMINOSITY',
  GRAVITY_LAUNCH = 'GRAVITY_LAUNCH',
  CHAOS_DECOMPOSITION = 'CHAOS_DECOMPOSITION'
}

export interface DecompositionResult {
  analysis: string;
  step1: string;
  step2: string;
}

export enum BreathingPhase {
  INHALE = 'Inhale',
  HOLD = 'Hold',
  EXHALE = 'Exhale'
}

export interface TaskState {
  status: 'idle' | 'loading' | 'generated' | 'completed';
  task: string | null;
}