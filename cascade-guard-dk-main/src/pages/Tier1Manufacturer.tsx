import { useState } from "react";
import { StatCard } from "@/components/StatCard";
import { RiskBadge } from "@/components/RiskBadge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Factory, CheckCircle, AlertTriangle, Ghost, ChevronDown, ChevronRight } from "lucide-react";
import { manufacturerStats, manufacturerInvoices } from "@/data/mockData";

const Tier1Manufacturer = () => {
  const [search, setSearch] = useState("");
  const [riskFilter, setRiskFilter] = useState("all");
  const [expandedRow, setExpandedRow] = useState<string | null>(null);

  const filtered = manufacturerInvoices.filter((inv) => {
    const matchesSearch = inv.id.toLowerCase().includes(search.toLowerCase()) || inv.supplier.toLowerCase().includes(search.toLowerCase());
    const matchesRisk = riskFilter === "all" || (riskFilter === "high" && inv.riskScore >= 60) || (riskFilter === "medium" && inv.riskScore >= 30 && inv.riskScore < 60) || (riskFilter === "low" && inv.riskScore < 30);
    return matchesSearch && matchesRisk;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Tier 1: Manufacturer Monitoring</h1>
        <p className="text-sm text-muted-foreground">ERP validation, revenue feasibility & anomaly detection</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Invoices" value={manufacturerStats.totalInvoices} icon={Factory} />
        <StatCard title="ERP Validated" value={manufacturerStats.erpValidated} icon={CheckCircle} iconColor="text-success" iconBg="bg-success/10" />
        <StatCard title="Anomalies Detected" value={manufacturerStats.anomaliesDetected} icon={AlertTriangle} iconColor="text-warning" iconBg="bg-warning/10" />
        <StatCard title="Phantom Suspects" value={manufacturerStats.phantomSuspects} icon={Ghost} iconColor="text-destructive" iconBg="bg-destructive/10" />
      </div>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Invoice Records</CardTitle>
          <div className="flex gap-2 mt-2">
            <Input placeholder="Search invoice ID or supplier..." value={search} onChange={(e) => setSearch(e.target.value)} className="max-w-xs" />
            <Select value={riskFilter} onValueChange={setRiskFilter}>
              <SelectTrigger className="w-40"><SelectValue placeholder="Risk Level" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Levels</SelectItem>
                <SelectItem value="high">High (60+)</SelectItem>
                <SelectItem value="medium">Medium (30-59)</SelectItem>
                <SelectItem value="low">Low (&lt;30)</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-8"></TableHead>
                <TableHead>Invoice ID</TableHead>
                <TableHead>Supplier</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>PO Match</TableHead>
                <TableHead>GRN Match</TableHead>
                <TableHead>Revenue Feasibility</TableHead>
                <TableHead>Risk Score</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((inv) => (
                <>
                  <TableRow key={inv.id} className="cursor-pointer" onClick={() => setExpandedRow(expandedRow === inv.id ? null : inv.id)}>
                    <TableCell>{expandedRow === inv.id ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}</TableCell>
                    <TableCell className="font-mono text-xs">{inv.id}</TableCell>
                    <TableCell>{inv.supplier}</TableCell>
                    <TableCell className="font-mono">{inv.amount}</TableCell>
                    <TableCell>{inv.poMatch ? <span className="text-success">✓</span> : <span className="text-destructive">✗</span>}</TableCell>
                    <TableCell>{inv.grnMatch ? <span className="text-success">✓</span> : <span className="text-destructive">✗</span>}</TableCell>
                    <TableCell><RiskBadge level={inv.revFeasibility} /></TableCell>
                    <TableCell><span className={inv.riskScore >= 60 ? "text-destructive font-bold" : inv.riskScore >= 30 ? "text-yellow-600 font-medium" : "text-success"}>{inv.riskScore}</span></TableCell>
                    <TableCell><RiskBadge level={inv.status} /></TableCell>
                  </TableRow>
                  {expandedRow === inv.id && (
                    <TableRow key={inv.id + '-detail'}>
                      <TableCell colSpan={9} className="bg-muted/30 p-4">
                        <div className="text-sm space-y-1">
                          <p className="font-medium">SHAP Explanation</p>
                          <p className="text-muted-foreground">
                            {inv.riskScore >= 60
                              ? `High risk driven by: ${!inv.poMatch ? 'PO mismatch (+25), ' : ''}${!inv.grnMatch ? 'GRN mismatch (+20), ' : ''}Revenue feasibility: ${inv.revFeasibility} (+${inv.riskScore > 80 ? 35 : 15}). Isolation Forest anomaly score: 0.${inv.riskScore}.`
                              : `Low risk factors: PO validated (−10), GRN confirmed (−10), Revenue within normal range. Anomaly score: 0.${inv.riskScore}.`}
                          </p>
                        </div>
                      </TableCell>
                    </TableRow>
                  )}
                </>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default Tier1Manufacturer;
