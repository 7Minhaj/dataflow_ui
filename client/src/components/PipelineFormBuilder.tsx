import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Plus, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface PipelineFormBuilderProps {
  onSubmit: (config: any) => void;
  onCancel: () => void;
}

export function PipelineFormBuilder({ onSubmit, onCancel }: PipelineFormBuilderProps) {
  const [pipelineName, setPipelineName] = useState("");
  const [activeTab, setActiveTab] = useState("globals");
  
  // Globals
  const [env, setEnv] = useState("production");
  const [logLevel, setLogLevel] = useState("INFO");
  
  // Pipeline
  const [platform, setPlatform] = useState("airflow");
  const [orchestration, setOrchestration] = useState("dag");
  const [engine, setEngine] = useState("spark");
  
  // From (Source)
  const [fromStoreType, setFromStoreType] = useState<string>("local");
  const [fromDataFormatType, setFromDataFormatType] = useState<string>("csv");
  const [fromInputPath, setFromInputPath] = useState("");
  
  // From - CSV specific
  const [fromDelimiter, setFromDelimiter] = useState(",");
  const [fromEncoding, setFromEncoding] = useState("utf-8");
  const [fromHeader, setFromHeader] = useState("0");
  
  // From - API specific
  const [fromApiUrl, setFromApiUrl] = useState("");
  const [fromAuthType, setFromAuthType] = useState("none");
  const [fromApiToken, setFromApiToken] = useState("");
  const [fromDataPath, setFromDataPath] = useState("");
  
  // To (Target)
  const [toStoreType, setToStoreType] = useState<string>("local");
  const [toDataFormatType, setToDataFormatType] = useState<string>("csv");
  const [toOutputPath, setToOutputPath] = useState("");
  const [toDelimiter, setToDelimiter] = useState(",");
  const [toFileName, setToFileName] = useState("output_{${entity}$}");
  
  // Transformations
  const [transformations, setTransformations] = useState<any[]>([]);

  const handleAddTransformation = () => {
    setTransformations([...transformations, { type: "filter", name: "", dependency: "__first__" }]);
  };

  const handleRemoveTransformation = (index: number) => {
    setTransformations(transformations.filter((_, i) => i !== index));
  };

  const handleTransformationChange = (index: number, field: string, value: any) => {
    const updated = [...transformations];
    updated[index] = { ...updated[index], [field]: value };
    setTransformations(updated);
  };

  const handleSubmit = () => {
    const fromConfig: any = {
      store: {
        type: fromStoreType,
        ...(fromStoreType === "local" && { input_path: fromInputPath }),
        ...(fromStoreType === "api" && { 
          url: fromApiUrl,
          authentication_type: fromAuthType,
          ...(fromAuthType === "bearer" && { auth_config: { token: fromApiToken } })
        })
      },
      data_format: {
        type: fromDataFormatType,
        ...(fromDataFormatType === "csv" && {
          delimiter: fromDelimiter,
          encoding: fromEncoding,
          header: fromHeader !== "none" ? parseInt(fromHeader) : null
        })
      },
      ...(fromStoreType === "api" && { data_path: fromDataPath })
    };

    const toConfig: any = {
      store: {
        type: toStoreType,
        ...(toStoreType === "local" && { output_path: toOutputPath })
      },
      data_format: {
        type: toDataFormatType,
        ...(toDataFormatType === "csv" && {
          delimiter: toDelimiter,
          file_name: toFileName
        })
      }
    };

    const config = {
      globals: {
        env,
        log_level: logLevel
      },
      pipeline: {
        platform,
        orchestration,
        engine
      },
      mappings: [{
        from: fromConfig,
        to: toConfig,
        transformations: transformations.map(t => ({
          type: t.type,
          transformation_name: t.name,
          dependency: t.dependency,
          ...(t.column && { column: t.column }),
          ...(t.value && { value: t.value })
        }))
      }]
    };

    onSubmit({
      name: pipelineName,
      config
    });
  };

  return (
    <div className="h-full flex flex-col">
      <ScrollArea className="flex-1">
        <div className="p-6 space-y-6">
          <div className="space-y-2">
            <Label htmlFor="pipeline-name">Pipeline Name *</Label>
            <Input
              id="pipeline-name"
              placeholder="pipeline_my_config.yaml"
              value={pipelineName}
              onChange={(e) => setPipelineName(e.target.value)}
              data-testid="input-pipeline-name"
            />
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="globals" data-testid="tab-globals">Globals</TabsTrigger>
              <TabsTrigger value="pipeline" data-testid="tab-pipeline">Pipeline</TabsTrigger>
              <TabsTrigger value="source" data-testid="tab-source">Source</TabsTrigger>
              <TabsTrigger value="target" data-testid="tab-target">Target</TabsTrigger>
            </TabsList>

            <TabsContent value="globals" className="space-y-4 mt-4">
              <div className="space-y-2">
                <Label htmlFor="env">Environment</Label>
                <Select value={env} onValueChange={setEnv}>
                  <SelectTrigger id="env" data-testid="select-env">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="production">Production</SelectItem>
                    <SelectItem value="staging">Staging</SelectItem>
                    <SelectItem value="development">Development</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="log-level">Log Level</Label>
                <Select value={logLevel} onValueChange={setLogLevel}>
                  <SelectTrigger id="log-level" data-testid="select-log-level">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="DEBUG">DEBUG</SelectItem>
                    <SelectItem value="INFO">INFO</SelectItem>
                    <SelectItem value="WARNING">WARNING</SelectItem>
                    <SelectItem value="ERROR">ERROR</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </TabsContent>

            <TabsContent value="pipeline" className="space-y-4 mt-4">
              <div className="space-y-2">
                <Label htmlFor="platform">Platform</Label>
                <Select value={platform} onValueChange={setPlatform}>
                  <SelectTrigger id="platform" data-testid="select-platform">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="airflow">Airflow</SelectItem>
                    <SelectItem value="luigi">Luigi</SelectItem>
                    <SelectItem value="prefect">Prefect</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="orchestration">Orchestration</Label>
                <Select value={orchestration} onValueChange={setOrchestration}>
                  <SelectTrigger id="orchestration" data-testid="select-orchestration">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="dag">DAG</SelectItem>
                    <SelectItem value="workflow">Workflow</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="engine">Engine</Label>
                <Select value={engine} onValueChange={setEngine}>
                  <SelectTrigger id="engine" data-testid="select-engine">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="spark">Spark</SelectItem>
                    <SelectItem value="python">Python</SelectItem>
                    <SelectItem value="pandas">Pandas</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </TabsContent>

            <TabsContent value="source" className="space-y-4 mt-4">
              <div className="space-y-2">
                <Label htmlFor="from-store-type">Store Type *</Label>
                <Select value={fromStoreType} onValueChange={setFromStoreType}>
                  <SelectTrigger id="from-store-type" data-testid="select-from-store-type">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="local">Local</SelectItem>
                    <SelectItem value="s3">S3</SelectItem>
                    <SelectItem value="api">API</SelectItem>
                    <SelectItem value="jdbc">JDBC</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {fromStoreType === "local" && (
                <div className="space-y-2">
                  <Label htmlFor="from-input-path">Input Path *</Label>
                  <Input
                    id="from-input-path"
                    placeholder="/data/input/"
                    value={fromInputPath}
                    onChange={(e) => setFromInputPath(e.target.value)}
                    data-testid="input-from-path"
                  />
                </div>
              )}

              {fromStoreType === "api" && (
                <>
                  <div className="space-y-2">
                    <Label htmlFor="from-api-url">API URL *</Label>
                    <Input
                      id="from-api-url"
                      placeholder="https://api.example.com/data"
                      value={fromApiUrl}
                      onChange={(e) => setFromApiUrl(e.target.value)}
                      data-testid="input-from-api-url"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="from-auth-type">Authentication Type</Label>
                    <Select value={fromAuthType} onValueChange={setFromAuthType}>
                      <SelectTrigger id="from-auth-type" data-testid="select-from-auth-type">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="none">None</SelectItem>
                        <SelectItem value="bearer">Bearer Token</SelectItem>
                        <SelectItem value="basic">Basic Auth</SelectItem>
                        <SelectItem value="apikey">API Key</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {fromAuthType === "bearer" && (
                    <div className="space-y-2">
                      <Label htmlFor="from-api-token">Bearer Token *</Label>
                      <Input
                        id="from-api-token"
                        type="password"
                        placeholder="your_token_here"
                        value={fromApiToken}
                        onChange={(e) => setFromApiToken(e.target.value)}
                        data-testid="input-from-token"
                      />
                    </div>
                  )}

                  <div className="space-y-2">
                    <Label htmlFor="from-data-path">Data Path (JSONPath)</Label>
                    <Input
                      id="from-data-path"
                      placeholder="data.results"
                      value={fromDataPath}
                      onChange={(e) => setFromDataPath(e.target.value)}
                      data-testid="input-from-data-path"
                    />
                  </div>
                </>
              )}

              <div className="space-y-2">
                <Label htmlFor="from-data-format">Data Format *</Label>
                <Select value={fromDataFormatType} onValueChange={setFromDataFormatType}>
                  <SelectTrigger id="from-data-format" data-testid="select-from-data-format">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="csv">CSV</SelectItem>
                    <SelectItem value="json">JSON</SelectItem>
                    <SelectItem value="parquet">Parquet</SelectItem>
                    <SelectItem value="delta">Delta</SelectItem>
                    <SelectItem value="excel">Excel</SelectItem>
                    <SelectItem value="xml">XML</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {fromDataFormatType === "csv" && (
                <>
                  <div className="space-y-2">
                    <Label htmlFor="from-delimiter">Delimiter</Label>
                    <Input
                      id="from-delimiter"
                      placeholder=","
                      value={fromDelimiter}
                      onChange={(e) => setFromDelimiter(e.target.value)}
                      data-testid="input-from-delimiter"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="from-encoding">Encoding</Label>
                    <Input
                      id="from-encoding"
                      placeholder="utf-8"
                      value={fromEncoding}
                      onChange={(e) => setFromEncoding(e.target.value)}
                      data-testid="input-from-encoding"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="from-header">Header Row</Label>
                    <Select value={fromHeader} onValueChange={setFromHeader}>
                      <SelectTrigger id="from-header" data-testid="select-from-header">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="0">Row 0 (first row)</SelectItem>
                        <SelectItem value="1">Row 1</SelectItem>
                        <SelectItem value="none">No header</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </>
              )}
            </TabsContent>

            <TabsContent value="target" className="space-y-4 mt-4">
              <div className="space-y-2">
                <Label htmlFor="to-store-type">Store Type *</Label>
                <Select value={toStoreType} onValueChange={setToStoreType}>
                  <SelectTrigger id="to-store-type" data-testid="select-to-store-type">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="local">Local</SelectItem>
                    <SelectItem value="s3">S3</SelectItem>
                    <SelectItem value="jdbc">JDBC</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {toStoreType === "local" && (
                <div className="space-y-2">
                  <Label htmlFor="to-output-path">Output Path *</Label>
                  <Input
                    id="to-output-path"
                    placeholder="/data/output/"
                    value={toOutputPath}
                    onChange={(e) => setToOutputPath(e.target.value)}
                    data-testid="input-to-path"
                  />
                </div>
              )}

              <div className="space-y-2">
                <Label htmlFor="to-data-format">Data Format *</Label>
                <Select value={toDataFormatType} onValueChange={setToDataFormatType}>
                  <SelectTrigger id="to-data-format" data-testid="select-to-data-format">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="csv">CSV</SelectItem>
                    <SelectItem value="json">JSON</SelectItem>
                    <SelectItem value="parquet">Parquet</SelectItem>
                    <SelectItem value="delta">Delta</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {toDataFormatType === "csv" && (
                <>
                  <div className="space-y-2">
                    <Label htmlFor="to-delimiter">Delimiter</Label>
                    <Input
                      id="to-delimiter"
                      placeholder=","
                      value={toDelimiter}
                      onChange={(e) => setToDelimiter(e.target.value)}
                      data-testid="input-to-delimiter"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="to-filename">File Name Pattern</Label>
                    <Input
                      id="to-filename"
                      placeholder="output_{${entity}$}"
                      value={toFileName}
                      onChange={(e) => setToFileName(e.target.value)}
                      data-testid="input-to-filename"
                    />
                  </div>
                </>
              )}
            </TabsContent>
          </Tabs>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Label>Transformations</Label>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleAddTransformation}
                data-testid="button-add-transformation"
              >
                <Plus className="h-4 w-4 mr-2" />
                Add Transformation
              </Button>
            </div>

            {transformations.map((t, index) => (
              <div key={index} className="p-4 border border-border rounded-md space-y-3">
                <div className="flex items-center justify-between">
                  <Badge variant="outline">Transformation {index + 1}</Badge>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => handleRemoveTransformation(index)}
                    data-testid={`button-remove-transformation-${index}`}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-2">
                    <Label>Type</Label>
                    <Select
                      value={t.type}
                      onValueChange={(value) => handleTransformationChange(index, "type", value)}
                    >
                      <SelectTrigger data-testid={`select-transformation-type-${index}`}>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="filter">Filter Records</SelectItem>
                        <SelectItem value="lower">Lowercase</SelectItem>
                        <SelectItem value="upper">Uppercase</SelectItem>
                        <SelectItem value="rename_column">Rename Column</SelectItem>
                        <SelectItem value="drop_column">Drop Column</SelectItem>
                        <SelectItem value="add_column">Add Column</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>Name</Label>
                    <Input
                      placeholder="transformation_name"
                      value={t.name}
                      onChange={(e) => handleTransformationChange(index, "name", e.target.value)}
                      data-testid={`input-transformation-name-${index}`}
                    />
                  </div>

                  {(t.type === "filter" || t.type === "lower" || t.type === "upper") && (
                    <div className="space-y-2">
                      <Label>Column</Label>
                      <Input
                        placeholder="column_name"
                        value={t.column || ""}
                        onChange={(e) => handleTransformationChange(index, "column", e.target.value)}
                        data-testid={`input-transformation-column-${index}`}
                      />
                    </div>
                  )}

                  {t.type === "filter" && (
                    <div className="space-y-2">
                      <Label>Value</Label>
                      <Input
                        placeholder="filter_value"
                        value={t.value || ""}
                        onChange={(e) => handleTransformationChange(index, "value", e.target.value)}
                        data-testid={`input-transformation-value-${index}`}
                      />
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </ScrollArea>

      <div className="border-t border-border p-4 flex items-center justify-end gap-3">
        <Button variant="outline" onClick={onCancel} data-testid="button-cancel">
          Cancel
        </Button>
        <Button onClick={handleSubmit} disabled={!pipelineName} data-testid="button-create-pipeline">
          Create Pipeline
        </Button>
      </div>
    </div>
  );
}
