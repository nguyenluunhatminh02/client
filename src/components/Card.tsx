import { useState, type ReactNode } from "react";

interface Props {
  icon: string;
  title: string;
  children: ReactNode;
  defaultCollapsed?: boolean;
}

export default function Card({ icon, title, children, defaultCollapsed = false }: Props) {
  const [collapsed, setCollapsed] = useState(defaultCollapsed);

  return (
    <div className={`card ${collapsed ? "collapsed" : ""}`}>
      <h2 onClick={() => setCollapsed(!collapsed)} style={{ cursor: "pointer", userSelect: "none" }}>
        <span className="icon">{icon}</span> {title}
        <span className={`collapse-arrow ${collapsed ? "rotated" : ""}`}>▼</span>
      </h2>
      {!collapsed && <div className="card-body">{children}</div>}
    </div>
  );
}
