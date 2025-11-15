import { BankerInput, SafeSequenceResult, ExecutionStep } from "@/types/banker";

function canExecute(need: number[], available: number[]): boolean {
  return need.every((val, idx) => val <= available[idx]);
}

export function findSafeSequence(input: BankerInput): SafeSequenceResult {
  const { numProcesses, numResources, available, allocation, need } = input;
  
  const executed = new Set<number>();
  const sequence: number[] = [];
  const steps: ExecutionStep[] = [];
  const currentAvailable = [...available];

  while (executed.size < numProcesses) {
    let foundProcess = false;

    for (let i = 0; i < numProcesses; i++) {
      if (executed.has(i)) continue;

      if (canExecute(need[i], currentAvailable)) {
        const availableBefore = [...currentAvailable];
        
        // Add allocated resources back to available
        for (let j = 0; j < numResources; j++) {
          currentAvailable[j] += allocation[i][j];
        }

        steps.push({
          processId: i,
          availableBefore,
          availableAfter: [...currentAvailable],
          allocation: [...allocation[i]],
          need: [...need[i]],
        });

        sequence.push(i);
        executed.add(i);
        foundProcess = true;
        break;
      }
    }

    if (!foundProcess) {
      return {
        isSafe: false,
        sequence: [],
        steps: [],
      };
    }
  }

  return {
    isSafe: true,
    sequence,
    steps,
  };
}
