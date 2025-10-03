import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";

interface Tab {
  id: string;
  label: string;
  content: React.ReactNode;
}

interface TabNavigationProps {
  tabs: Tab[];
  defaultTab?: string;
}

export function TabNavigation({ tabs, defaultTab }: TabNavigationProps) {
  return (
    <Tabs defaultValue={defaultTab || tabs[0]?.id} className="h-full flex flex-col">
      <TabsList className="border-b border-border rounded-none bg-transparent p-0 h-10">
        {tabs.map((tab) => (
          <TabsTrigger
            key={tab.id}
            value={tab.id}
            className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent"
            data-testid={`tab-${tab.id}`}
          >
            {tab.label}
          </TabsTrigger>
        ))}
      </TabsList>
      {tabs.map((tab) => (
        <TabsContent key={tab.id} value={tab.id} className="flex-1 mt-0">
          {tab.content}
        </TabsContent>
      ))}
    </Tabs>
  );
}
