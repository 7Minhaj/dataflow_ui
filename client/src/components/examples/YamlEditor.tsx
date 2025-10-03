import { useState } from "react";
import { YamlEditor } from "../YamlEditor";
import { ThemeProvider } from "../ThemeProvider";

const sampleYaml = `globals:
  env: production
  log_level: INFO

pipeline:
  platform: airflow
  orchestration: dag
  engine: spark

mappings:
  - from:
      type: csv
      path: /data/input.csv
    to:
      type: csv
      path: /data/output.csv
    transformations:
      - type: filter
        column: status
        value: active
      - type: lower
        column: email`;

export default function YamlEditorExample() {
  const [content, setContent] = useState(sampleYaml);

  return (
    <ThemeProvider>
      <div className="h-screen">
        <YamlEditor value={content} onChange={(val) => setContent(val || "")} />
      </div>
    </ThemeProvider>
  );
}
