import { StatCard } from "@/components/StatCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { Line, LineChart, XAxis, YAxis, CartesianGrid } from "recharts";
import { TrendingUp, DollarSign, Target, BarChart3 } from "lucide-react";
import { forecastData, historicalForecast, lossEstimates } from "@/data/mockData";

const FraudForecasting = () => {
  const combined = [...historicalForecast, ...forecastData];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Fraud Forecasting</h1>
        <p className="text-sm text-muted-foreground">Predicted risk trends & loss estimation</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Potential Loss (30 days)" value={lossEstimates.potentialLoss30} icon={DollarSign} iconColor="text-warning" iconBg="bg-warning/10" />
        <StatCard title="Potential Loss (60 days)" value={lossEstimates.potentialLoss60} icon={DollarSign} iconColor="text-orange-500" iconBg="bg-orange-500/10" />
        <StatCard title="Potential Loss (90 days)" value={lossEstimates.potentialLoss90} icon={DollarSign} iconColor="text-destructive" iconBg="bg-destructive/10" />
        <StatCard title="Model Accuracy" value={`${lossEstimates.accuracy}%`} icon={Target} iconColor="text-success" iconBg="bg-success/10" />
      </div>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Risk Trend — Historical & Predicted</CardTitle>
        </CardHeader>
        <CardContent>
          <ChartContainer config={{ predicted: { label: "Predicted", color: "hsl(var(--primary))" }, actual: { label: "Actual", color: "hsl(var(--info))" } }} className="h-[300px] w-full">
            <LineChart data={combined}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
              <XAxis dataKey="month" />
              <YAxis />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Line type="monotone" dataKey="predicted" stroke="hsl(var(--primary))" strokeWidth={2} strokeDasharray="6 3" dot={false} />
              <Line type="monotone" dataKey="actual" stroke="hsl(var(--info))" strokeWidth={2} dot={{ r: 3 }} connectNulls={false} />
            </LineChart>
          </ChartContainer>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card>
          <CardContent className="pt-6 text-center">
            <p className="text-sm text-muted-foreground">Accuracy</p>
            <p className="text-3xl font-bold text-success">{lossEstimates.accuracy}%</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6 text-center">
            <p className="text-sm text-muted-foreground">Precision</p>
            <p className="text-3xl font-bold text-info">{lossEstimates.precision}%</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6 text-center">
            <p className="text-sm text-muted-foreground">Recall</p>
            <p className="text-3xl font-bold text-primary">{lossEstimates.recall}%</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default FraudForecasting;
