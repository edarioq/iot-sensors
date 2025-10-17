import { HouseWifi, Loader2 } from "lucide-react";
import { ThemeToggle } from "../../components/ThemeToggle";
import type { WebSocketStatus } from "../../types/web-socket";

interface Props {
  wsStatus: WebSocketStatus;
}

export function DashboardHeader({ wsStatus }: Props) {
  return (
    <header className="border-b bg-card">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-primary p-2">
              <HouseWifi className="h-6 w-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight">IoT Monitor</h1>
              <p className="text-sm text-muted-foreground">
                Real-time sensor dashboard
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 px-3 py-2 rounded-lg ">
              {wsStatus === "connecting" && (
                <>
                  <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
                  <span className="text-sm font-medium">Connecting...</span>
                </>
              )}
              {wsStatus === "connected" && (
                <>
                  <div className="h-2 w-2 rounded-full bg-accent animate-pulse" />
                  <span className="text-sm font-medium">Connected</span>
                </>
              )}
              {wsStatus === "disconnected" && (
                <>
                  <div className="h-2 w-2 rounded-full bg-destructive" />
                  <span className="text-sm font-medium">Disconnected</span>
                </>
              )}
            </div>

            <ThemeToggle />
          </div>
        </div>
      </div>
    </header>
  );
}
