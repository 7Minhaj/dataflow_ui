import { useState } from "react";
import { PipelineSidebar } from "../PipelineSidebar";

const mockPipelines = [
  { id: "1", name: "pipeline_csv_to_csv.yaml", path: "/pipelines/pipeline_csv_to_csv.yaml" },
  { id: "2", name: "pipeline_json_transform.yaml", path: "/pipelines/pipeline_json_transform.yaml" },
  { id: "3", name: "pipeline_data_cleaner.yaml", path: "/pipelines/pipeline_data_cleaner.yaml" },
  { id: "4", name: "pipeline_etl_main.yaml", path: "/pipelines/pipeline_etl_main.yaml" },
];

export default function PipelineSidebarExample() {
  const [selected, setSelected] = useState<string | null>("1");

  return (
    <div className="h-screen">
      <PipelineSidebar
        pipelines={mockPipelines}
        selectedPipeline={selected}
        onSelectPipeline={setSelected}
      />
    </div>
  );
}
