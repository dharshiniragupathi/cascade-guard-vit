import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Landmark, Globe, ShieldCheck, Factory, FileSearch } from "lucide-react";
import { endUsers } from "@/data/mockData";

const iconMap: Record<string, React.ElementType> = {
  Landmark, Globe, ShieldCheck, Factory, FileSearch,
};

const EndUsers = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">End Users</h1>
        <p className="text-sm text-muted-foreground">How each stakeholder uses the SCF Fraud Detection System</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {endUsers.map((user) => {
          const Icon = iconMap[user.icon] || Landmark;
          return (
            <Card key={user.role} className="flex flex-col">
              <CardHeader className="pb-2">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <Icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <CardTitle className="text-base">{user.role}</CardTitle>
                    <p className="text-xs text-muted-foreground">{user.description}</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="flex-1">
                <p className="text-xs font-medium mb-2">System Usage:</p>
                <div className="space-y-1.5">
                  {user.usage.map((u, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-muted-foreground">
                      <span className="text-primary mt-0.5">●</span>
                      <span>{u}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default EndUsers;
