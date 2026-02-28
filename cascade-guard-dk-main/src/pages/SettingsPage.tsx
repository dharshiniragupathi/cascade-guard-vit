import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

const SettingsPage = () => {
  const [thresholds, setThresholds] = useState({
    blockThreshold: 75,
    alertThreshold: 50,
    cascadeMultiplier: 250,
    velocityThreshold: 70,
  });

  const [notifications, setNotifications] = useState({
    criticalEmail: true,
    highEmail: true,
    mediumEmail: false,
    lowEmail: false,
    pushNotifications: true,
    dailyDigest: true,
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Configuration</h1>
        <p className="text-sm text-muted-foreground">System parameters & notification settings</p>
      </div>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Risk Thresholds</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <div className="flex justify-between text-sm"><span>Block Threshold (Risk Score)</span><span className="font-mono font-bold">{thresholds.blockThreshold}</span></div>
            <Slider value={[thresholds.blockThreshold]} onValueChange={([v]) => setThresholds({ ...thresholds, blockThreshold: v })} max={100} />
          </div>
          <div className="space-y-2">
            <div className="flex justify-between text-sm"><span>Alert Threshold (Risk Score)</span><span className="font-mono font-bold">{thresholds.alertThreshold}</span></div>
            <Slider value={[thresholds.alertThreshold]} onValueChange={([v]) => setThresholds({ ...thresholds, alertThreshold: v })} max={100} />
          </div>
          <div className="space-y-2">
            <div className="flex justify-between text-sm"><span>Cascade Multiplier Limit (%)</span><span className="font-mono font-bold">{thresholds.cascadeMultiplier}%</span></div>
            <Slider value={[thresholds.cascadeMultiplier]} onValueChange={([v]) => setThresholds({ ...thresholds, cascadeMultiplier: v })} max={500} />
          </div>
          <div className="space-y-2">
            <div className="flex justify-between text-sm"><span>Velocity Anomaly Threshold</span><span className="font-mono font-bold">{thresholds.velocityThreshold}</span></div>
            <Slider value={[thresholds.velocityThreshold]} onValueChange={([v]) => setThresholds({ ...thresholds, velocityThreshold: v })} max={100} />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Notification Preferences</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {Object.entries({
            criticalEmail: "Critical alerts — Email",
            highEmail: "High severity — Email",
            mediumEmail: "Medium severity — Email",
            lowEmail: "Low severity — Email",
            pushNotifications: "Push notifications",
            dailyDigest: "Daily digest report",
          }).map(([key, label]) => (
            <div key={key} className="flex items-center justify-between">
              <Label className="text-sm">{label}</Label>
              <Switch
                checked={notifications[key as keyof typeof notifications]}
                onCheckedChange={(v) => setNotifications({ ...notifications, [key]: v })}
              />
            </div>
          ))}
        </CardContent>
      </Card>

      <Button onClick={() => toast.success("Settings saved successfully")} className="w-full sm:w-auto">
        Save Configuration
      </Button>
    </div>
  );
};

export default SettingsPage;
