export interface BankerInput {
  numProcesses: number;
  numResources: number;
  available: number[];
  allocation: number[][];
  need: number[][];
}

export interface SafeSequenceResult {
  isSafe: boolean;
  sequence: number[];
  steps: ExecutionStep[];
}

export interface ExecutionStep {
  processId: number;
  availableBefore: number[];
  availableAfter: number[];
  allocation: number[];
  need: number[];
}
