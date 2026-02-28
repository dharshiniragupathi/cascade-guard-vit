import { RiskBadge } from "@/components/RiskBadge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { cascadeData } from "@/data/mockData";
import { GitBranch, ArrowRight } from "lucide-react";

const tiers = [
  { name: 'Manufacturer', tier: 'Tier 1', color: 'bg-primary/10', iconColor: 'text-primary' },
  { name: 'Distributor', tier: 'Tier 2', color: 'bg-info/10', iconColor: 'text-info' },
  { name: 'Logistics', tier: 'Tier 3', color: 'bg-success/10', iconColor: 'text-success' },
  { name: 'Wholesaler', tier: 'Tier 4', color: 'bg-warning/10', iconColor: 'text-warning' },
  { name: 'Retailer', tier: 'Tier 5', color: 'bg-destructive/10', iconColor: 'text-destructive' },
];

const CascadeExposure = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Cascade Exposure Analysis</h1>
        <p className="text-sm text-muted-foreground">Cross-tier financing flow & exposure multiplier tracking across 5 tiers</p>
      </div>

      {/* Visual flow */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base">5-Tier Financing Flow Model</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center gap-2 py-6 overflow-x-auto">
            {tiers.map((tier, i) => (
              <div key={tier.name} className="flex items-center gap-2">
                <div className="flex flex-col items-center">
                  <div className={`h-14 w-14 rounded-xl flex items-center justify-center ${tier.color}`}>
                    <GitBranch className={`h-5 w-5 ${tier.iconColor}`} />
                  </div>
                  <span className="text-xs font-medium mt-1">{tier.name}</span>
                  <span className="text-[10px] text-muted-foreground">{tier.tier}</span>
                </div>
                {i < tiers.length - 1 && <ArrowRight className="h-4 w-4 text-muted-foreground shrink-0" />}
              </div>
            ))}
          </div>
          <div className="text-center text-sm text-muted-foreground mt-2 p-3 bg-muted/50 rounded-lg">
            <strong>Cascade Formula:</strong> Exposure Multiplier = Σ(Financed Amounts across all 5 Tiers) ÷ Actual Goods Value
            <br />
            <span className="text-destructive">If multiplier &gt; 2.5 → Block financing recommendation</span>
          </div>
        </CardContent>
      </Card>

      {/* Cascade Table */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Cascade Exposure Records</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Chain ID</TableHead>
                <TableHead>Tiers Involved (5-Tier Chain)</TableHead>
                <TableHead>Total Financed</TableHead>
                <TableHead>Actual Value</TableHead>
                <TableHead>Multiplier</TableHead>
                <TableHead>Risk Level</TableHead>
                <TableHead>Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {cascadeData.map((c) => (
                <TableRow key={c.chainId} className={c.multiplier > 2.5 ? "bg-destructive/5" : ""}>
                  <TableCell className="font-mono text-xs">{c.chainId}</TableCell>
                  <TableCell className="text-xs max-w-[250px]">{c.tiers}</TableCell>
                  <TableCell className="font-mono">{c.totalFinanced}</TableCell>
                  <TableCell className="font-mono">{c.actualValue}</TableCell>
                  <TableCell className={c.multiplier > 2.5 ? "text-destructive font-bold" : "font-mono"}>{c.multiplier.toFixed(2)}x</TableCell>
                  <TableCell><RiskBadge level={c.riskLevel} /></TableCell>
                  <TableCell>{c.multiplier > 2.5 ? <span className="text-destructive text-xs font-bold">BLOCK</span> : <span className="text-muted-foreground text-xs">Monitor</span>}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default CascadeExposure;
