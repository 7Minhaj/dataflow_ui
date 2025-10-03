import { useState } from "react";
import { ActionBar } from "../ActionBar";

export default function ActionBarExample() {
  const [validationStatus, setValidationStatus] = useState<"valid" | "invalid" | "none">("none");

  return (
    <ActionBar
      onSave={() => console.log("Save triggered")}
      onValidate={() => {
        console.log("Validate triggered");
        setValidationStatus("valid");
      }}
      onGenerate={() => console.log("Generate triggered")}
      onRun={() => console.log("Run triggered")}
      validationStatus={validationStatus}
      pipelineName="pipeline_csv_to_csv.yaml"
    />
  );
}
