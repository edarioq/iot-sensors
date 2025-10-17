import { Card } from "../../components/Card";
import { Button } from "../../components/Button";
import { Badge } from "../../components/Badge";
import {
  Thermometer,
  Droplets,
  Wind,
  Gauge,
  Activity,
  Wifi,
  WifiOff,
} from "lucide-react";
import type { Sensor } from "../../types/sensor";

interface Props {
  sensor: Sensor;
  onToggleConnection: (sensorId: string) => void;
}

function getSensorIcon(name: string) {
  const lowerName = name.toLowerCase();
  if (lowerName.includes("temp")) return Thermometer;
  if (lowerName.includes("humid")) return Droplets;
  if (lowerName.includes("wind")) return Wind;
  if (lowerName.includes("pressure")) return Gauge;
  if (lowerName.includes("pm")) return Activity;
  return Activity;
}

export function DashboardCard({ sensor, onToggleConnection }: Props) {
  const Icon = getSensorIcon(sensor.name);

  return (
    <Card className="p-6 hover:shadow-lg transition-shadow">
      <div className="space-y-4">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div
              className={`rounded-lg p-2 ${
                sensor.connected ? "bg-accent/10" : "bg-muted"
              }`}
            >
              <Icon
                className={`h-5 w-5 ${
                  sensor.connected ? "text-accent" : "text-muted-foreground"
                }`}
              />
            </div>
            <div>
              <h3 className="font-semibold text-sm">{sensor.name}</h3>
            </div>
          </div>

          <Badge
            variant="secondary"
            className="gap-1"
          >
            {sensor.connected ? (
              <>
                <div className="h-1.5 w-1.5 rounded-full bg-green-500" /> Active
              </>
            ) : (
              <>
                <div className="h-1.5 w-1.5 rounded-full bg-muted-foreground" /> Offline
              </>
            )}
          </Badge>
        </div>

        <div className="space-y-1 flex flex-col justify-center items-center border border-border rounded-lg py-6 bg-gradient-to-br from-background to-muted/30">
          <p className="text-xs text-muted-foreground">Current Reading</p>
          <div className="flex items-baseline gap-2 min-h-10">
            <span className="text-3xl font-bold font-mono">
              {sensor.connected ? parseFloat(sensor.value).toFixed(1) : 0}
            </span>
            <span className="text-lg text-muted-foreground font-mono">
              {sensor.unit}
            </span>
          </div>
        </div>

        <Button
          onClick={() => onToggleConnection(sensor.id)}
          variant={sensor.connected ? "secondary" : "default"}
          size="sm"
          className="w-full gap-2"
        >
          {sensor.connected ? (
            <>
              <WifiOff className="h-4 w-4" />
              Disconnect
            </>
          ) : (
            <>
              <Wifi className="h-4 w-4" />
              Connect
            </>
          )}
        </Button>
      </div>
    </Card>
  );
}
