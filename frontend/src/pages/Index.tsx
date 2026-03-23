import { useState, useMemo } from "react";
import CrimeForm from "@/components/CrimeForm";
import PredictionResult from "@/components/PredictionResult";
import KpiCards from "@/components/KpiCards";
import CrimeCharts from "@/components/CrimeCharts";
import {
  CrimeInput,
  PredictionResult as PredictionResultType,
  predictCrime,
} from "@/services/predictionService";
import { generateStats } from "@/services/statsService";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Shield, BarChart3, Crosshair, History } from "lucide-react";
import ChatBot from "@/components/ChatBot";

const Index = () => {
  const [result, setResult] = useState<PredictionResultType | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [history, setHistory] = useState<PredictionResultType[]>([]);
  const stats = useMemo(() => generateStats(), []);

  const handleSubmit = async (input: CrimeInput) => {
    setIsLoading(true);
    try {
      const prediction = await predictCrime(input);
      setResult(prediction);
      setHistory((prev) => [prediction, ...prev].slice(0, 10));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card sticky top-0 z-50">
        <div className="container flex h-14 items-center gap-3 px-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <Shield className="h-4 w-4 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-sm font-extrabold tracking-tight text-foreground leading-none">
                ChicagoCrime IQ
              </h1>
              <p className="text-[10px] font-medium uppercase tracking-[0.15em] text-muted-foreground">
                Crime Category Prediction & Analytics
              </p>
            </div>
          </div>
          <div className="ml-auto flex items-center gap-3">
            <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-secondary px-2.5 py-1 text-[10px] font-semibold text-muted-foreground font-mono">
              Dataset: 45,500 records
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-2.5 py-1 text-[10px] font-semibold text-primary">
              <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
              Model Active
            </span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container px-4 py-5">
        {/* KPI Cards */}
        <div className="mb-5">
          <KpiCards
            totalIncidents={stats.totalIncidents}
            arrestRate={stats.arrestRate}
            domesticRate={stats.domesticRate}
            avgPerDay={stats.avgPerDay}
          />
        </div>

        {/* Tabs */}
        <Tabs defaultValue="predict" className="space-y-4">
          <TabsList className="bg-card border border-border h-9">
            <TabsTrigger value="predict" className="text-xs gap-1.5 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              <Crosshair className="h-3 w-3" />
              Predict
            </TabsTrigger>
            <TabsTrigger value="analytics" className="text-xs gap-1.5 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              <BarChart3 className="h-3 w-3" />
              Analytics
            </TabsTrigger>
            <TabsTrigger value="history" className="text-xs gap-1.5 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              <History className="h-3 w-3" />
              History
              {history.length > 0 && (
                <span className="ml-1 inline-flex h-4 w-4 items-center justify-center rounded-full bg-accent text-[9px] font-bold text-accent-foreground">
                  {history.length}
                </span>
              )}
            </TabsTrigger>
          </TabsList>

          {/* Predict Tab */}
          <TabsContent value="predict" className="mt-0">
            <div className="grid gap-5 lg:grid-cols-2">
              <div className="rounded-lg border border-border bg-card p-5 shadow-sm">
                <CrimeForm onSubmit={handleSubmit} isLoading={isLoading} />
              </div>
              <div className="rounded-lg border border-border bg-card p-5 shadow-sm lg:sticky lg:top-20 lg:self-start">
                <PredictionResult result={result} isLoading={isLoading} />
              </div>
            </div>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics" className="mt-0">
            <CrimeCharts stats={stats} />
          </TabsContent>

          {/* History Tab */}
          <TabsContent value="history" className="mt-0">
            <div className="rounded-lg border border-border bg-card p-5 shadow-sm">
              {history.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <History className="h-8 w-8 text-muted-foreground mb-3" />
                  <h3 className="text-sm font-semibold text-foreground mb-1">No Predictions Yet</h3>
                  <p className="text-xs text-muted-foreground">
                    Your prediction history will appear here after you make your first prediction.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  <h3 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                    Recent Predictions ({history.length})
                  </h3>
                  <div className="divide-y divide-border">
                    {history.map((item, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between py-3 first:pt-0 last:pb-0"
                      >
                        <div className="flex items-center gap-3">
                          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-secondary text-[10px] font-bold text-muted-foreground font-mono">
                            {index + 1}
                          </span>
                          <div>
                            <p className="text-sm font-semibold text-accent">
                              {item.predictedCategory}
                            </p>
                            <p className="text-[10px] text-muted-foreground font-mono">
                              {new Date(item.timestamp).toLocaleString()}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <span className="text-sm font-bold font-mono text-foreground">
                            {item.confidence.toFixed(1)}%
                          </span>
                          <p className="text-[10px] text-muted-foreground">confidence</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-card mt-8">
        <div className="container flex items-center justify-between px-4 py-3">
          <p className="text-[10px] text-muted-foreground">
            Chicago Crime Dataset (2017–2026) · 29 Crime Categories · 23 Districts
          </p>
          <p className="text-[10px] text-muted-foreground font-mono">
            v3.0 — ML Prediction Engine
          </p>
        </div>
      </footer>

      {/* Floating ChatBot */}
      <ChatBot />
    </div>
  );
};

export default Index;
