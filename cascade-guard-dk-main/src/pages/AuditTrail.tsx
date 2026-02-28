import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { auditTrail } from "@/data/mockData";

const AuditTrail = () => {
  const [search, setSearch] = useState("");

  const filtered = auditTrail.filter(
    (a) =>
      a.action.toLowerCase().includes(search.toLowerCase()) ||
      a.target.toLowerCase().includes(search.toLowerCase()) ||
      a.user.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Audit Trail</h1>
        <p className="text-sm text-muted-foreground">Timestamped log of all system actions</p>
      </div>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Activity Log</CardTitle>
          <Input placeholder="Search actions, targets, users..." value={search} onChange={(e) => setSearch(e.target.value)} className="max-w-xs mt-2" />
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Timestamp</TableHead>
                <TableHead>User</TableHead>
                <TableHead>Action</TableHead>
                <TableHead>Target</TableHead>
                <TableHead>Details</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((a) => (
                <TableRow key={a.id}>
                  <TableCell className="font-mono text-xs whitespace-nowrap">{a.timestamp}</TableCell>
                  <TableCell className="text-sm">{a.user}</TableCell>
                  <TableCell className="font-medium text-sm">{a.action}</TableCell>
                  <TableCell className="font-mono text-xs">{a.target}</TableCell>
                  <TableCell className="text-xs text-muted-foreground max-w-[300px] truncate">{a.details}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default AuditTrail;
