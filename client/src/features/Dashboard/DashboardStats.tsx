import { Card } from "../../components/Card";
import { Activity, Wifi, Database } from "lucide-react";

interface Props {
  connectedCount: number;
  totalCount: number;
}

export function DashboardStats({ connectedCount, totalCount }: Props) {
  const connectionRate =
    totalCount > 0 ? Math.round((connectedCount / totalCount) * 100) : 0;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <Card className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-muted-foreground">
              Total Sensors
            </p>
            <p className="text-3xl font-bold mt-2">{totalCount}</p>
          </div>
          <div className="rounded-full bg-primary/10 p-3">
            <Database className="h-6 w-6 text-primary" />
          </div>
        </div>
      </Card>

      <Card className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-muted-foreground">
              Connected
            </p>
            <p className="text-3xl font-bold mt-2">{connectedCount}</p>
          </div>
          <div className="rounded-full bg-accent/10 p-3">
            <Wifi className="h-6 w-6 text-accent" />
          </div>
        </div>
      </Card>

      <Card className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-muted-foreground">
              Connection Rate
            </p>
            <p className="text-3xl font-bold mt-2">{connectionRate}%</p>
          </div>
          <div className="rounded-full bg-chart/10 p-3">
            <Activity className="h-6 w-6 text-chart" />
          </div>
        </div>
      </Card>
    </div>
  );
}
