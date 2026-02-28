import { useState } from "react";
import { RiskBadge } from "@/components/RiskBadge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { alertsData } from "@/data/mockData";
import { CheckCircle, Eye, ArrowUpRight } from "lucide-react";
import { toast } from "sonner";

const AlertsWarnings = () => {
  const [alerts, setAlerts] = useState(alertsData);
  const [severityFilter, setSeverityFilter] = useState("all");
  const [selectedAlert, setSelectedAlert] = useState<string | null>(null);

  const filtered = alerts.filter((a) => severityFilter === "all" || a.severity.toLowerCase() === severityFilter);
  const detail = alerts.find((a) => a.id === selectedAlert);

  const acknowledge = (id: string) => {
    setAlerts(alerts.map((a) => a.id === id ? { ...a, acknowledged: true } : a));
    toast.success("Alert acknowledged");
  };

  const escalate = (id: string) => {
    toast.info(`Alert ${id} escalated to fraud investigation unit`);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Alerts & Warnings</h1>
        <p className="text-sm text-muted-foreground">Real-time fraud alert feed</p>
      </div>

      <div className="flex gap-2">
        <Select value={severityFilter} onValueChange={setSeverityFilter}>
          <SelectTrigger className="w-40"><SelectValue placeholder="Severity" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Severities</SelectItem>
            <SelectItem value="critical">Critical</SelectItem>
            <SelectItem value="high">High</SelectItem>
            <SelectItem value="medium">Medium</SelectItem>
            <SelectItem value="low">Low</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Alert Feed */}
        <div className="lg:col-span-2 space-y-2">
          {filtered.map((a) => (
            <Card key={a.id} className={`cursor-pointer transition-colors ${selectedAlert === a.id ? 'ring-2 ring-primary' : ''} ${a.acknowledged ? 'opacity-60' : ''}`} onClick={() => setSelectedAlert(a.id)}>
              <CardContent className="p-4 flex items-start gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <RiskBadge level={a.severity} />
                    <span className="text-xs text-muted-foreground">{a.tier}</span>
                    {a.acknowledged && <CheckCircle className="h-3 w-3 text-success" />}
                  </div>
                  <p className="font-medium text-sm">{a.type} — {a.entity}</p>
                  <p className="text-xs text-muted-foreground mt-1">{a.invoiceId} · {a.time}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Detail Panel */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Alert Details</CardTitle>
          </CardHeader>
          <CardContent>
            {detail ? (
              <div className="space-y-3 text-sm">
                <div className="flex justify-between"><span className="text-muted-foreground">Alert ID</span><span className="font-mono">{detail.id}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Invoice</span><span className="font-mono">{detail.invoiceId}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Entity</span><span>{detail.entity}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Tier</span><span>{detail.tier}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Severity</span><RiskBadge level={detail.severity} /></div>
                <div className="border-t pt-2">
                  <p className="text-muted-foreground text-xs mb-1">Description</p>
                  <p className="text-xs">{detail.description}</p>
                </div>
                <div className="border-t pt-2">
                  <p className="text-muted-foreground text-xs mb-1">Recommended Action</p>
                  <p className="text-xs font-medium">{detail.action}</p>
                </div>
                <div className="flex gap-2 pt-2">
                  {!detail.acknowledged && (
                    <Button size="sm" variant="outline" onClick={() => acknowledge(detail.id)}>
                      <CheckCircle className="h-3 w-3 mr-1" /> Acknowledge
                    </Button>
                  )}
                  <Button size="sm" variant="destructive" onClick={() => escalate(detail.id)}>
                    <ArrowUpRight className="h-3 w-3 mr-1" /> Escalate
                  </Button>
                </div>
              </div>
            ) : (
              <p className="text-muted-foreground text-sm text-center py-10">Select an alert to view details</p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AlertsWarnings;
