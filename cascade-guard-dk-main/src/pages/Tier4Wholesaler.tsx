import { useState } from "react";
import { StatCard } from "@/components/StatCard";
import { RiskBadge } from "@/components/RiskBadge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Store, RefreshCw, Zap, Network } from "lucide-react";
import { wholesalerStats, wholesalerInvoices } from "@/data/mockData";

const Tier4Wholesaler = () => {
  const [search, setSearch] = useState("");

  const filtered = wholesalerInvoices.filter((inv) =>
    inv.id.toLowerCase().includes(search.toLowerCase()) || inv.wholesaler.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Tier 4: Wholesaler Monitoring</h1>
        <p className="text-sm text-muted-foreground">Circular trade detection, velocity analysis & community clustering</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Invoices" value={wholesalerStats.totalInvoices} icon={Store} />
        <StatCard title="Circular Trades" value={wholesalerStats.circularTrades} icon={RefreshCw} iconColor="text-destructive" iconBg="bg-destructive/10" />
        <StatCard title="Velocity Anomalies" value={wholesalerStats.velocityAnomalies} icon={Zap} iconColor="text-warning" iconBg="bg-warning/10" />
        <StatCard title="Community Clusters" value={wholesalerStats.communityClusters} icon={Network} iconColor="text-info" iconBg="bg-info/10" />
      </div>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Wholesaler Invoice Records</CardTitle>
          <Input placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)} className="max-w-xs mt-2" />
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Invoice ID</TableHead>
                <TableHead>Wholesaler</TableHead>
                <TableHead>Trade Pattern</TableHead>
                <TableHead>Velocity Score</TableHead>
                <TableHead>Cycle Detected</TableHead>
                <TableHead>Risk Score</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((inv) => (
                <TableRow key={inv.id} className={inv.cycleDetected ? "bg-destructive/5" : ""}>
                  <TableCell className="font-mono text-xs">{inv.id}</TableCell>
                  <TableCell>{inv.wholesaler}</TableCell>
                  <TableCell><RiskBadge level={inv.tradePattern} /></TableCell>
                  <TableCell className="font-mono">{inv.velocityScore.toFixed(2)}</TableCell>
                  <TableCell>{inv.cycleDetected ? <span className="text-destructive font-bold">⚠ Yes</span> : <span className="text-muted-foreground">No</span>}</TableCell>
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

export default Tier4Wholesaler;
