import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";

interface ProcessResourceInputProps {
  numProcesses: number;
  numResources: number;
  onNumProcessesChange: (value: number) => void;
  onNumResourcesChange: (value: number) => void;
  onNext: () => void;
}

export const ProcessResourceInput = ({
  numProcesses,
  numResources,
  onNumProcessesChange,
  onNumResourcesChange,
  onNext,
}: ProcessResourceInputProps) => {
  const canProceed = numProcesses > 0 && numResources > 0 && numProcesses <= 10 && numResources <= 10;

  return (
    <Card className="p-8 shadow-lg">
      <h2 className="text-2xl font-bold mb-6 text-foreground">System Configuration</h2>
      <div className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="processes" className="text-base font-semibold">
            Number of Processes
          </Label>
          <Input
            id="processes"
            type="number"
            min="1"
            max="10"
            value={numProcesses || ""}
            onChange={(e) => onNumProcessesChange(parseInt(e.target.value) || 0)}
            placeholder="Enter number of processes (1-10)"
            className="text-lg"
          />
          <p className="text-sm text-muted-foreground">Maximum 10 processes</p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="resources" className="text-base font-semibold">
            Number of Resource Types
          </Label>
          <Input
            id="resources"
            type="number"
            min="1"
            max="10"
            value={numResources || ""}
            onChange={(e) => onNumResourcesChange(parseInt(e.target.value) || 0)}
            placeholder="Enter number of resource types (1-10)"
            className="text-lg"
          />
          <p className="text-sm text-muted-foreground">Maximum 10 resource types</p>
        </div>

        <Button
          onClick={onNext}
          disabled={!canProceed}
          className="w-full mt-6"
          size="lg"
        >
          Continue
          <ArrowRight className="ml-2 w-5 h-5" />
        </Button>
      </div>
    </Card>
  );
};
