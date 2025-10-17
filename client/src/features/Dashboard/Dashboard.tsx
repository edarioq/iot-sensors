import { Wifi, WifiOff } from "lucide-react";
import { motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { Label } from "../../components/Label";
import { Switch } from "../../components/Switch";
import { DashboardCard } from "./DashboardCard";
import { DashboardHeader } from "./DashboardHeader";
import { DashboardStats } from "./DashboardStats";
import type { Sensor } from "../../types/sensor";
import type { WebSocketStatus } from "../../types/web-socket";

export function Dashboard() {
  const [sensors, setSensors] = useState<Sensor[]>([]);
  const [showOnlyConnected, setShowOnlyConnected] = useState(false);
  const [wsStatus, setWsStatus] = useState<WebSocketStatus>("disconnected");
  const [ws, setWs] = useState<WebSocket | null>(null);
  const reconnectTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(
    null
  );

  const connectWebSocket = useCallback(() => {
    if (ws) {
      ws.close();
    }

    if (reconnectTimeoutRef.current) {
      clearTimeout(reconnectTimeoutRef.current);
      reconnectTimeoutRef.current = null;
    }

    console.debug("Attempting to connect to WebSocket...");
    setWsStatus("connecting");

    const wsUrl = import.meta.env.VITE_WS_URL;
    const websocket = new WebSocket(wsUrl);

    websocket.onopen = () => {
      console.debug("WebSocket connected");
      setWsStatus("connected");
    };

    websocket.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        console.debug("Received sensor data:", data);

        setSensors((prevSensors) => {
          const existingIndex = prevSensors.findIndex((s) => s.id === data.id);
          if (existingIndex >= 0) {
            const updated = [...prevSensors];
            updated[existingIndex] = data;
            return updated;
          }
          return [...prevSensors, data];
        });
      } catch (error) {
        console.error("Error parsing WebSocket message:", error);
      }
    };

    websocket.onerror = (error) => {
      console.error("WebSocket error:", error);
      setWsStatus("disconnected");
    };

    websocket.onclose = () => {
      console.debug("WebSocket disconnected, will attempt reconnect in 3s...");
      setWsStatus("disconnected");

      reconnectTimeoutRef.current = setTimeout(() => {
        connectWebSocket();
      }, 3000);
    };

    setWs(websocket);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const toggleSensorConnection = useCallback(
    (sensorId: string) => {
      if (ws && ws.readyState === WebSocket.OPEN) {
        const sensor = sensors.find((s) => s.id === sensorId);
        if (sensor) {
          const command = sensor.connected ? "disconnect" : "connect";
          const message = JSON.stringify({ command, id: sensorId });
          console.debug("Sending command:", message);
          ws.send(message);
        }
      }
    },
    [ws, sensors]
  );

  useEffect(() => {
    return () => {
      if (reconnectTimeoutRef.current) {
        clearTimeout(reconnectTimeoutRef.current);
      }

      if (ws) {
        ws.close();
      }
    };
  }, [ws]);

  useEffect(() => {
    connectWebSocket();
  }, [connectWebSocket]);

  const filteredSensors = showOnlyConnected
    ? sensors.filter((s) => s.connected)
    : sensors;

  const connectedCount = sensors.filter((s) => s.connected).length;

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader wsStatus={wsStatus} />

      <div className="container mx-auto px-4 py-8 space-y-8">
        <DashboardStats
          connectedCount={connectedCount}
          totalCount={sensors.length}
        />

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Wifi className="h-5 w-5 text-muted-foreground" />
            <h2 className="text-lg font-semibold">Sensors</h2>
          </div>

          <div className="flex items-center gap-3 px-4 py-2.5">
            <Label
              htmlFor="filter-toggle"
              className="text-slate-600 dark:text-slate-400 cursor-pointer"
            >
              Show Connected Only
            </Label>
            <Switch
              id="filter-toggle"
              checked={showOnlyConnected}
              onCheckedChange={setShowOnlyConnected}
            />
          </div>
        </div>
        {filteredSensors.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="rounded-full bg-muted p-6 mb-4">
              <WifiOff className="h-12 w-12 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-semibold mb-2">No Sensors Found</h3>
            <p className="text-muted-foreground max-w-md">
              {wsStatus === "connected"
                ? "Waiting for sensor data..."
                : "No connection found, please reload and try again..."}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredSensors.map((sensor, index) => (
              <motion.div
                key={sensor.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{
                  delay: index * 0.05,
                  duration: 0.2,
                  layout: { duration: 0.2 },
                }}
              >
                <DashboardCard
                  sensor={sensor}
                  onToggleConnection={toggleSensorConnection}
                />
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
