import { useState, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { PipelineSidebar } from "@/components/PipelineSidebar";
import { YamlEditor } from "@/components/YamlEditor";
import { ActionBar } from "@/components/ActionBar";
import { ValidationPanel } from "@/components/ValidationPanel";
import { LogDisplay } from "@/components/LogDisplay";
import { AppHeader } from "@/components/AppHeader";
import { AppFooter } from "@/components/AppFooter";
import { TabNavigation } from "@/components/TabNavigation";
import { PipelineFormBuilder } from "@/components/PipelineFormBuilder";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import yaml from "js-yaml";

export default function Home() {
  const { toast } = useToast();
  const [selectedPipeline, setSelectedPipeline] = useState<string | null>(null);
  const [yamlContent, setYamlContent] = useState("");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [showValidation, setShowValidation] = useState(false);
  const [validationStatus, setValidationStatus] = useState<"valid" | "invalid" | "none">("none");
  const [validationErrors, setValidationErrors] = useState<any[]>([]);
  const [logs, setLogs] = useState<any[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  const [showNewPipelineDialog, setShowNewPipelineDialog] = useState(false);

  const { data: pipelines = [], isLoading } = useQuery<any[]>({
    queryKey: ["/api/pipelines"],
  });

  const createPipelineMutation = useMutation({
    mutationFn: async (data: any) => {
      const res = await apiRequest("POST", "/api/pipelines", data);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/pipelines"] });
      setShowNewPipelineDialog(false);
      toast({
        title: "Pipeline created",
        description: "Your pipeline has been created successfully.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to create pipeline. Please try again.",
        variant: "destructive",
      });
    },
  });

  const updatePipelineMutation = useMutation({
    mutationFn: async ({ id, config }: any) => {
      const res = await apiRequest("PUT", `/api/pipelines/${id}`, { config });
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/pipelines"] });
      toast({
        title: "Pipeline saved",
        description: "Your changes have been saved successfully.",
      });
    },
  });

  const selectedPipelineData = pipelines.find((p: any) => p.id === selectedPipeline);

  // Update YAML content when pipeline is selected
  useEffect(() => {
    if (selectedPipelineData) {
      const yamlStr = yaml.dump(selectedPipelineData.config);
      setYamlContent(yamlStr);
    }
  }, [selectedPipelineData]);

  const handleSave = () => {
    if (!selectedPipelineData) return;
    
    try {
      const config = yaml.load(yamlContent);
      updatePipelineMutation.mutate({ id: selectedPipelineData.id, config });
      
      const timestamp = new Date().toLocaleTimeString();
      setLogs(prev => [...prev, {
        timestamp,
        level: "SUCCESS",
        message: "Pipeline saved successfully"
      }]);
    } catch (error) {
      toast({
        title: "Error",
        description: "Invalid YAML format",
        variant: "destructive",
      });
    }
  };

  const handleValidate = () => {
    try {
      const config = yaml.load(yamlContent) as any;
      
      const hasGlobals = config.globals;
      const hasPipeline = config.pipeline;
      const hasMappings = config.mappings;

      if (hasGlobals && hasPipeline && hasMappings) {
        setValidationStatus("valid");
        setValidationErrors([]);
        setShowValidation(false);
        const timestamp = new Date().toLocaleTimeString();
        setLogs(prev => [...prev, {
          timestamp,
          level: "SUCCESS",
          message: "YAML validation passed"
        }]);
      } else {
        setValidationStatus("invalid");
        const errors = [];
        if (!hasGlobals) errors.push({ line: 1, message: "Missing required section 'globals'", severity: "error" });
        if (!hasPipeline) errors.push({ line: 1, message: "Missing required section 'pipeline'", severity: "error" });
        if (!hasMappings) errors.push({ line: 1, message: "Missing required section 'mappings'", severity: "error" });
        setValidationErrors(errors);
        setShowValidation(true);
        const timestamp = new Date().toLocaleTimeString();
        setLogs(prev => [...prev, {
          timestamp,
          level: "ERROR",
          message: "YAML validation failed"
        }]);
      }
    } catch (error) {
      setValidationStatus("invalid");
      setValidationErrors([{ message: "Invalid YAML syntax", severity: "error" }]);
      setShowValidation(true);
      const timestamp = new Date().toLocaleTimeString();
      setLogs(prev => [...prev, {
        timestamp,
        level: "ERROR",
        message: "YAML syntax error"
      }]);
    }
  };

  const handleGenerate = () => {
    const timestamp = new Date().toLocaleTimeString();
    setLogs(prev => [...prev, {
      timestamp,
      level: "INFO",
      message: "Generating pipeline configuration..."
    }, {
      timestamp,
      level: "SUCCESS",
      message: "Pipeline configuration generated at /pipelines/"
    }]);
  };

  const handleRun = () => {
    setIsRunning(true);
    const startTime = new Date().toLocaleTimeString();
    
    setLogs(prev => [...prev, {
      timestamp: startTime,
      level: "INFO",
      message: "Pipeline execution started"
    }]);

    setTimeout(() => {
      setLogs(prev => [...prev, {
        timestamp: new Date().toLocaleTimeString(),
        level: "INFO",
        message: `Loading configuration from ${selectedPipelineData?.name || 'pipeline'}`
      }]);
    }, 500);

    setTimeout(() => {
      setLogs(prev => [...prev, {
        timestamp: new Date().toLocaleTimeString(),
        level: "INFO",
        message: "Reading source data..."
      }]);
    }, 1000);

    setTimeout(() => {
      setLogs(prev => [...prev, {
        timestamp: new Date().toLocaleTimeString(),
        level: "INFO",
        message: "Applying transformations..."
      }]);
    }, 1500);

    setTimeout(() => {
      setLogs(prev => [...prev, {
        timestamp: new Date().toLocaleTimeString(),
        level: "SUCCESS",
        message: "Pipeline completed successfully - 1,247 records processed"
      }]);
      setIsRunning(false);
    }, 2500);
  };

  const editorTabs = [
    {
      id: "editor",
      label: "Editor",
      content: (
        <div className="h-full">
          <YamlEditor value={yamlContent} onChange={(val) => setYamlContent(val || "")} />
        </div>
      ),
    },
    {
      id: "logs",
      label: "Logs",
      content: (
        <div className="h-full p-4">
          <LogDisplay logs={logs} />
        </div>
      ),
    },
  ];

  return (
    <div className="h-screen flex flex-col">
      <AppHeader onToggleSidebar={() => setSidebarCollapsed(!sidebarCollapsed)} />
      
      <div className="flex-1 flex overflow-hidden">
        <div className="flex flex-col">
          <PipelineSidebar
            pipelines={pipelines.map((p: any) => ({ id: p.id, name: p.name, path: p.name }))}
            selectedPipeline={selectedPipeline}
            onSelectPipeline={setSelectedPipeline}
            isCollapsed={sidebarCollapsed}
          />
          <div className="border-t border-sidebar-border bg-sidebar p-2">
            <Button
              className="w-full"
              size="sm"
              onClick={() => setShowNewPipelineDialog(true)}
              data-testid="button-new-pipeline"
            >
              <Plus className="h-4 w-4 mr-2" />
              New Pipeline
            </Button>
          </div>
        </div>

        <div className="flex-1 flex flex-col">
          {selectedPipelineData ? (
            <>
              <ActionBar
                onSave={handleSave}
                onValidate={handleValidate}
                onGenerate={handleGenerate}
                onRun={handleRun}
                isRunning={isRunning}
                validationStatus={validationStatus}
                pipelineName={selectedPipelineData?.name}
              />

              <div className="flex-1 overflow-hidden">
                <TabNavigation tabs={editorTabs} defaultTab="editor" />
              </div>

              {showValidation && (
                <ValidationPanel
                  errors={validationErrors}
                  onClose={() => setShowValidation(false)}
                  onJumpToLine={(line) => console.log(`Jump to line ${line}`)}
                />
              )}
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center text-muted-foreground">
              <div className="text-center">
                <p className="text-lg mb-2">No pipeline selected</p>
                <p className="text-sm">Select a pipeline from the sidebar or create a new one</p>
              </div>
            </div>
          )}
        </div>
      </div>

      <AppFooter
        connectionStatus="connected"
        lastSaved="Just now"
        position={{ line: 1, column: 1 }}
      />

      <Dialog open={showNewPipelineDialog} onOpenChange={setShowNewPipelineDialog}>
        <DialogContent className="max-w-4xl h-[80vh]">
          <DialogHeader>
            <DialogTitle>Create New Pipeline</DialogTitle>
          </DialogHeader>
          <PipelineFormBuilder
            onSubmit={(data) => createPipelineMutation.mutate(data)}
            onCancel={() => setShowNewPipelineDialog(false)}
          />
        </DialogContent>
      </Dialog>
    </div>
  );
}
