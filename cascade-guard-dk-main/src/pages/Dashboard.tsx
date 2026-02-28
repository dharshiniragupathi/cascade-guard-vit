import { StatCard } from "@/components/StatCard";
import { RiskBadge } from "@/components/RiskBadge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { Area, AreaChart, Bar, BarChart, Cell, Pie, PieChart, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts";
import { FileText, AlertTriangle, Gauge, ShieldBan } from "lucide-react";
import { dashboardStats, invoiceTrendData, riskDistribution, tierExposureData, recentAlerts } from "@/data/mockData";

const Dashboard = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="text-sm text-muted-foreground">
          Multi-Tier SCF Fraud Detection — {new Date().toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
        </p>
        <p className="text-xs text-muted-foreground mt-0.5">Monitoring: Manufacturer → Distributor → Logistics → Wholesaler → Retailer</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Invoices Monitored" value={dashboardStats.totalInvoices} trend={dashboardStats.invoiceTrend} icon={FileText} iconColor="text-primary" iconBg="bg-primary/10" />
        <StatCard title="Active Alerts" value={dashboardStats.activeAlerts} trend={dashboardStats.alertTrend} trendUp icon={AlertTriangle} iconColor="text-warning" iconBg="bg-warning/10" />
        <StatCard title="Avg Risk Score" value={dashboardStats.avgRiskScore} trend={dashboardStats.riskTrend} trendUp={false} icon={Gauge} iconColor="text-info" iconBg="bg-info/10" />
        <StatCard title="Blocked Transactions" value={dashboardStats.blockedTransactions} trend={dashboardStats.blockedTrend} trendUp icon={ShieldBan} iconColor="text-destructive" iconBg="bg-destructive/10" />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Invoice Trend */}
        <Card className="lg:col-span-2">
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Invoice Submission Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer config={{ invoices: { label: "Invoices", color: "hsl(var(--primary))" }, flagged: { label: "Flagged", color: "hsl(var(--destructive))" } }} className="h-[250px] w-full">
              <AreaChart data={invoiceTrendData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                <XAxis dataKey="month" className="text-xs" />
                <YAxis className="text-xs" />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Area type="monotone" dataKey="invoices" stroke="hsl(var(--primary))" fill="hsl(var(--primary))" fillOpacity={0.15} strokeWidth={2} />
                <Area type="monotone" dataKey="flagged" stroke="hsl(var(--destructive))" fill="hsl(var(--destructive))" fillOpacity={0.1} strokeWidth={2} />
              </AreaChart>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Risk Distribution */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Risk Distribution</CardTitle>
          </CardHeader>
          <CardContent className="flex items-center justify-center">
            <ChartContainer config={{ low: { label: "Low", color: "hsl(142,71%,45%)" }, medium: { label: "Medium", color: "hsl(38,92%,50%)" }, high: { label: "High", color: "hsl(25,95%,53%)" }, critical: { label: "Critical", color: "hsl(0,72%,51%)" } }} className="h-[250px] w-full">
              <PieChart>
                <Pie data={riskDistribution} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={55} outerRadius={85} paddingAngle={3}>
                  {riskDistribution.map((entry, i) => (
                    <Cell key={i} fill={entry.fill} />
                  ))}
                </Pie>
                <ChartTooltip content={<ChartTooltipContent />} />
              </PieChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      {/* Tier Exposure */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Tier-wise Exposure (₹ Lakhs)</CardTitle>
        </CardHeader>
        <CardContent>
          <ChartContainer config={{ exposure: { label: "Exposure", color: "hsl(var(--primary))" }, financed: { label: "Financed", color: "hsl(var(--info))" } }} className="h-[220px] w-full">
            <BarChart data={tierExposureData}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
              <XAxis dataKey="tier" className="text-xs" />
              <YAxis className="text-xs" />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Bar dataKey="exposure" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
              <Bar dataKey="financed" fill="hsl(var(--info))" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ChartContainer>
        </CardContent>
      </Card>

      {/* Recent Alerts */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Recent Alerts</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Invoice</TableHead>
                <TableHead>Entity</TableHead>
                <TableHead>Tier</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Severity</TableHead>
                <TableHead>Time</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {recentAlerts.map((a) => (
                <TableRow key={a.id}>
                  <TableCell className="font-mono text-xs">{a.invoiceId}</TableCell>
                  <TableCell>{a.entity}</TableCell>
                  <TableCell>{a.tier}</TableCell>
                  <TableCell>{a.type}</TableCell>
                  <TableCell className="font-mono">{a.amount}</TableCell>
                  <TableCell><RiskBadge level={a.severity} /></TableCell>
                  <TableCell className="text-muted-foreground text-xs">{a.time}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default Dashboard;
