import { useState } from "react";
import { PipelineSidebar } from "@/components/PipelineSidebar";
import { YamlEditor } from "@/components/YamlEditor";
import { ActionBar } from "@/components/ActionBar";
import { ValidationPanel } from "@/components/ValidationPanel";
import { LogDisplay } from "@/components/LogDisplay";
import { AppHeader } from "@/components/AppHeader";
import { AppFooter } from "@/components/AppFooter";
import { TabNavigation } from "@/components/TabNavigation";

const mockPipelines = [
  { id: "1", name: "pipeline_csv_to_csv.yaml", path: "/pipelines/pipeline_csv_to_csv.yaml" },
  { id: "2", name: "pipeline_json_transform.yaml", path: "/pipelines/pipeline_json_transform.yaml" },
  { id: "3", name: "pipeline_data_cleaner.yaml", path: "/pipelines/pipeline_data_cleaner.yaml" },
  { id: "4", name: "pipeline_etl_main.yaml", path: "/pipelines/pipeline_etl_main.yaml" },
  { id: "5", name: "pipeline_aggregator.yaml", path: "/pipelines/pipeline_aggregator.yaml" },
];

const sampleYaml = `globals:
  env: production
  log_level: INFO
  log_format: json

pipeline:
  platform: airflow
  orchestration: dag
  engine: spark
  schedule: "0 */6 * * *"

mappings:
  - from:
      type: csv
      path: /data/input/customers.csv
      delimiter: ","
    to:
      type: csv
      path: /data/output/processed_customers.csv
    transformations:
      - type: filter
        column: status
        value: active
      - type: lower
        column: email
      - type: trim
        columns: [first_name, last_name]
`;

export default function Home() {
  const [selectedPipeline, setSelectedPipeline] = useState<string | null>("1");
  const [yamlContent, setYamlContent] = useState(sampleYaml);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [showValidation, setShowValidation] = useState(false);
  const [validationStatus, setValidationStatus] = useState<"valid" | "invalid" | "none">("none");
  const [validationErrors, setValidationErrors] = useState<any[]>([]);
  const [logs, setLogs] = useState<any[]>([]);
  const [isRunning, setIsRunning] = useState(false);

  const handleSave = () => {
    console.log("Saving pipeline...");
    const timestamp = new Date().toLocaleTimeString();
    setLogs(prev => [...prev, {
      timestamp,
      level: "SUCCESS",
      message: "Pipeline saved successfully"
    }]);
  };

  const handleValidate = () => {
    console.log("Validating YAML...");
    const hasGlobals = yamlContent.includes("globals:");
    const hasPipeline = yamlContent.includes("pipeline:");
    const hasMappings = yamlContent.includes("mappings:");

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
  };

  const handleGenerate = () => {
    console.log("Generating pipeline...");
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
    console.log("Running pipeline...");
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
        message: "Loading configuration from pipeline_csv_to_csv.yaml"
      }]);
    }, 500);

    setTimeout(() => {
      setLogs(prev => [...prev, {
        timestamp: new Date().toLocaleTimeString(),
        level: "INFO",
        message: "Reading source: /data/input/customers.csv"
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

  const selectedPipelineData = mockPipelines.find(p => p.id === selectedPipeline);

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
        <PipelineSidebar
          pipelines={mockPipelines}
          selectedPipeline={selectedPipeline}
          onSelectPipeline={setSelectedPipeline}
          isCollapsed={sidebarCollapsed}
        />

        <div className="flex-1 flex flex-col">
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
        </div>
      </div>

      <AppFooter
        connectionStatus="connected"
        lastSaved="Just now"
        position={{ line: 1, column: 1 }}
      />
    </div>
  );
}
