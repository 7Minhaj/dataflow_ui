import { useState } from "react";
import { FileText, ChevronRight, ChevronDown, Folder, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";

interface Pipeline {
  id: string;
  name: string;
  path: string;
}

interface PipelineSidebarProps {
  pipelines: Pipeline[];
  selectedPipeline: string | null;
  onSelectPipeline: (pipelineId: string) => void;
  isCollapsed?: boolean;
}

export function PipelineSidebar({ 
  pipelines, 
  selectedPipeline, 
  onSelectPipeline,
  isCollapsed = false 
}: PipelineSidebarProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedFolders, setExpandedFolders] = useState<Set<string>>(new Set(["root"]));

  const filteredPipelines = pipelines.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const toggleFolder = (folder: string) => {
    const newExpanded = new Set(expandedFolders);
    if (newExpanded.has(folder)) {
      newExpanded.delete(folder);
    } else {
      newExpanded.add(folder);
    }
    setExpandedFolders(newExpanded);
  };

  if (isCollapsed) {
    return (
      <div className="w-16 border-r border-sidebar-border bg-sidebar flex flex-col items-center py-4 gap-3">
        {pipelines.slice(0, 5).map((pipeline) => (
          <Button
            key={pipeline.id}
            variant="ghost"
            size="icon"
            className={selectedPipeline === pipeline.id ? "bg-sidebar-accent" : ""}
            onClick={() => onSelectPipeline(pipeline.id)}
            data-testid={`button-pipeline-${pipeline.id}`}
          >
            <FileText className="h-4 w-4" />
          </Button>
        ))}
      </div>
    );
  }

  return (
    <div className="w-[280px] border-r border-sidebar-border bg-sidebar flex flex-col h-full">
      <div className="p-4 border-b border-sidebar-border">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search pipelines..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 bg-sidebar-accent border-sidebar-border"
            data-testid="input-search-pipelines"
          />
        </div>
      </div>

      <ScrollArea className="flex-1">
        <div className="p-2">
          <div className="mb-2">
            <button
              onClick={() => toggleFolder("root")}
              className="flex items-center gap-2 w-full px-2 py-1.5 rounded-md text-sm font-medium hover-elevate active-elevate-2"
              data-testid="button-folder-root"
            >
              {expandedFolders.has("root") ? (
                <ChevronDown className="h-4 w-4" />
              ) : (
                <ChevronRight className="h-4 w-4" />
              )}
              <Folder className="h-4 w-4 text-chart-1" />
              <span>Pipelines</span>
            </button>
          </div>

          {expandedFolders.has("root") && (
            <div className="pl-6 space-y-1">
              {filteredPipelines.map((pipeline) => (
                <button
                  key={pipeline.id}
                  onClick={() => onSelectPipeline(pipeline.id)}
                  className={`flex items-center gap-2 w-full px-2 py-1.5 rounded-md text-sm hover-elevate active-elevate-2 ${
                    selectedPipeline === pipeline.id
                      ? "bg-sidebar-accent border-l-2 border-primary"
                      : ""
                  }`}
                  data-testid={`button-pipeline-${pipeline.id}`}
                >
                  <FileText className="h-4 w-4 text-chart-2" />
                  <span className="truncate">{pipeline.name}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </ScrollArea>
    </div>
  );
}
