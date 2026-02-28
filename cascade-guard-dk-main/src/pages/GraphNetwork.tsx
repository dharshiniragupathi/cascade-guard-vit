import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { graphNodes, graphEdges } from "@/data/mockData";

const riskColor = (risk: number) => {
  if (risk >= 80) return "hsl(0, 72%, 51%)";
  if (risk >= 60) return "hsl(25, 95%, 53%)";
  if (risk >= 30) return "hsl(38, 92%, 50%)";
  return "hsl(142, 71%, 45%)";
};

const typeLabel: Record<string, string> = {
  manufacturer: "Tier 1 – Manufacturer",
  distributor: "Tier 2 – Distributor",
  logistics: "Tier 3 – Logistics",
  wholesaler: "Tier 4 – Wholesaler",
  retailer: "Tier 5 – Retailer",
};

const GraphNetwork = () => {
  const [selected, setSelected] = useState<string | null>(null);
  const selectedNode = graphNodes.find((n) => n.id === selected);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Graph Network View</h1>
        <p className="text-sm text-muted-foreground">Entity relationship visualization & collusion detection</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card className="lg:col-span-2">
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Supply Chain Network Graph</CardTitle>
          </CardHeader>
          <CardContent>
            <svg viewBox="0 0 900 500" className="w-full h-[450px] bg-muted/20 rounded-lg">
              {/* Edges */}
              {graphEdges.map((edge, i) => {
                const from = graphNodes.find((n) => n.id === edge.from)!;
                const to = graphNodes.find((n) => n.id === edge.to)!;
                return (
                  <g key={i}>
                    <line
                      x1={from.x} y1={from.y} x2={to.x} y2={to.y}
                      stroke={edge.suspicious ? "hsl(0, 72%, 51%)" : "hsl(var(--border))"}
                      strokeWidth={edge.suspicious ? 2.5 : 1.5}
                      strokeDasharray={edge.suspicious ? "6,3" : "none"}
                      opacity={0.6}
                    />
                    <text
                      x={(from.x + to.x) / 2} y={(from.y + to.y) / 2 - 8}
                      textAnchor="middle" fontSize="9" fill="hsl(var(--muted-foreground))"
                    >
                      {edge.amount}
                    </text>
                  </g>
                );
              })}
              {/* Nodes */}
              {graphNodes.map((node) => (
                <g key={node.id} className="cursor-pointer" onClick={() => setSelected(node.id)}>
                  <circle
                    cx={node.x} cy={node.y} r={selected === node.id ? 28 : 22}
                    fill={riskColor(node.risk)} opacity={0.85}
                    stroke={selected === node.id ? "hsl(var(--foreground))" : "none"}
                    strokeWidth={2}
                  />
                  <text x={node.x} y={node.y + 3} textAnchor="middle" fontSize="9" fill="white" fontWeight="bold">
                    {node.risk}
                  </text>
                  <text x={node.x} y={node.y + 42} textAnchor="middle" fontSize="10" fill="hsl(var(--foreground))">
                    {node.label}
                  </text>
                </g>
              ))}
              {/* Legend */}
              <g transform="translate(20, 440)">
                {[
                  { color: "hsl(142, 71%, 45%)", label: "Low (<30)" },
                  { color: "hsl(38, 92%, 50%)", label: "Medium (30-59)" },
                  { color: "hsl(25, 95%, 53%)", label: "High (60-79)" },
                  { color: "hsl(0, 72%, 51%)", label: "Critical (80+)" },
                ].map((item, i) => (
                  <g key={i} transform={`translate(${i * 140}, 0)`}>
                    <circle cx={6} cy={6} r={6} fill={item.color} />
                    <text x={18} y={10} fontSize="10" fill="hsl(var(--muted-foreground))">{item.label}</text>
                  </g>
                ))}
              </g>
              <text x={20} y={430} fontSize="9" fill="hsl(var(--muted-foreground))">
                — Dashed red lines indicate suspicious transactions
              </text>
            </svg>
          </CardContent>
        </Card>

        {/* Details Panel */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Node Details</CardTitle>
          </CardHeader>
          <CardContent>
            {selectedNode ? (
              <div className="space-y-4">
                <div className="h-16 w-16 rounded-full mx-auto flex items-center justify-center" style={{ backgroundColor: riskColor(selectedNode.risk) }}>
                  <span className="text-white font-bold text-lg">{selectedNode.risk}</span>
                </div>
                <div className="text-center">
                  <p className="font-bold text-lg">{selectedNode.label}</p>
                  <p className="text-sm text-muted-foreground">{typeLabel[selectedNode.type]}</p>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between"><span className="text-muted-foreground">Risk Score</span><span className="font-bold">{selectedNode.risk}/100</span></div>
                  <div className="flex justify-between"><span className="text-muted-foreground">Connections</span><span>{graphEdges.filter((e) => e.from === selectedNode.id || e.to === selectedNode.id).length}</span></div>
                  <div className="flex justify-between"><span className="text-muted-foreground">Suspicious Links</span><span className="text-destructive">{graphEdges.filter((e) => (e.from === selectedNode.id || e.to === selectedNode.id) && e.suspicious).length}</span></div>
                </div>
                <div className="pt-2 border-t">
                  <p className="text-xs font-medium mb-1">Connected Entities:</p>
                  {graphEdges
                    .filter((e) => e.from === selectedNode.id || e.to === selectedNode.id)
                    .map((e, i) => {
                      const otherId = e.from === selectedNode.id ? e.to : e.from;
                      const other = graphNodes.find((n) => n.id === otherId)!;
                      return (
                        <div key={i} className="flex justify-between text-xs py-1">
                          <span className="cursor-pointer hover:underline" onClick={() => setSelected(otherId)}>{other.label}</span>
                          <span className={e.suspicious ? "text-destructive" : "text-muted-foreground"}>{e.amount}</span>
                        </div>
                      );
                    })}
                </div>
              </div>
            ) : (
              <p className="text-muted-foreground text-sm text-center py-10">Click a node on the graph to view details</p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default GraphNetwork;
