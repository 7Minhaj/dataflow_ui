import Editor from "@monaco-editor/react";
import { useTheme } from "./ThemeProvider";

interface YamlEditorProps {
  value: string;
  onChange: (value: string | undefined) => void;
  readOnly?: boolean;
}

export function YamlEditor({ value, onChange, readOnly = false }: YamlEditorProps) {
  const { theme } = useTheme();

  return (
    <Editor
      height="100%"
      defaultLanguage="yaml"
      value={value}
      onChange={onChange}
      theme={theme === "dark" ? "vs-dark" : "light"}
      options={{
        minimap: { enabled: true },
        fontSize: 14,
        lineNumbers: "on",
        readOnly,
        wordWrap: "on",
        scrollBeyondLastLine: false,
        automaticLayout: true,
        tabSize: 2,
      }}
    />
  );
}
