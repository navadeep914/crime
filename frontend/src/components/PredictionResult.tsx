import { PredictionResult as PredictionResultType } from "@/services/predictionService";
import { AlertTriangle, MapPin, Clock } from "lucide-react";

interface PredictionResultProps {
  result: PredictionResultType | null;
  isLoading: boolean;
}

const PredictionResult = ({ result, isLoading }: PredictionResultProps) => {
  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="space-y-2">
          <div className="h-5 w-32 rounded bg-muted animate-pulse-subtle" />
          <div className="h-3 w-48 rounded bg-muted animate-pulse-subtle" />
        </div>
        <div className="rounded-lg border border-border bg-secondary/30 p-8 text-center">
          <div className="mx-auto h-10 w-10 rounded-full bg-muted animate-pulse-subtle mb-4" />
          <div className="mx-auto h-8 w-64 rounded bg-muted animate-pulse-subtle mb-3" />
          <div className="mx-auto h-4 w-40 rounded bg-muted animate-pulse-subtle" />
        </div>
        <div className="space-y-3">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="flex items-center gap-3">
              <div className="h-3 w-24 rounded bg-muted animate-pulse-subtle" />
              <div className="flex-1 h-2 rounded-full bg-muted animate-pulse-subtle" />
              <div className="h-3 w-12 rounded bg-muted animate-pulse-subtle" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="mb-4 rounded-full bg-secondary p-4">
          <AlertTriangle className="h-8 w-8 text-muted-foreground" />
        </div>
        <h3 className="text-base font-semibold text-foreground mb-1">
          No Prediction Yet
        </h3>
        <p className="text-sm text-muted-foreground max-w-[260px]">
          Enter incident details on the left and click "Predict" to see the crime category analysis.
        </p>
      </div>
    );
  }

  const maxProb = result.topPredictions[0]?.probability || 1;

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="space-y-1">
        <h2 className="text-lg font-bold tracking-tight text-foreground">
          Prediction Result
        </h2>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Clock className="h-3 w-3" />
          <span className="font-mono">
            {new Date(result.timestamp).toLocaleTimeString()}
          </span>
        </div>
      </div>

      {/* Main Result Card */}
      <div className="rounded-lg border-2 border-accent/30 bg-accent/5 p-6 text-center">
        <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-2">
          Predicted Category
        </p>
        <h3 className="text-2xl font-extrabold text-accent mb-3">
          {result.predictedCategory}
        </h3>
        <div className="inline-flex items-center gap-2 rounded-full bg-secondary px-3 py-1">
          <span className="text-xs font-medium text-muted-foreground">Confidence</span>
          <span className="text-sm font-bold font-mono text-foreground">
            {result.confidence.toFixed(1)}%
          </span>
        </div>
      </div>

      {/* Location Context */}
      <div className="flex items-center gap-2 rounded-md bg-secondary/60 px-3 py-2 text-xs text-muted-foreground">
        <MapPin className="h-3.5 w-3.5 shrink-0" />
        <span>Chicago, IL — District-level prediction based on historical crime data (2017–2026)</span>
      </div>

      {/* Top Predictions */}
      <div className="space-y-1">
        <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">
          Top 5 Predictions
        </p>
        <div className="space-y-2.5">
          {result.topPredictions.map((pred, index) => (
            <div key={pred.category} className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span className={`font-medium ${index === 0 ? "text-accent font-semibold" : "text-foreground"}`}>
                  {pred.category}
                </span>
                <span className="font-mono font-semibold text-muted-foreground">
                  {(pred.probability * 100).toFixed(1)}%
                </span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-secondary overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${
                    index === 0 ? "bg-accent" : "bg-primary/40"
                  }`}
                  style={{ width: `${(pred.probability / maxProb) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PredictionResult;
