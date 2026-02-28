import { useState } from "react";
import { StatCard } from "@/components/StatCard";
import { RiskBadge } from "@/components/RiskBadge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { MapPin, Route, Weight, ShieldAlert, Clock, Satellite } from "lucide-react";
import { logisticsProviderStats, logisticsProviderData } from "@/data/mockData";

const Tier3Logistics = () => {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const filtered = logisticsProviderData.filter((s) => {
    const matchesSearch = s.id.toLowerCase().includes(search.toLowerCase()) || s.provider.toLowerCase().includes(search.toLowerCase()) || s.route.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "all" || s.status.toLowerCase() === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Tier 3: Logistics Provider Monitoring</h1>
        <p className="text-sm text-muted-foreground">GPS deviation analysis, weight verification, delivery confirmation & time manipulation detection</p>
      </div>

      {/* Fraud Types */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { title: 'Route Deviation', desc: 'GPS path deviates significantly from expected route', icon: Route, color: 'text-warning' },
          { title: 'Quantity Theft', desc: 'Weight at delivery mismatches dispatch records', icon: Weight, color: 'text-destructive' },
          { title: 'Fake Delivery', desc: 'Delivery confirmation without GPS or recipient verification', icon: ShieldAlert, color: 'text-destructive' },
          { title: 'Time Manipulation', desc: 'Timestamp inconsistencies in delivery logs', icon: Clock, color: 'text-warning' },
        ].map((fraud) => (
          <Card key={fraud.title} className="p-3">
            <div className="flex items-start gap-2">
              <fraud.icon className={`h-4 w-4 mt-0.5 shrink-0 ${fraud.color}`} />
              <div>
                <p className="text-sm font-medium">{fraud.title}</p>
                <p className="text-xs text-muted-foreground">{fraud.desc}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        <StatCard title="Total Shipments" value={logisticsProviderStats.totalShipments} icon={MapPin} />
        <StatCard title="Route Deviations" value={logisticsProviderStats.routeDeviations} icon={Route} iconColor="text-warning" iconBg="bg-warning/10" />
        <StatCard title="Weight Mismatches" value={logisticsProviderStats.weightMismatches} icon={Weight} iconColor="text-destructive" iconBg="bg-destructive/10" />
        <StatCard title="Fake Deliveries" value={logisticsProviderStats.fakeDeliveries} icon={ShieldAlert} iconColor="text-destructive" iconBg="bg-destructive/10" />
        <StatCard title="GPS Anomalies" value={logisticsProviderStats.gpsAnomalies} icon={Satellite} iconColor="text-info" iconBg="bg-info/10" />
        <StatCard title="Time Manipulations" value={logisticsProviderStats.timeManipulations} icon={Clock} iconColor="text-warning" iconBg="bg-warning/10" />
      </div>

      {/* Detection Method */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Detection Methodology</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div className="p-3 bg-muted/50 rounded-lg">
              <p className="font-medium mb-1">GPS Deviation Analysis</p>
              <p className="text-xs text-muted-foreground">Compare actual GPS trail with expected route. Flag deviations &gt;10% using haversine distance calculation.</p>
            </div>
            <div className="p-3 bg-muted/50 rounded-lg">
              <p className="font-medium mb-1">Weight Mismatch Ratio</p>
              <p className="text-xs text-muted-foreground">Compare dispatch weight vs delivery weight. Threshold: &gt;5% mismatch triggers anomaly investigation.</p>
            </div>
            <div className="p-3 bg-muted/50 rounded-lg">
              <p className="font-medium mb-1">Isolation Forest Scoring</p>
              <p className="text-xs text-muted-foreground">Multi-dimensional anomaly detection using GPS deviation, weight, time delta, and delivery confirmation lag.</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Logistics Provider Shipment Records</CardTitle>
          <div className="flex gap-2 mt-2">
            <Input placeholder="Search provider, route, ID..." value={search} onChange={(e) => setSearch(e.target.value)} className="max-w-xs" />
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-40"><SelectValue placeholder="Status" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="normal">Normal</SelectItem>
                <SelectItem value="flagged">Flagged</SelectItem>
                <SelectItem value="blocked">Blocked</SelectItem>
                <SelectItem value="under review">Under Review</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Shipment ID</TableHead>
                <TableHead>Provider</TableHead>
                <TableHead>Route</TableHead>
                <TableHead>GPS Deviation %</TableHead>
                <TableHead>Weight Mismatch %</TableHead>
                <TableHead>Delivery Status</TableHead>
                <TableHead>Time Anomaly</TableHead>
                <TableHead>Anomaly Score</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((s) => (
                <TableRow key={s.id} className={s.anomalyScore >= 80 ? "bg-destructive/5" : ""}>
                  <TableCell className="font-mono text-xs">{s.id}</TableCell>
                  <TableCell>{s.provider}</TableCell>
                  <TableCell className="text-xs">{s.route}</TableCell>
                  <TableCell className={s.gpsDeviation > 20 ? "text-destructive font-bold" : "font-mono"}>{s.gpsDeviation}%</TableCell>
                  <TableCell className={s.weightMismatch > 10 ? "text-destructive font-bold" : "font-mono"}>{s.weightMismatch}%</TableCell>
                  <TableCell><RiskBadge level={s.deliveryStatus} /></TableCell>
                  <TableCell>{s.timeAnomaly ? <span className="text-destructive font-bold">Yes</span> : <span className="text-muted-foreground">No</span>}</TableCell>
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

export default Tier3Logistics;
