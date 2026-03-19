import { useState } from "react";
import Card from "./Card";
import type { NetworkInterface } from "../types";

export default function NetworkCard({
  interfaces,
}: {
  interfaces: NetworkInterface[];
}) {
  const [search, setSearch] = useState("");

  const filtered = interfaces.filter(
    (n) =>
      n.name.toLowerCase().includes(search.toLowerCase()) ||
      n.address.toLowerCase().includes(search.toLowerCase()) ||
      n.family.toLowerCase().includes(search.toLowerCase())
  );

  if (interfaces.length === 0) {
    return (
      <Card icon="🌐" title="Network Interfaces">
        <span className="stat-label">No external interfaces</span>
      </Card>
    );
  }

  return (
    <Card icon="🌐" title="Network Interfaces">
      <input
        type="text"
        className="search-input"
        placeholder="🔍 Filter interfaces..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <table className="net-table">
        <thead>
          <tr>
            <th>Interface</th>
            <th>Address</th>
            <th>Family</th>
            <th>MAC</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map((n, i) => (
            <tr key={`${n.name}-${n.address}-${i}`}>
              <td>{n.name}</td>
              <td>{n.address}</td>
              <td>{n.family}</td>
              <td>{n.mac}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {filtered.length === 0 && (
        <p className="center muted small" style={{ marginTop: 8 }}>
          No interfaces match "{search}"
        </p>
      )}
    </Card>
  );
}
