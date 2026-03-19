interface Props {
  open: boolean;
  onClose: () => void;
}

const SHORTCUTS = [
  { key: "T", description: "Toggle dark / light theme" },
  { key: "S", description: "Open / close settings panel" },
  { key: "E", description: "Export system data as JSON" },
  { key: "A", description: "Toggle alerts panel" },
  { key: "?", description: "Show keyboard shortcuts" },
  { key: "Esc", description: "Close any open panel" },
];

export default function KeyboardHelp({ open, onClose }: Props) {
  if (!open) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>⌨ Keyboard Shortcuts</h2>
          <button className="icon-btn" onClick={onClose}>✕</button>
        </div>
        <div className="shortcuts-list">
          {SHORTCUTS.map((s) => (
            <div key={s.key} className="shortcut-row">
              <kbd>{s.key}</kbd>
              <span>{s.description}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
