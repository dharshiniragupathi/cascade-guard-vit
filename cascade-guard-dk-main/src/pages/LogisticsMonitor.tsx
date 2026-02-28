import { useState } from "react";
import { StatCard } from "@/components/StatCard";
import { RiskBadge } from "@/components/RiskBadge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { MapPin, Route, Weight, ShieldAlert } from "lucide-react";
import { logisticsStats, logisticsData } from "@/data/mockData";

const LogisticsMonitor = () => {
  const [search, setSearch] = useState("");

  const filtered = logisticsData.filter((s) =>
    s.id.toLowerCase().includes(search.toLowerCase()) || s.route.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Logistics Monitor</h1>
        <p className="text-sm text-muted-foreground">GPS deviation, weight mismatch & delivery verification</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Shipments" value={logisticsStats.totalShipments} icon={MapPin} />
        <StatCard title="Route Deviations" value={logisticsStats.routeDeviations} icon={Route} iconColor="text-warning" iconBg="bg-warning/10" />
        <StatCard title="Weight Mismatches" value={logisticsStats.weightMismatches} icon={Weight} iconColor="text-orange-500" iconBg="bg-orange-500/10" />
        <StatCard title="Fake Deliveries" value={logisticsStats.fakeDeliveries} icon={ShieldAlert} iconColor="text-destructive" iconBg="bg-destructive/10" />
      </div>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Shipment Records</CardTitle>
          <Input placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)} className="max-w-xs mt-2" />
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Shipment ID</TableHead>
                <TableHead>Route</TableHead>
                <TableHead>GPS Deviation %</TableHead>
                <TableHead>Weight Mismatch %</TableHead>
                <TableHead>Delivery Status</TableHead>
                <TableHead>Anomaly Score</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((s) => (
                <TableRow key={s.id} className={s.anomalyScore >= 80 ? "bg-destructive/5" : ""}>
                  <TableCell className="font-mono text-xs">{s.id}</TableCell>
                  <TableCell>{s.route}</TableCell>
                  <TableCell className={s.gpsDeviation > 20 ? "text-destructive font-bold" : "font-mono"}>{s.gpsDeviation}%</TableCell>
                  <TableCell className={s.weightMismatch > 10 ? "text-destructive font-bold" : "font-mono"}>{s.weightMismatch}%</TableCell>
                  <TableCell><RiskBadge level={s.deliveryStatus} /></TableCell>
                  <TableCell><span className={s.anomalyScore >= 60 ? "text-destructive font-bold" : s.anomalyScore >= 30 ? "text-yellow-600" : "text-success"}>{s.anomalyScore}</span></TableCell>
                  <TableCell><RiskBadge level={s.status} /></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default LogisticsMonitor;
