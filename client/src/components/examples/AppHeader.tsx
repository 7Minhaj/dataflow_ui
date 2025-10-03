import { AppHeader } from "../AppHeader";
import { ThemeProvider } from "../ThemeProvider";

export default function AppHeaderExample() {
  return (
    <ThemeProvider>
      <AppHeader onToggleSidebar={() => console.log("Toggle sidebar")} />
    </ThemeProvider>
  );
}
