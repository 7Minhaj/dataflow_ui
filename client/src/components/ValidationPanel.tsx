import { useState } from "react";
import { AlertCircle, ChevronDown, ChevronUp, AlertTriangle, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";

interface ValidationError {
  line?: number;
  message: string;
  severity: "error" | "warning";
}

interface ValidationPanelProps {
  errors: ValidationError[];
  onClose: () => void;
  onJumpToLine?: (line: number) => void;
}

export function ValidationPanel({ errors, onClose, onJumpToLine }: ValidationPanelProps) {
  const [isExpanded, setIsExpanded] = useState(true);

  const errorCount = errors.filter(e => e.severity === "error").length;
  const warningCount = errors.filter(e => e.severity === "warning").length;

  return (
    <div className="border-t border-border bg-card">
      <div className="flex items-center justify-between px-4 py-2 border-b border-card-border">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="hover-elevate active-elevate-2 rounded-md p-1"
            data-testid="button-toggle-validation"
          >
            {isExpanded ? (
              <ChevronDown className="h-4 w-4" />
            ) : (
              <ChevronUp className="h-4 w-4" />
            )}
          </button>
          <span className="text-sm font-medium">Validation Results</span>
          {errorCount > 0 && (
            <span className="text-xs text-destructive flex items-center gap-1">
              <AlertCircle className="h-3 w-3" />
              {errorCount} error{errorCount !== 1 ? "s" : ""}
            </span>
          )}
          {warningCount > 0 && (
            <span className="text-xs text-chart-3 flex items-center gap-1">
              <AlertTriangle className="h-3 w-3" />
              {warningCount} warning{warningCount !== 1 ? "s" : ""}
            </span>
          )}
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={onClose}
          className="h-6 w-6"
          data-testid="button-close-validation"
        >
          <X className="h-4 w-4" />
        </Button>
      </div>

      {isExpanded && (
        <ScrollArea className="max-h-64">
          <div className="p-2 space-y-1">
            {errors.map((error, index) => (
              <button
                key={index}
                onClick={() => error.line && onJumpToLine?.(error.line)}
                className="w-full flex items-start gap-3 px-3 py-2 rounded-md text-sm hover-elevate active-elevate-2 text-left"
                data-testid={`error-item-${index}`}
              >
                {error.severity === "error" ? (
                  <AlertCircle className="h-4 w-4 text-destructive mt-0.5 flex-shrink-0" />
                ) : (
                  <AlertTriangle className="h-4 w-4 text-chart-3 mt-0.5 flex-shrink-0" />
                )}
                <div className="flex-1 min-w-0">
                  {error.line && (
                    <span className="text-muted-foreground mr-2">Line {error.line}:</span>
                  )}
                  <span className={error.severity === "error" ? "text-destructive" : "text-chart-3"}>
                    {error.message}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </ScrollArea>
      )}
    </div>
  );
}
