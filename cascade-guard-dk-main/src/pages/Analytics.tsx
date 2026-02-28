import { StatCard } from "@/components/StatCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { Bar, BarChart, XAxis, YAxis, CartesianGrid } from "recharts";
import { BarChart3, Target, Clock, DollarSign } from "lucide-react";
import { analyticsData, monthlyDetections, auditTrail } from "@/data/mockData";

const Analytics = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Analytics</h1>
        <p className="text-sm text-muted-foreground">Detection performance & system metrics</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Detection Accuracy" value={`${analyticsData.detectionAccuracy}%`} icon={Target} iconColor="text-success" iconBg="bg-success/10" />
        <StatCard title="False Positive Rate" value={`${analyticsData.falsePositiveRate}%`} icon={BarChart3} iconColor="text-warning" iconBg="bg-warning/10" />
        <StatCard title="Avg Processing Time" value={analyticsData.avgProcessingTime} icon={Clock} />
        <StatCard title="Total Saved" value={analyticsData.totalSaved} icon={DollarSign} iconColor="text-primary" iconBg="bg-primary/10" />
      </div>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Monthly Detection Performance</CardTitle>
        </CardHeader>
        <CardContent>
          <ChartContainer config={{ detected: { label: "Detected", color: "hsl(var(--primary))" }, falsePositive: { label: "False Positive", color: "hsl(var(--warning))" } }} className="h-[250px] w-full">
            <BarChart data={monthlyDetections}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
              <XAxis dataKey="month" />
              <YAxis />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Bar dataKey="detected" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
              <Bar dataKey="falsePositive" fill="hsl(var(--warning))" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ChartContainer>
        </CardContent>
      </Card>
    </div>
  );
};

export default Analytics;
