import type { Theme } from "../useTheme";

interface Props {
  theme: Theme;
  onToggle: () => void;
}

export default function ThemeToggle({ theme, onToggle }: Props) {
  return (
    <button
      className="icon-btn theme-toggle"
      onClick={onToggle}
      title={`Switch to ${theme === "dark" ? "light" : "dark"} mode (T)`}
    >
      {theme === "dark" ? "☀️" : "🌙"}
    </button>
  );
}
