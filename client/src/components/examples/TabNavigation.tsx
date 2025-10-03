import { TabNavigation } from "../TabNavigation";

const tabs = [
  {
    id: "globals",
    label: "Globals",
    content: (
      <div className="p-4">
        <h3 className="font-semibold mb-2">Global Configuration</h3>
        <p className="text-sm text-muted-foreground">Environment variables and log configuration</p>
      </div>
    ),
  },
  {
    id: "pipeline",
    label: "Pipeline",
    content: (
      <div className="p-4">
        <h3 className="font-semibold mb-2">Pipeline Configuration</h3>
        <p className="text-sm text-muted-foreground">Platform, orchestration, and engine settings</p>
      </div>
    ),
  },
  {
    id: "mappings",
    label: "Mappings",
    content: (
      <div className="p-4">
        <h3 className="font-semibold mb-2">Data Mappings</h3>
        <p className="text-sm text-muted-foreground">Source, target, and transformation configurations</p>
      </div>
    ),
  },
];

export default function TabNavigationExample() {
  return (
    <div className="h-96 border border-border rounded-md">
      <TabNavigation tabs={tabs} />
    </div>
  );
}
