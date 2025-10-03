import { AppFooter } from "../AppFooter";

export default function AppFooterExample() {
  return (
    <AppFooter
      connectionStatus="connected"
      lastSaved="2 minutes ago"
      position={{ line: 23, column: 12 }}
    />
  );
}
