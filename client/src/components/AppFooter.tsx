import { Circle } from "lucide-react";

interface AppFooterProps {
  connectionStatus?: "connected" | "disconnected";
  lastSaved?: string;
  position?: { line: number; column: number };
}

export function AppFooter({ 
  connectionStatus = "connected", 
  lastSaved,
  position 
}: AppFooterProps) {
  return (
    <footer className="h-8 border-t border-border bg-sidebar flex items-center justify-between px-4 text-xs">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <Circle
            className={`h-2 w-2 fill-current ${
              connectionStatus === "connected" ? "text-chart-2" : "text-destructive"
            }`}
            data-testid="status-connection"
          />
          <span className="text-muted-foreground">
            {connectionStatus === "connected" ? "Connected" : "Disconnected"}
          </span>
        </div>
        {lastSaved && (
          <span className="text-muted-foreground" data-testid="text-last-saved">
            Last saved: {lastSaved}
          </span>
        )}
      </div>

      <div className="flex items-center gap-4">
        {position && (
          <span className="text-muted-foreground" data-testid="text-cursor-position">
            Ln {position.line}, Col {position.column}
          </span>
        )}
        <span className="text-muted-foreground">YAML</span>
      </div>
    </footer>
  );
}
