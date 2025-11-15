import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { ArrowRight, ArrowLeft } from "lucide-react";

interface AvailableResourcesInputProps {
  numResources: number;
  available: number[];
  onAvailableChange: (index: number, value: number) => void;
  onNext: () => void;
  onBack: () => void;
}

export const AvailableResourcesInput = ({
  numResources,
  available,
  onAvailableChange,
  onNext,
  onBack,
}: AvailableResourcesInputProps) => {
  const canProceed = available.every((val) => val >= 0);

  return (
    <Card className="p-8 shadow-lg">
      <h2 className="text-2xl font-bold mb-6 text-foreground">Available Resources</h2>
      <p className="text-muted-foreground mb-6">
        Enter the number of available instances for each resource type
      </p>
      
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 mb-6">
        {Array.from({ length: numResources }, (_, i) => (
          <div key={i} className="space-y-2">
            <Label htmlFor={`resource-${i}`} className="font-semibold">
              R{i}
            </Label>
            <Input
              id={`resource-${i}`}
              type="number"
              min="0"
              value={available[i] ?? ""}
              onChange={(e) => onAvailableChange(i, parseInt(e.target.value) || 0)}
              placeholder="0"
            />
          </div>
        ))}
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
