import { ValidationPanel } from "../ValidationPanel";

const mockErrors = [
  { line: 12, message: "Missing required field 'globals'", severity: "error" as const },
  { line: 25, message: "Transformation column 'email' not found in source", severity: "warning" as const },
  { line: 18, message: "Invalid YAML syntax", severity: "error" as const },
];

export default function ValidationPanelExample() {
  return (
    <ValidationPanel
      errors={mockErrors}
      onClose={() => console.log("Close validation panel")}
      onJumpToLine={(line) => console.log(`Jump to line ${line}`)}
    />
  );
}
