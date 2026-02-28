import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Brain, Search, Network, Fingerprint, Cpu, Database, Server, Cloud, Code, BarChart3 } from "lucide-react";
import { mlApproaches, featureEngineering, architectureSteps, techStack } from "@/data/mockData";

const iconMap: Record<string, React.ElementType> = {
  Brain, Search, Network, Fingerprint,
};

const colorMap: Record<string, string> = {
  primary: 'bg-primary/10 text-primary',
  info: 'bg-info/10 text-info',
  warning: 'bg-warning/10 text-warning',
  destructive: 'bg-destructive/10 text-destructive',
};

const techIconMap: Record<string, React.ElementType> = {
  Backend: Server,
  'ML/AI': Brain,
  'Graph DB': Network,
  Streaming: Cpu,
  Frontend: Code,
  Cloud: Cloud,
};

const AIMethodology = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">AI/ML Methodology</h1>
        <p className="text-sm text-muted-foreground">Complete technical approach: supervised learning, anomaly detection, graph analytics & invoice fingerprinting</p>
      </div>

      <Tabs defaultValue="models" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="models">ML Models</TabsTrigger>
          <TabsTrigger value="features">Feature Engineering</TabsTrigger>
          <TabsTrigger value="architecture">Architecture</TabsTrigger>
          <TabsTrigger value="techstack">Tech Stack</TabsTrigger>
        </TabsList>

        {/* ML MODELS TAB */}
        <TabsContent value="models" className="space-y-4 mt-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {mlApproaches.map((approach) => {
              const Icon = iconMap[approach.icon] || Brain;
              return (
                <Card key={approach.title}>
                  <CardHeader className="pb-3">
                    <div className="flex items-center gap-3">
                      <div className={`h-10 w-10 rounded-lg flex items-center justify-center ${colorMap[approach.color]}`}>
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <CardTitle className="text-base">{approach.title}</CardTitle>
                        <p className="text-xs text-muted-foreground">{approach.subtitle}</p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <p className="text-sm text-muted-foreground">{approach.description}</p>
                    <div className="space-y-1.5">
                      {approach.details.map((detail, i) => (
                        <div key={i} className="flex items-start gap-2 text-xs">
                          <span className="text-primary mt-0.5">●</span>
                          <span>{detail}</span>
                        </div>
                      ))}
                    </div>
                    <div className="pt-2 border-t">
                      <p className="text-xs font-medium mb-1.5">Input Features:</p>
                      <div className="flex flex-wrap gap-1">
                        {approach.features.map((f) => (
                          <Badge key={f} variant="outline" className="text-[10px] font-mono">{f}</Badge>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Risk Score Formula */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Final Risk Score Formula</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="bg-muted/50 rounded-lg p-4 font-mono text-sm space-y-2">
                <p className="text-primary font-bold">Final Risk Score = Σ (Component_i × Weight_i)</p>
                <div className="text-xs text-muted-foreground space-y-1 mt-3">
                  <p>= Invoice_Validation × 0.15</p>
                  <p>+ Anomaly_Detection × 0.15</p>
                  <p>+ Collusion_Risk × 0.15</p>
                  <p>+ Logistics_Risk × 0.10</p>
                  <p>+ Dilution_Risk × 0.10</p>
                  <p>+ Cascade_Exposure × 0.25</p>
                  <p>+ Forecast_Risk × 0.10</p>
                </div>
                <div className="border-t pt-2 mt-3 text-xs">
                  <span className="text-muted-foreground">Normalized to </span>
                  <span className="font-bold">0–100</span>
                  <span className="text-muted-foreground"> · If score &gt; threshold → </span>
                  <span className="text-destructive font-bold">Early Warning / Block</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* FEATURE ENGINEERING TAB */}
        <TabsContent value="features" className="space-y-4 mt-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {featureEngineering.map((cat) => (
              <Card key={cat.category}>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">{cat.category} Features</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {cat.features.map((f, i) => (
                      <div key={i} className="flex items-center gap-2 text-sm">
                        <Database className="h-3 w-3 text-primary shrink-0" />
                        <span>{f}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* ARCHITECTURE TAB */}
        <TabsContent value="architecture" className="space-y-4 mt-4">
          <div className="space-y-4">
            {architectureSteps.map((step) => (
              <Card key={step.step}>
                <CardContent className="p-4">
                  <div className="flex items-start gap-4">
                    <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                      <span className="text-primary font-bold">{step.step}</span>
                    </div>
                    <div className="flex-1">
                      <p className="font-medium">{step.title}</p>
                      <p className="text-sm text-muted-foreground mt-0.5">{step.description}</p>
                      <div className="flex flex-wrap gap-1.5 mt-2">
                        {step.components.map((c) => (
                          <Badge key={c} variant="secondary" className="text-xs">{c}</Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Deployment considerations */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Scalability & Security</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div className="space-y-2">
                  <p className="font-medium">Scalability</p>
                  <ul className="space-y-1 text-xs text-muted-foreground">
                    <li>• Horizontal scaling via Kubernetes pods</li>
                    <li>• Kafka partitioning for parallel processing</li>
                    <li>• Redis caching for frequent risk lookups</li>
                    <li>• Model versioning via MLflow registry</li>
                  </ul>
                </div>
                <div className="space-y-2">
                  <p className="font-medium">Security & Compliance</p>
                  <ul className="space-y-1 text-xs text-muted-foreground">
                    <li>• End-to-end encryption (TLS 1.3)</li>
                    <li>• Zero-knowledge invoice fingerprint sharing</li>
                    <li>• Role-based access control (RBAC)</li>
                    <li>• RBI/SEBI compliant audit trail</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* TECH STACK TAB */}
        <TabsContent value="techstack" className="mt-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {techStack.map((cat) => {
              const Icon = techIconMap[cat.category] || Cpu;
              return (
                <Card key={cat.category}>
                  <CardContent className="pt-4">
                    <div className="flex items-center gap-2 mb-3">
                      <Icon className="h-4 w-4 text-primary" />
                      <p className="font-medium text-sm">{cat.category}</p>
                    </div>
                    <div className="space-y-1.5">
                      {cat.items.map((item) => (
                        <div key={item} className="text-xs text-muted-foreground flex items-center gap-2">
                          <span className="h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                          {item}
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default AIMethodology;
