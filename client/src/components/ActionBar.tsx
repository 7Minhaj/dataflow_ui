import { Button } from "@/components/ui/button";
import { Save, CheckCircle, FileOutput, Play, Loader2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface ActionBarProps {
  onSave: () => void;
  onValidate: () => void;
  onGenerate: () => void;
  onRun: () => void;
  isSaving?: boolean;
  isValidating?: boolean;
  isGenerating?: boolean;
  isRunning?: boolean;
  validationStatus?: "valid" | "invalid" | "none";
  pipelineName?: string;
}

export function ActionBar({
  onSave,
  onValidate,
  onGenerate,
  onRun,
  isSaving = false,
  isValidating = false,
  isGenerating = false,
  isRunning = false,
  validationStatus = "none",
  pipelineName,
}: ActionBarProps) {
  return (
    <div className="h-14 border-b border-border bg-background/80 backdrop-blur-md flex items-center justify-between px-4 sticky top-0 z-10">
      <div className="flex items-center gap-2">
        {pipelineName && (
          <>
            <span className="text-sm text-muted-foreground">Pipeline:</span>
            <Badge variant="outline" data-testid="badge-pipeline-name">
              {pipelineName}
            </Badge>
          </>
        )}
      </div>

      <div className="flex items-center gap-2">
        {validationStatus !== "none" && (
          <Badge 
            variant={validationStatus === "valid" ? "default" : "destructive"}
            data-testid="badge-validation-status"
          >
            {validationStatus === "valid" ? "Valid" : "Invalid"}
          </Badge>
        )}

        <Button
          variant="outline"
          size="sm"
          onClick={onSave}
          disabled={isSaving}
          data-testid="button-save"
        >
          {isSaving ? (
            <Loader2 className="h-4 w-4 mr-2 animate-spin" />
          ) : (
            <Save className="h-4 w-4 mr-2" />
          )}
          Save
        </Button>

        <Button
          variant="outline"
          size="sm"
          onClick={onValidate}
          disabled={isValidating}
          data-testid="button-validate"
        >
          {isValidating ? (
            <Loader2 className="h-4 w-4 mr-2 animate-spin" />
          ) : (
            <CheckCircle className="h-4 w-4 mr-2" />
          )}
          Validate
        </Button>

        <Button
          variant="outline"
          size="sm"
          onClick={onGenerate}
          disabled={isGenerating}
          data-testid="button-generate"
        >
          {isGenerating ? (
            <Loader2 className="h-4 w-4 mr-2 animate-spin" />
          ) : (
            <FileOutput className="h-4 w-4 mr-2" />
          )}
          Generate
        </Button>

        <Button
          variant="default"
          size="sm"
          onClick={onRun}
          disabled={isRunning}
          data-testid="button-run"
        >
          {isRunning ? (
            <Loader2 className="h-4 w-4 mr-2 animate-spin" />
          ) : (
            <Play className="h-4 w-4 mr-2" />
          )}
          Run
        </Button>
      </div>
    </div>
  );
}
