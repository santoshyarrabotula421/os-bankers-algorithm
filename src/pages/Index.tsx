import { useState } from "react";
import { StepIndicator } from "@/components/StepIndicator";
import { ProcessResourceInput } from "@/components/ProcessResourceInput";
import { AvailableResourcesInput } from "@/components/AvailableResourcesInput";
import { MatrixInput } from "@/components/MatrixInput";
import { ResultsDisplay } from "@/components/ResultsDisplay";
import { findSafeSequence } from "@/utils/bankerAlgorithm";
import { SafeSequenceResult } from "@/types/banker";
import { Shield } from "lucide-react";

const Index = () => {
  const [step, setStep] = useState(1);
  const [numProcesses, setNumProcesses] = useState(0);
  const [numResources, setNumResources] = useState(0);
  const [available, setAvailable] = useState<number[]>([]);
  const [allocation, setAllocation] = useState<number[][]>([]);
  const [need, setNeed] = useState<number[][]>([]);
  const [result, setResult] = useState<SafeSequenceResult | null>(null);

  const initializeArrays = (processes: number, resources: number) => {
    setAvailable(Array(resources).fill(0));
    setAllocation(Array(processes).fill(null).map(() => Array(resources).fill(0)));
    setNeed(Array(processes).fill(null).map(() => Array(resources).fill(0)));
  };

  const handleNumProcessesChange = (value: number) => {
    setNumProcesses(value);
    if (value > 0 && numResources > 0) {
      initializeArrays(value, numResources);
    }
  };

  const handleNumResourcesChange = (value: number) => {
    setNumResources(value);
    if (numProcesses > 0 && value > 0) {
      initializeArrays(numProcesses, value);
    }
  };

  const handleAvailableChange = (index: number, value: number) => {
    const newAvailable = [...available];
    newAvailable[index] = value;
    setAvailable(newAvailable);
  };

  const handleAllocationChange = (pIdx: number, rIdx: number, value: number) => {
    const newAllocation = allocation.map(row => [...row]);
    newAllocation[pIdx][rIdx] = value;
    setAllocation(newAllocation);
  };

  const handleNeedChange = (pIdx: number, rIdx: number, value: number) => {
    const newNeed = need.map(row => [...row]);
    newNeed[pIdx][rIdx] = value;
    setNeed(newNeed);
  };

  const handleCalculate = () => {
    const result = findSafeSequence({
      numProcesses,
      numResources,
      available,
      allocation,
      need,
    });
    setResult(result);
    setStep(5);
  };

  const handleReset = () => {
    setStep(1);
    setNumProcesses(0);
    setNumResources(0);
    setAvailable([]);
    setAllocation([]);
    setNeed([]);
    setResult(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted">
      <div className="container max-w-5xl mx-auto px-4 py-8">
        <header className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Shield className="w-12 h-12 text-primary" />
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Banker's Algorithm
            </h1>
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Deadlock avoidance simulator for operating systems resource allocation
          </p>
        </header>

        <StepIndicator currentStep={step} totalSteps={5} />

        <div className="mt-8">
          {step === 1 && (
            <ProcessResourceInput
              numProcesses={numProcesses}
              numResources={numResources}
              onNumProcessesChange={handleNumProcessesChange}
              onNumResourcesChange={handleNumResourcesChange}
              onNext={() => setStep(2)}
            />
          )}

          {step === 2 && (
            <AvailableResourcesInput
              numResources={numResources}
              available={available}
              onAvailableChange={handleAvailableChange}
              onNext={() => setStep(3)}
              onBack={() => setStep(1)}
            />
          )}

          {step === 3 && (
            <MatrixInput
              title="Allocation Matrix"
              description="Enter the number of resources currently allocated to each process"
              numProcesses={numProcesses}
              numResources={numResources}
              matrix={allocation}
              onMatrixChange={handleAllocationChange}
              onNext={() => setStep(4)}
              onBack={() => setStep(2)}
            />
          )}

          {step === 4 && (
            <MatrixInput
              title="Need Matrix"
              description="Enter the remaining resource needs for each process to complete execution"
              numProcesses={numProcesses}
              numResources={numResources}
              matrix={need}
              onMatrixChange={handleNeedChange}
              onNext={handleCalculate}
              onBack={() => setStep(3)}
            />
          )}

          {step === 5 && result && (
            <ResultsDisplay
              result={result}
              onBack={() => setStep(4)}
              onReset={handleReset}
            />
          )}
        </div>

        <footer className="text-center mt-12 text-sm text-muted-foreground">
          <p>Educational tool for understanding resource allocation and deadlock avoidance</p>
        </footer>
      </div>
    </div>
  );
};

export default Index;
