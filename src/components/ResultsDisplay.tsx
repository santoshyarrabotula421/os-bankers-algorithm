import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { SafeSequenceResult } from "@/types/banker";
import { CheckCircle2, XCircle, ArrowLeft, RotateCcw } from "lucide-react";

interface ResultsDisplayProps {
  result: SafeSequenceResult;
  onBack: () => void;
  onReset: () => void;
}

export const ResultsDisplay = ({ result, onBack, onReset }: ResultsDisplayProps) => {
  return (
    <div className="space-y-6">
      <Card className="p-8 shadow-lg">
        <div className="text-center mb-6">
          {result.isSafe ? (
            <>
              <CheckCircle2 className="w-16 h-16 text-success mx-auto mb-4" />
              <h2 className="text-3xl font-bold text-foreground mb-2">Safe State Found!</h2>
              <p className="text-muted-foreground">
                The system can execute all processes without deadlock
              </p>
            </>
          ) : (
            <>
              <XCircle className="w-16 h-16 text-destructive mx-auto mb-4" />
              <h2 className="text-3xl font-bold text-foreground mb-2">Unsafe State</h2>
              <p className="text-muted-foreground">
                No safe sequence exists - potential deadlock detected
              </p>
            </>
          )}
        </div>

        {result.isSafe && (
          <>
            <div className="bg-muted rounded-lg p-6 mb-6">
              <h3 className="text-xl font-semibold mb-4">Safe Sequence</h3>
              <div className="flex flex-wrap gap-3 justify-center">
                {result.sequence.map((processId, index) => (
                  <div key={index} className="flex items-center">
                    <div className="bg-primary text-primary-foreground px-6 py-3 rounded-lg font-bold text-lg">
                      P{processId}
                    </div>
                    {index < result.sequence.length - 1 && (
                      <span className="mx-3 text-2xl text-muted-foreground">→</span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-semibold">Execution Steps</h3>
              {result.steps.map((step, index) => (
                <Card key={index} className="p-4 bg-card/50">
                  <div className="flex items-start gap-4">
                    <div className="bg-primary text-primary-foreground w-8 h-8 rounded-full flex items-center justify-center font-bold flex-shrink-0">
                      {index + 1}
                    </div>
                    <div className="flex-1 space-y-2">
                      <p className="font-semibold">
                        Execute Process P{step.processId}
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
                        <div>
                          <span className="text-muted-foreground">Need:</span>
                          <span className="ml-2 font-mono">[{step.need.join(", ")}]</span>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Allocation:</span>
                          <span className="ml-2 font-mono">[{step.allocation.join(", ")}]</span>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Available After:</span>
                          <span className="ml-2 font-mono">[{step.availableAfter.join(", ")}]</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </>
        )}

        <div className="flex gap-3 mt-8">
          <Button onClick={onBack} variant="outline" size="lg" className="flex-1">
            <ArrowLeft className="mr-2 w-5 h-5" />
            Modify Inputs
          </Button>
          <Button onClick={onReset} variant="secondary" size="lg" className="flex-1">
            <RotateCcw className="mr-2 w-5 h-5" />
            Start Over
          </Button>
        </div>
      </Card>
    </div>
  );
};
