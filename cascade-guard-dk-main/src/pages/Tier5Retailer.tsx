import { useState } from "react";
import { StatCard } from "@/components/StatCard";
import { RiskBadge } from "@/components/RiskBadge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { ShoppingCart, TrendingDown, Droplets, Clock } from "lucide-react";
import { retailerStats, retailerInvoices } from "@/data/mockData";

const Tier5Retailer = () => {
  const [search, setSearch] = useState("");

  const filtered = retailerInvoices.filter((inv) =>
    inv.id.toLowerCase().includes(search.toLowerCase()) || inv.retailer.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Tier 5: Retailer Monitoring</h1>
        <p className="text-sm text-muted-foreground">Collection ratio, dilution analysis & payment anomaly detection</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Invoices" value={retailerStats.totalInvoices} icon={ShoppingCart} />
        <StatCard title="Collection Issues" value={retailerStats.collectionIssues} icon={TrendingDown} iconColor="text-warning" iconBg="bg-warning/10" />
        <StatCard title="Dilution Alerts" value={retailerStats.dilutionAlerts} icon={Droplets} iconColor="text-destructive" iconBg="bg-destructive/10" />
        <StatCard title="Payment Delays" value={retailerStats.paymentDelays} icon={Clock} iconColor="text-orange-500" iconBg="bg-orange-500/10" />
      </div>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Retailer Invoice Records</CardTitle>
          <Input placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)} className="max-w-xs mt-2" />
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Invoice ID</TableHead>
                <TableHead>Retailer</TableHead>
                <TableHead>Collection Ratio</TableHead>
                <TableHead>Aging Days</TableHead>
                <TableHead>Z-Score</TableHead>
                <TableHead>Payment Status</TableHead>
                <TableHead>Risk Score</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((inv) => (
                <TableRow key={inv.id}>
                  <TableCell className="font-mono text-xs">{inv.id}</TableCell>
                  <TableCell>{inv.retailer}</TableCell>
                  <TableCell className="font-mono">{(inv.collectionRatio * 100).toFixed(0)}%</TableCell>
                  <TableCell className={inv.agingDays > 90 ? "text-destructive font-bold" : ""}>{inv.agingDays}</TableCell>
                  <TableCell className={inv.zScore < -2 ? "text-destructive font-bold" : "font-mono"}>{inv.zScore.toFixed(1)}</TableCell>
                  <TableCell><RiskBadge level={inv.paymentStatus} /></TableCell>
                  <TableCell><span className={inv.riskScore >= 60 ? "text-destructive font-bold" : inv.riskScore >= 30 ? "text-yellow-600 font-medium" : "text-success"}>{inv.riskScore}</span></TableCell>
                  <TableCell><RiskBadge level={inv.status} /></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default Tier5Retailer;
