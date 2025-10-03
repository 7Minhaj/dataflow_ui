import { LogDisplay } from "../LogDisplay";

const mockLogs = [
  { timestamp: "10:23:15", level: "INFO" as const, message: "Pipeline execution started" },
  { timestamp: "10:23:16", level: "INFO" as const, message: "Loading configuration from pipeline_csv_to_csv.yaml" },
  { timestamp: "10:23:17", level: "INFO" as const, message: "Reading source: /data/input.csv" },
  { timestamp: "10:23:18", level: "WARNING" as const, message: "Column 'status' has 3 null values" },
  { timestamp: "10:23:19", level: "INFO" as const, message: "Applying transformation: filter on status" },
  { timestamp: "10:23:20", level: "INFO" as const, message: "Applying transformation: lowercase on email" },
  { timestamp: "10:23:21", level: "SUCCESS" as const, message: "Pipeline completed successfully" },
];

export default function LogDisplayExample() {
  return (
    <div className="h-96 p-4">
      <LogDisplay logs={mockLogs} />
    </div>
  );
}
