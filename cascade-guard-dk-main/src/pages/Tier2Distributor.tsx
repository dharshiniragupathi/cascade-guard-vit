import { useState } from "react";
import { StatCard } from "@/components/StatCard";
import { RiskBadge } from "@/components/RiskBadge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Truck, Copy, Landmark, Users } from "lucide-react";
import { distributorStats, distributorInvoices } from "@/data/mockData";

const Tier2Distributor = () => {
  const [search, setSearch] = useState("");
  const [dupFilter, setDupFilter] = useState("all");

  const filtered = distributorInvoices.filter((inv) => {
    const matchesSearch = inv.id.toLowerCase().includes(search.toLowerCase()) || inv.distributor.toLowerCase().includes(search.toLowerCase());
    const matchesDup = dupFilter === "all" || inv.duplicateStatus.toLowerCase().includes(dupFilter);
    return matchesSearch && matchesDup;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Tier 2: Distributor Monitoring</h1>
        <p className="text-sm text-muted-foreground">Invoice fingerprinting, cross-lender duplicate detection & collusion analysis</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Invoices" value={distributorStats.totalInvoices} icon={Truck} />
        <StatCard title="Duplicates Found" value={distributorStats.duplicatesFound} icon={Copy} iconColor="text-destructive" iconBg="bg-destructive/10" />
        <StatCard title="Cross-Lender Flags" value={distributorStats.crossLenderFlags} icon={Landmark} iconColor="text-warning" iconBg="bg-warning/10" />
        <StatCard title="Collusion Suspects" value={distributorStats.collusionSuspects} icon={Users} iconColor="text-orange-500" iconBg="bg-orange-500/10" />
      </div>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Distributor Invoice Records</CardTitle>
          <div className="flex gap-2 mt-2">
            <Input placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)} className="max-w-xs" />
            <Select value={dupFilter} onValueChange={setDupFilter}>
              <SelectTrigger className="w-44"><SelectValue placeholder="Duplicate Status" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All</SelectItem>
                <SelectItem value="duplicate">Duplicates</SelectItem>
                <SelectItem value="unique">Unique</SelectItem>
                <SelectItem value="suspected">Suspected</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Invoice ID</TableHead>
                <TableHead>Distributor</TableHead>
                <TableHead>Hash</TableHead>
                <TableHead>Duplicate Status</TableHead>
                <TableHead>Lender</TableHead>
                <TableHead>Cascade Flag</TableHead>
                <TableHead>Risk Score</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((inv) => (
                <TableRow key={inv.id}>
                  <TableCell className="font-mono text-xs">{inv.id}</TableCell>
                  <TableCell>{inv.distributor}</TableCell>
                  <TableCell className="font-mono text-xs text-muted-foreground">{inv.hash}</TableCell>
                  <TableCell><RiskBadge level={inv.duplicateStatus} /></TableCell>
                  <TableCell>{inv.lender}</TableCell>
                  <TableCell>{inv.cascadeFlag ? <span className="text-destructive font-bold">⚠ Yes</span> : <span className="text-muted-foreground">No</span>}</TableCell>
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

export default Tier2Distributor;
