"use client";
import { useEffect, useState } from "react";

const messy = [
  ["  ahmed RAZA ", "LAHORE", "03,450", "3/12/26"],
  ["sara khan", "karachi ", "2150", "14-03-2026"],
  ["  ahmed RAZA ", "LAHORE", "03,450", "3/12/26"],
  ["J. MÜLLER", "wien", "€1.200", "03.14.2026"],
  ["emma  brown", "London", "980.5", "Mar 15"],
];
const clean = [
  ["Ahmed Raza", "Lahore", "3,450", "12-Mar-2026"],
  ["Sara Khan", "Karachi", "2,150", "14-Mar-2026"],
  ["J. Müller", "Vienna", "1,200", "14-Mar-2026"],
  ["Emma Brown", "London", "981", "15-Mar-2026"],
];
const badCell = (r, c) => r === 2 ? "dup" : (r === 1 && c === 2) || (r === 4 && c === 1) ? "" : "bad";

const bars = [
  ["Jan", 42], ["Feb", 55], ["Mar", 48], ["Apr", 71], ["May", 64], ["Jun", 88],
];

const logLines = [
  "Opening 48 files in \\Daily Reports …",
  "Cleaning and merging rows … 12,406 rows",
  "Removing duplicates … 318 removed",
  "Building pivot summary and charts …",
  "Saved Monthly_Report.xlsx",
];

function CleanTab() {
  const [state, setState] = useState("messy"); // messy | scanning | clean
  useEffect(() => {
    if (state !== "scanning") return;
    const t = setTimeout(() => setState("clean"), 900);
    return () => clearTimeout(t);
  }, [state]);
  const done = state === "clean";
  const rows = done ? clean : messy;
  return (
    <>
      <div className="lab-fx">
        <span className="ref">A2</span>
        <span className="fx">{done ? <>=PROPER(TRIM(A2)) <em>· 1 duplicate removed · 4 rows clean</em></> : <>&nbsp;&nbsp;ahmed RAZA&nbsp;</>}</span>
      </div>
      <div className="chips">
        {done
          ? ["names fixed", "cities standardised", "amounts numeric", "dates one format", "duplicates removed"].map((c) => <span className="chip" key={c}>✓ {c}</span>)
          : ["extra spaces", "mixed case", "duplicate row", "text numbers", "5 date formats"].map((c) => <span className="chip warn" key={c}>{c}</span>)}
      </div>
      <div className="grid-wrap" style={{ marginTop: 10 }}>
        <table className="grid">
          <thead><tr><th></th><th>A</th><th>B</th><th>C</th><th>D</th></tr></thead>
          <tbody>
            <tr className="h"><td>1</td><td>Customer</td><td>City</td><td className="num">Amount</td><td>Date</td></tr>
            {rows.map((r, i) => (
              <tr key={state + i}>
                <td>{i + 2}</td>
                {r.map((c, j) => (
                  <td key={j} className={[j === 2 ? "num" : "", done ? "ok" : badCell(i, j)].join(" ")} style={done ? { animationDelay: `${i * 80 + j * 30}ms` } : undefined}>{c}</td>
                ))}
              </tr>
            ))}
            {done && <tr><td>6</td><td></td><td></td><td></td><td></td></tr>}
          </tbody>
        </table>
        {state === "scanning" && <div className="scanbar" />}
      </div>
      <div className="lab-foot">
        <span>{done ? "Clean, consistent and ready to use." : "Typical client data, straight from an export."}</span>
        <button className="btn blue" onClick={() => setState(done ? "messy" : "scanning")} disabled={state === "scanning"}>
          {done ? "Show original" : state === "scanning" ? "Cleaning…" : "Clean this data"}
        </button>
      </div>
    </>
  );
}

function AnalyseTab() {
  return (
    <>
      <div className="lab-fx">
        <span className="ref">B4</span>
        <span className="fx">=SUMIFS(Sales[Amount], Sales[Month], B$3)</span>
      </div>
      <div className="kpis">
        <div className="kpi"><small>Revenue (H1)</small><strong>$368k</strong><span className="up">▲ 18%</span></div>
        <div className="kpi"><small>Orders</small><strong>4,912</strong><span className="up">▲ 9%</span></div>
        <div className="kpi"><small>Avg. order</small><strong>$74.9</strong><span className="up">▲ 6%</span></div>
      </div>
      <div className="bars" aria-label="Bar chart of monthly sales, highest in June">
        {bars.map(([m, v], i) => (
          <div key={m}><i className={i === bars.length - 1 ? "hi" : ""} style={{ height: `${v}%`, animationDelay: `${i * 70}ms` }} /><span>{m}</span></div>
        ))}
      </div>
      <div className="lab-foot"><span>KPI dashboard that refreshes from raw exports in one click.</span></div>
    </>
  );
}

function AutomateTab() {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (n === 0 || n > logLines.length) return;
    const t = setTimeout(() => setN(n + 1), 520);
    return () => clearTimeout(t);
  }, [n]);
  const running = n > 0 && n <= logLines.length;
  return (
    <>
      <pre className="code">
<span className="k">Sub</span> <span className="f">BuildMonthlyReport</span>(){"\n"}
{"  "}<span className="c">' Merge every daily file into one clean report</span>{"\n"}
{"  "}<span className="k">For Each</span> f <span className="k">In</span> Folder(<span className="s">"\\Daily Reports"</span>).Files{"\n"}
{"    "}AppendRows f, Sheets(<span className="s">"Data"</span>){"\n"}
{"  "}<span className="k">Next</span>{"\n"}
{"  "}CleanAndDedupe Sheets(<span className="s">"Data"</span>){"\n"}
{"  "}RefreshPivots: SaveAs <span className="s">"Monthly_Report.xlsx"</span>{"\n"}
<span className="k">End Sub</span>
      </pre>
      <div className="log" aria-live="polite">
        {n === 0 && <div>Press Run to watch a month of manual work finish in seconds.</div>}
        {logLines.slice(0, Math.max(0, n - 1)).map((l, i) => <div key={i}>{i === logLines.length - 1 ? <b>✓ {l}</b> : <>› {l}</>}</div>)}
      </div>
      <div className="lab-foot">
        <span>{n > logLines.length ? "Done in 9 seconds. Used to take a full day." : "One-click VBA macro"}</span>
        <button className="btn blue" onClick={() => setN(1)} disabled={running}>{running ? "Running…" : n > logLines.length ? "Run again" : "▶ Run macro"}</button>
      </div>
    </>
  );
}

const tabs = [
  { id: "clean", label: "Clean", C: CleanTab },
  { id: "analyse", label: "Analyse", C: AnalyseTab },
  { id: "automate", label: "Automate", C: AutomateTab },
];

export default function HeroLab() {
  const [tab, setTab] = useState("clean");
  const Active = tabs.find((t) => t.id === tab).C;
  return (
    <div className="lab">
      <div className="lab-top">
        <div className="lab-dots"><i /><i /><i /></div>
        <span className="lab-file">client_data.xlsx</span>
        <span style={{ width: 42 }} />
      </div>
      <div className="lab-tabs" role="tablist" aria-label="What I do with your data">
        {tabs.map((t) => (
          <button key={t.id} role="tab" aria-selected={tab === t.id} onClick={() => setTab(t.id)}>{t.label}</button>
        ))}
      </div>
      <div className="lab-body" role="tabpanel"><Active /></div>
    </div>
  );
}
