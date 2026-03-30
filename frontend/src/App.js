import { useState } from "react";
import "./App.css";

const DB_META = {
  sqlserver: { label: "SQL Server",  color: "#f87171" },
  postgres:  { label: "PostgreSQL",  color: "#38d9a9" },
  mysql:     { label: "MySQL",       color: "#fbbf24" },
  mariadb:   { label: "MariaDB",     color: "#a78bfa" },
  mongo:     { label: "MongoDB",     color: "#34d399" },
};

export default function App() {
  const [dbType, setDbType] = useState("sqlserver");
  const [query, setQuery] = useState("SELECT * FROM YourTable");
  const [result, setResult] = useState([]);

  const runQuery = async () => {
    try {
      const res = await fetch(`http://localhost:5003/query`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ dbType, query }),
      });
      const data = await res.json();
      setResult(data);
    } catch (err) {
      console.error(err);
      setResult([{ error: err.message }]);
    }
  };

  const activeColor = DB_META[dbType].color;

  return (
    <div style={styles.container}>

      {/* Header */}
      <div style={styles.header}>
        <div style={styles.headerDot(activeColor)} />
        <h1 style={styles.title}>Multi-DB Playground with Brian</h1>
      </div>

      {/* DB Selector */}
      <label style={styles.label}>Select Database</label>
      <div style={styles.dbRow}>
        {Object.entries(DB_META).map(([key, meta]) => (
          <button
            key={key}
            onClick={() => setDbType(key)}
            style={styles.dbBtn(key === dbType, meta.color)}
          >
            <span style={styles.dot(meta.color)} />
            {meta.label}
          </button>
        ))}
      </div>

      {/* Query Editor */}
      <label style={styles.label}>Query</label>
      <div style={styles.editorWrap(activeColor)}>
        <textarea
          style={styles.textarea}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      {/* Run Button */}
      <button style={styles.button(activeColor)} onClick={runQuery}>
        ▶ Run Query
      </button>

      {/* Results */}
      <div style={styles.result}>
        <div style={styles.resultsLabel}>
          Results
          {result.length > 0 && (
            <span style={styles.rowCount}>{result.length} rows</span>
          )}
        </div>
        {result.length > 0 ? (
          <div style={{ overflowX: "auto" }}>
            <table style={styles.table}>
              <thead>
                <tr>
                  {Object.keys(result[0]).map((col) => (
                    <th key={col} style={styles.th(activeColor)}>{col}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {result.map((row, i) => (
                  <tr key={i} style={{ background: i % 2 === 0 ? "#13151c" : "#1a1d27" }}>
                    {Object.values(row).map((val, j) => (
                      <td key={j} style={styles.td}>
                        {val !== null ? val.toString() : <span style={styles.nullVal}>NULL</span>}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p style={styles.noData}>Run a query to see results</p>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: {
    background: "#0d0f14",
    minHeight: "100vh",
    padding: "36px 32px",
    fontFamily: "'JetBrains Mono', 'Fira Mono', monospace",
    color: "#e8eaf0",
  },
  header: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    marginBottom: "28px",
  },
  headerDot: (color) => ({
    width: "12px",
    height: "12px",
    borderRadius: "50%",
    background: color,
    boxShadow: `0 0 8px ${color}88`,
    flexShrink: 0,
  }),
  title: {
    fontSize: "1.3rem",
    fontWeight: "700",
    color: "#e8eaf0",
    margin: 0,
    letterSpacing: "0.3px",
  },
  label: {
    display: "block",
    fontSize: "10px",
    letterSpacing: "1.5px",
    textTransform: "uppercase",
    color: "#6b7280",
    marginBottom: "8px",
    marginTop: "20px",
  },
  dbRow: {
    display: "flex",
    flexWrap: "wrap",
    gap: "8px",
    marginBottom: "4px",
  },
  dbBtn: (active, color) => ({
    display: "flex",
    alignItems: "center",
    gap: "6px",
    padding: "6px 14px",
    borderRadius: "6px",
    border: active ? `1px solid ${color}55` : "1px solid #ffffff18",
    background: active ? `${color}18` : "transparent",
    color: active ? color : "#6b7280",
    fontSize: "11px",
    fontWeight: "600",
    cursor: "pointer",
    fontFamily: "inherit",
    transition: "all .15s",
  }),
  dot: (color) => ({
    width: "7px",
    height: "7px",
    borderRadius: "50%",
    background: color,
    flexShrink: 0,
  }),
  editorWrap: (color) => ({
    border: `1px solid ${color}33`,
    borderRadius: "8px",
    overflow: "hidden",
    background: "#13151c",
  }),
  textarea: {
    width: "100%",
    height: "140px",
    padding: "14px",
    background: "transparent",
    border: "none",
    outline: "none",
    color: "#38d9a9",
    fontSize: "13px",
    fontFamily: "inherit",
    resize: "vertical",
    lineHeight: "1.6",
  },
  button: (color) => ({
    marginTop: "14px",
    padding: "10px 24px",
    background: color,
    color: "#0d0f14",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "12px",
    fontWeight: "700",
    fontFamily: "inherit",
    letterSpacing: "0.5px",
    transition: "opacity .15s",
  }),
  result: {
    marginTop: "24px",
    background: "#13151c",
    border: "1px solid #ffffff12",
    borderRadius: "10px",
    padding: "16px",
  },
  resultsLabel: {
    fontSize: "10px",
    letterSpacing: "1.5px",
    textTransform: "uppercase",
    color: "#6b7280",
    marginBottom: "12px",
    display: "flex",
    alignItems: "center",
    gap: "10px",
  },
  rowCount: {
    background: "#ffffff10",
    color: "#38d9a9",
    fontSize: "10px",
    padding: "2px 8px",
    borderRadius: "4px",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    fontSize: "12px",
  },
  th: (color) => ({
    textAlign: "left",
    padding: "8px 10px",
    color: color,
    fontSize: "10px",
    letterSpacing: "1px",
    textTransform: "uppercase",
    borderBottom: `1px solid ${color}33`,
    fontWeight: "500",
  }),
  td: {
    padding: "8px 10px",
    borderBottom: "1px solid #ffffff08",
    color: "#e8eaf0",
  },
  nullVal: {
    color: "#6b7280",
    fontStyle: "italic",
  },
  noData: {
    color: "#6b7280",
    fontStyle: "italic",
    fontSize: "12px",
    textAlign: "center",
    padding: "20px 0",
  },
};