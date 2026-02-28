import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { riskComponents } from "@/data/mockData";

const RiskScoring = () => {
  const [weights, setWeights] = useState(riskComponents.map((c) => c.weight * 100));
  const [searchEntity, setSearchEntity] = useState("");

  const finalScore = riskComponents.reduce((sum, c, i) => sum + c.score * (weights[i] / 100), 0);
  const gaugeColor = finalScore >= 70 ? "text-destructive" : finalScore >= 40 ? "text-yellow-600" : "text-success";

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Risk Scoring Engine</h1>
        <p className="text-sm text-muted-foreground">Composite risk score with configurable weights — pre-disbursement decision engine</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Gauge */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Final Risk Score</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col items-center py-6">
            <div className="relative h-32 w-32">
              <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
                <circle cx="50" cy="50" r="40" fill="none" stroke="hsl(var(--muted))" strokeWidth="8" />
                <circle cx="50" cy="50" r="40" fill="none" stroke={finalScore >= 70 ? "hsl(0, 72%, 51%)" : finalScore >= 40 ? "hsl(38, 92%, 50%)" : "hsl(142, 71%, 45%)"} strokeWidth="8" strokeDasharray={`${finalScore * 2.51} 251`} strokeLinecap="round" />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className={`text-3xl font-bold ${gaugeColor}`}>{Math.round(finalScore)}</span>
              </div>
            </div>
            <p className="text-sm text-muted-foreground mt-2">out of 100</p>
            <div className="mt-3 text-center">
              <p className="text-xs font-medium">
                {finalScore >= 75 ? '⛔ BLOCK — Do not disburse' : finalScore >= 50 ? '⚠ HOLD — Manual review required' : finalScore >= 30 ? '🔍 MONITOR — Enhanced surveillance' : '✅ CLEAR — Safe to disburse'}
              </p>
            </div>
            <Input placeholder="Search entity..." value={searchEntity} onChange={(e) => setSearchEntity(e.target.value)} className="mt-4 max-w-[200px]" />
          </CardContent>
        </Card>

        {/* Component Scores */}
        <Card className="lg:col-span-2">
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Risk Components (7 Dimensions)</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {riskComponents.map((comp, i) => (
              <div key={comp.name} className="space-y-1">
                <div className="flex justify-between text-sm">
                  <div>
                    <span className="font-medium">{comp.name}</span>
                    <span className="text-xs text-muted-foreground ml-2">{comp.description}</span>
                  </div>
                  <span className="font-mono font-bold shrink-0 ml-2">{comp.score}/100 (w: {weights[i].toFixed(0)}%)</span>
                </div>
                <Progress value={comp.score} className="h-2" />
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Threshold Config */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Weight Configuration</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {riskComponents.map((comp, i) => (
            <div key={comp.name} className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>{comp.name}</span>
                <span className="font-mono">{weights[i].toFixed(0)}%</span>
              </div>
              <Slider
                value={[weights[i]]}
                onValueChange={([v]) => {
                  const next = [...weights];
                  next[i] = v;
                  setWeights(next);
                }}
                max={100}
                step={1}
              />
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Risk Score Formula */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Pre-Disbursement Decision Logic</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="bg-muted/50 rounded-lg p-4 text-sm space-y-2">
            <p className="font-mono text-primary font-bold">Final Score = Σ (Component_Score × Weight)</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3 text-xs">
              <div className="p-2 bg-destructive/10 rounded border border-destructive/20">
                <span className="font-bold text-destructive">Score ≥ 75:</span> BLOCK — Auto-reject financing
              </div>
              <div className="p-2 bg-warning/10 rounded border border-warning/20">
                <span className="font-bold text-yellow-700">Score 50–74:</span> HOLD — Requires manual review
              </div>
              <div className="p-2 bg-info/10 rounded border border-info/20">
                <span className="font-bold text-info">Score 30–49:</span> MONITOR — Enhanced surveillance
              </div>
              <div className="p-2 bg-success/10 rounded border border-success/20">
                <span className="font-bold text-success">Score &lt; 30:</span> CLEAR — Approved for disbursement
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default RiskScoring;
