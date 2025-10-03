import { useEffect, useRef } from "react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Terminal } from "lucide-react";

interface LogEntry {
  timestamp: string;
  level: "INFO" | "ERROR" | "WARNING" | "SUCCESS";
  message: string;
}

interface LogDisplayProps {
  logs: LogEntry[];
  title?: string;
}

export function LogDisplay({ logs, title = "Execution Logs" }: LogDisplayProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  const getLevelColor = (level: LogEntry["level"]) => {
    switch (level) {
      case "ERROR":
        return "text-destructive";
      case "WARNING":
        return "text-chart-3";
      case "SUCCESS":
        return "text-chart-2";
      default:
        return "text-foreground";
    }
  };

  return (
    <div className="h-full flex flex-col bg-[#1a1a1a] rounded-md border border-border">
      <div className="flex items-center gap-2 px-3 py-2 border-b border-border bg-card">
        <Terminal className="h-4 w-4 text-muted-foreground" />
        <span className="text-sm font-medium">{title}</span>
      </div>
      <ScrollArea className="flex-1" ref={scrollRef}>
        <div className="p-3 font-mono text-xs space-y-1">
          {logs.length === 0 ? (
            <div className="text-muted-foreground">No logs yet. Run a pipeline to see output.</div>
          ) : (
            logs.map((log, index) => (
              <div key={index} className="flex gap-3" data-testid={`log-entry-${index}`}>
                <span className="text-muted-foreground">[{log.timestamp}]</span>
                <span className={`font-semibold ${getLevelColor(log.level)}`}>
                  {log.level}
                </span>
                <span className="text-foreground">{log.message}</span>
              </div>
            ))
          )}
        </div>
      </ScrollArea>
    </div>
  );
}
