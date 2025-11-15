import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { ArrowRight, ArrowLeft } from "lucide-react";

interface MatrixInputProps {
  title: string;
  description: string;
  numProcesses: number;
  numResources: number;
  matrix: number[][];
  onMatrixChange: (processIndex: number, resourceIndex: number, value: number) => void;
  onNext: () => void;
  onBack: () => void;
}

export const MatrixInput = ({
  title,
  description,
  numProcesses,
  numResources,
  matrix,
  onMatrixChange,
  onNext,
  onBack,
}: MatrixInputProps) => {
  const canProceed = matrix.every((row) => row.every((val) => val >= 0));

  return (
    <Card className="p-8 shadow-lg">
      <h2 className="text-2xl font-bold mb-2 text-foreground">{title}</h2>
      <p className="text-muted-foreground mb-6">{description}</p>

      <div className="overflow-x-auto mb-6">
        <table className="w-full border-collapse">
          <thead>
            <tr>
              <th className="p-2 text-left font-semibold border-b-2 border-border">Process</th>
              {Array.from({ length: numResources }, (_, i) => (
                <th key={i} className="p-2 text-center font-semibold border-b-2 border-border">
                  R{i}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: numProcesses }, (_, pIdx) => (
              <tr key={pIdx} className="border-b border-border hover:bg-muted/50 transition-colors">
                <td className="p-2 font-semibold">P{pIdx}</td>
                {Array.from({ length: numResources }, (_, rIdx) => (
                  <td key={rIdx} className="p-2">
                    <Input
                      type="number"
                      min="0"
                      value={matrix[pIdx]?.[rIdx] ?? ""}
                      onChange={(e) =>
                        onMatrixChange(pIdx, rIdx, parseInt(e.target.value) || 0)
                      }
                      placeholder="0"
                      className="text-center"
                    />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex gap-3">
        <Button onClick={onBack} variant="outline" size="lg" className="flex-1">
          <ArrowLeft className="mr-2 w-5 h-5" />
          Back
        </Button>
        <Button onClick={onNext} disabled={!canProceed} size="lg" className="flex-1">
          Continue
          <ArrowRight className="ml-2 w-5 h-5" />
        </Button>
      </div>
    </Card>
  );
};
