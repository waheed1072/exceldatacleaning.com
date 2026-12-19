"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

// One dataset runs through all three tabs, modelled on a real project
// (PayPal ticket-sale export, item-wise subtotals). Customer names are invented.
// Sheets: Raw (export) -> Sales (clean, A:E = Date, Customer, Item, Gross, Net) -> Summary / Report.

/* ---------- Clean ---------- */
const raw = [
  // [Date, Customer, Item, Gross, Net], with the problem cells flagged
  { v: ["9/3/24", "  emily CARTER", "dear evan hansen", "$50.00", "48.21"], bad: [0, 1, 2, 3] },
  { v: ["2024-09-05", "James o'neil", "Shrek The Musical ", "75", "72.57"], bad: [0, 1, 2] },
  { v: ["9/3/24", "  emily CARTER", "dear evan hansen", "$50.00", "48.21"], drop: "Duplicate of row 2" },
  { v: ["Sep 8, 2024", "SOPHIA BROWN", "SHREK the musical", "25.00 ", "23.86"], bad: [0, 1, 2, 3] },
  { v: ["09/10/2024", "(bank transfer)", "Withdrawal", "-120.00", "-120.00"], drop: "Not a sale" },
  { v: ["09-19-2024", "michael lee", "Dear Evan Hansen", "50", "48.21"], bad: [0, 1] },
  { v: ["9/26/2024 14:02", "olivia  davis", "dear evan hansen", "$50.00", "48.21"], bad: [0, 1, 2, 3] },
];
// Clean rows and the Raw row each came from (for the formulas shown in the formula bar).
const sales = [
  { raw: 2, v: ["09/03/2024", "Emily Carter", "Dear Evan Hansen", "50.00", "48.21"] },
  { raw: 3, v: ["09/05/2024", "James O'Neil", "Shrek The Musical", "75.00", "72.57"] },
  { raw: 5, v: ["09/08/2024", "Sophia Brown", "Shrek The Musical", "25.00", "23.86"] },
  { raw: 7, v: ["09/19/2024", "Michael Lee", "Dear Evan Hansen", "50.00", "48.21"] },
  { raw: 8, v: ["09/26/2024", "Olivia Davis", "Dear Evan Hansen", "50.00", "48.21"] },
];
const cleanFx = (col, r, v) => [
  `${v.replace(/^0/, "").replace("/0", "/")}  · real date, format mm/dd/yyyy`,
  `=PROPER(TRIM(Raw!B${r}))`,
  `=PROPER(TRIM(Raw!C${r}))`,
  `=VALUE(TRIM(SUBSTITUTE(Raw!D${r},"$","")))`,
  `=VALUE(TRIM(SUBSTITUTE(Raw!E${r},"$","")))`,
][col];
const COLS = ["A", "B", "C", "D", "E"];
const HEAD = ["Date", "Customer", "Item", "Gross", "Net"];

function Sheets({ list, active }) {
  return (
    <div className="sheets" aria-hidden="true">
      {list.map((s) => <span key={s} className={s === active ? "on" : ""}>{s}</span>)}
    </div>
  );
}

function ReportCols() {
  return (
    <colgroup>
      <col style={{ width: 30 }} /><col style={{ width: "18%" }} /><col style={{ width: "17%" }} /><col /><col style={{ width: "12%" }} /><col style={{ width: "12%" }} />
    </colgroup>
  );
}

function Cols() {
  return (
    <colgroup>
      <col style={{ width: 30 }} /><col style={{ width: "19%" }} /><col style={{ width: "21%" }} /><col /><col style={{ width: "13%" }} /><col style={{ width: "13%" }} />
    </colgroup>
  );
}

function CleanTab() {
  const [state, setState] = useState("raw"); // raw | scanning | clean
  const [sel, setSel] = useState([0, 1]); // [rowIndex, colIndex]
  useEffect(() => {
    if (state !== "scanning") return;
    const t = setTimeout(() => { setState("clean"); setSel([0, 1]); }, 900);
    return () => clearTimeout(t);
  }, [state]);
  const done = state === "clean";
  const [sr, sc] = sel;
  const ref = `${COLS[sc]}${sr + 2}`;
  const fx = done ? cleanFx(sc, sales[sr].raw, sales[sr].v[0]) : raw[sr]?.v[sc];
  return (
    <>
      <div className="lab-fx">
        <span className="ref">{ref}</span>
        <span className="fx">{done ? fx : <em className="rawval">{String(fx).replace(/ /g, "\u00a0")}</em>}</span>
      </div>
      <div className="chips">
        {done
          ? ["names trimmed & proper case", "dates → mm/dd/yyyy", "amounts → numbers", "duplicate removed", "withdrawal removed"].map((c) => <span className="chip" key={c}>✓ {c}</span>)
          : ["extra spaces", "mixed case", "5 date formats", "text amounts", "duplicate row", "non-sale row"].map((c) => <span className="chip warn" key={c}>{c}</span>)}
      </div>
      <div className="grid-wrap" style={{ marginTop: 10 }}>
        <table className="grid sm">
          <Cols />
          <thead><tr><th></th>{COLS.map((c) => <th key={c} className={c === COLS[sc] ? "hl" : ""}>{c}</th>)}</tr></thead>
          <tbody>
            <tr className="h"><td>1</td>{HEAD.map((h, j) => <td key={h} className={j > 2 ? "num" : ""}>{h}</td>)}</tr>
            {done
              ? sales.map((r, i) => (
                  <tr key={"c" + i}>
                    <td className={i === sr ? "hl" : ""}>{i + 2}</td>
                    {r.v.map((c, j) => (
                      <td key={j} onClick={() => setSel([i, j])}
                        className={["ok click", j > 2 ? "num" : "", i === sr && j === sc ? "sel" : ""].join(" ")}
                        style={{ animationDelay: `${i * 70 + j * 25}ms` }}>{c}</td>
                    ))}
                  </tr>
                ))
              : raw.map((r, i) => (
                  <tr key={"r" + i} title={r.drop || undefined}>
                    <td className={i === sr ? "hl" : ""}>{i + 2}</td>
                    {r.v.map((c, j) => (
                      <td key={j} onClick={() => setSel([i, j])}
                        className={["click", j > 2 ? "num" : "", r.drop ? "dup" : r.bad?.includes(j) ? "bad" : "", i === sr && j === sc ? "sel" : ""].join(" ")}>{c}</td>
                    ))}
                  </tr>
                ))}
          </tbody>
        </table>
        {state === "scanning" && <div className="scanbar" />}
      </div>
      <Sheets list={["Raw", "Sales", "Summary", "Report"]} active={done ? "Sales" : "Raw"} />
      <div className="lab-foot">
        <span>{done ? "Click any cell to see how it was cleaned." : "A real-style PayPal export, as it arrives."}</span>
        <button className="btn blue" onClick={() => setState(done ? "raw" : "scanning")} disabled={state === "scanning"}>
          {done ? "Show original" : state === "scanning" ? "Cleaning…" : "Clean this data"}
        </button>
      </div>
    </>
  );
}

/* ---------- Analyze ---------- */
// Summary sheet built with dynamic-array formulas (Excel 2021 / 365) on the clean Sales data.
const summary = [
  { v: ["Dear Evan Hansen", "3", "150.00", "144.63", "3.58%"], net: 144.63 },
  { v: ["Shrek The Musical", "2", "100.00", "96.43", "3.57%"], net: 96.43 },
];
const total = ["Total", "5", "250.00", "241.06", "3.58%"];
const sumFx = {
  "A2": "=SORT(UNIQUE(Sales!C2:C6))",
  "A3": "=SORT(UNIQUE(Sales!C2:C6))  · spilled from A2",
  "B2": "=COUNTIFS(Sales!C2:C6,A2#)",
  "C2": "=SUMIFS(Sales!D2:D6,Sales!C2:C6,A2#)",
  "D2": "=SUMIFS(Sales!E2:E6,Sales!C2:C6,A2#)",
  "E2": "=1-D2#/C2#",
  "A4": "Total",
  "B4": "=SUM(B2#)",
  "C4": "=SUM(C2#)",
  "D4": "=SUM(D2#)",
  "E4": "=1-D4/C4",
};
const fxFor = (ref) => sumFx[ref] || (sumFx[ref[0] + "2"] ? `${sumFx[ref[0] + "2"]}  · spilled from ${ref[0]}2` : "");

function AnalyseTab() {
  const [ref, setRef] = useState("D2");
  const max = Math.max(...summary.map((s) => s.net));
  const cell = (r, j, c, extra = "") => {
    const id = `${COLS[j]}${r}`;
    return <td key={j} onClick={() => setRef(id)} className={["click", j > 0 ? "num" : "", ref === id ? "sel" : "", extra].join(" ")}>{c}</td>;
  };
  return (
    <>
      <div className="lab-fx">
        <span className="ref">{ref}</span>
        <span className="fx">{fxFor(ref)}</span>
      </div>
      <div className="kpis">
        <div className="kpi"><small>Gross sales</small><strong>$250.00</strong><span className="sub">5 orders</span></div>
        <div className="kpi"><small>Net received</small><strong>$241.06</strong><span className="sub">after fees</span></div>
        <div className="kpi"><small>PayPal fees</small><strong>$8.94</strong><span className="sub">3.58% of gross</span></div>
      </div>
      <div className="grid-wrap" style={{ margin: "12px 12px 0", border: "1px solid var(--line)", borderRadius: 8 }}>
        <table className="grid sm">
          <colgroup><col style={{ width: 30 }} /><col /><col style={{ width: "13%" }} /><col style={{ width: "15%" }} /><col style={{ width: "22%" }} /><col style={{ width: "13%" }} /></colgroup>
          <thead><tr><th></th>{COLS.map((c) => <th key={c} className={ref[0] === c ? "hl" : ""}>{c}</th>)}</tr></thead>
          <tbody>
            <tr className="h"><td>1</td>{["Item", "Orders", "Gross", "Net", "Fee %"].map((h, j) => <td key={h} className={j ? "num" : ""}>{h}</td>)}</tr>
            {summary.map((s, i) => (
              <tr key={i}>
                <td>{i + 2}</td>
                {s.v.map((c, j) => j === 3
                  ? <td key={j} onClick={() => setRef(`D${i + 2}`)} className={["click num databar", ref === `D${i + 2}` ? "sel" : ""].join(" ")}
                      style={{ "--w": `${Math.round((s.net / max) * 100)}%` }}><span>{c}</span></td>
                  : cell(i + 2, j, c))}
              </tr>
            ))}
            <tr className="tot"><td>4</td>{total.map((c, j) => cell(4, j, c))}</tr>
          </tbody>
        </table>
      </div>
      <Sheets list={["Raw", "Sales", "Summary", "Report"]} active="Summary" />
      <div className="lab-foot"><span>Dynamic arrays: add a new item to Sales and the summary grows by itself. Click a cell.</span></div>
    </>
  );
}

/* ---------- Automate ---------- */
// The macro: copy Sales to a fresh Report sheet, sort by Item, add Excel's built-in subtotals.
const codeLines = [
  ["k:Option Explicit"],
  [""],
  ["k:Sub ", "f:BuildItemReport", "()"],
  ["    ", "k:Dim ", "ws ", "k:As ", "Worksheet, lastRow ", "k:As Long", ", r ", "k:As Long"],
  ["    Application.ScreenUpdating = ", "k:False"],
  [""],
  ["    ", "c:' Replace any previous report"],
  ["    Application.DisplayAlerts = ", "k:False"],
  ["    ", "k:On Error Resume Next"],
  ["    ThisWorkbook.Worksheets(", "s:\"Report\"", ").Delete"],
  ["    ", "k:On Error GoTo ", "0"],
  ["    Application.DisplayAlerts = ", "k:True"],
  [""],
  ["    ", "c:' Copy the clean Sales sheet (A:E = Date, Customer, Item, Gross, Net)"],
  ["    ThisWorkbook.Worksheets(", "s:\"Sales\"", ").Copy _"],
  ["        After:=ThisWorkbook.Worksheets(", "s:\"Sales\"", ")"],
  ["    ", "k:Set ", "ws = ActiveSheet"],
  ["    ws.Name = ", "s:\"Report\""],
  ["    lastRow = ws.Cells(ws.Rows.Count, ", "s:\"A\"", ").End(xlUp).Row"],
  [""],
  ["    ", "c:' Sort by Item, then subtotal Gross and Net for each item"],
  ["    ", "k:With ", "ws.Range(", "s:\"A1:E\"", " & lastRow)"],
  ["        .Sort Key1:=ws.Range(", "s:\"C1\"", "), Order1:=xlAscending, Header:=xlYes"],
  ["        .Subtotal GroupBy:=3, Function:=xlSum, _"],
  ["            TotalList:=Array(4, 5), Replace:=", "k:True", ", PageBreaks:=", "k:False"],
  ["    ", "k:End With"],
  [""],
  ["    ", "c:' Format: dates, amounts, bold shaded total rows"],
  ["    ws.Range(", "s:\"A:A\"", ").NumberFormat = ", "s:\"mm/dd/yyyy\""],
  ["    ws.Range(", "s:\"D:E\"", ").NumberFormat = ", "s:\"#,##0.00\""],
  ["    lastRow = ws.Cells(ws.Rows.Count, ", "s:\"C\"", ").End(xlUp).Row"],
  ["    ", "k:For ", "r = 2 ", "k:To ", "lastRow"],
  ["        ", "k:If ", "Right(ws.Cells(r, ", "s:\"C\"", ").Value, 6) = ", "s:\" Total\"", " ", "k:Then"],
  ["            ws.Range(", "s:\"A\"", " & r & ", "s:\":E\"", " & r).Font.Bold = ", "k:True"],
  ["            ws.Range(", "s:\"A\"", " & r & ", "s:\":E\"", " & r).Interior.Color = RGB(232, 240, 254)"],
  ["        ", "k:End If"],
  ["    ", "k:Next ", "r"],
  ["    ws.Columns(", "s:\"A:E\"", ").AutoFit"],
  ["    Application.ScreenUpdating = ", "k:True"],
  ["k:End Sub"],
];
const cls = { k: "k", s: "s", c: "c", f: "f" };
function Code() {
  return (
    <pre className="code tall" tabIndex={0} aria-label="VBA macro BuildItemReport">
      {codeLines.map((parts, i) => (
        <div key={i}><span className="ln">{i + 1}</span>{parts.map((p, j) => {
          const m = /^([kscf]):(.*)$/s.exec(p);
          return m ? <span key={j} className={cls[m[1]]}>{m[2]}</span> : <span key={j}>{p}</span>;
        })}{parts.length === 1 && parts[0] === "" ? "\u00a0" : null}</div>
      ))}
    </pre>
  );
}

const logLines = [
  "Deleting old Report sheet …",
  "Copying Sales → Report (5 rows) …",
  "Sorting by Item (column C) …",
  "Adding subtotals for Gross and Net …",
  "Formatting totals, dates and amounts …",
  "Report ready: 2 items, Grand Total 250.00 / 241.06",
];
const report = [
  { v: ["09/03/2024", "Emily Carter", "Dear Evan Hansen", "50.00", "48.21"] },
  { v: ["09/19/2024", "Michael Lee", "Dear Evan Hansen", "50.00", "48.21"] },
  { v: ["09/26/2024", "Olivia Davis", "Dear Evan Hansen", "50.00", "48.21"] },
  { v: ["", "", "Dear Evan Hansen Total", "150.00", "144.63"], t: "sub", fx: ["=SUBTOTAL(9,D2:D4)", "=SUBTOTAL(9,E2:E4)"] },
  { v: ["09/05/2024", "James O'Neil", "Shrek The Musical", "75.00", "72.57"] },
  { v: ["09/08/2024", "Sophia Brown", "Shrek The Musical", "25.00", "23.86"] },
  { v: ["", "", "Shrek The Musical Total", "100.00", "96.43"], t: "sub", fx: ["=SUBTOTAL(9,D6:D7)", "=SUBTOTAL(9,E6:E7)"] },
  { v: ["", "", "Grand Total", "250.00", "241.06"], t: "sub", fx: ["=SUBTOTAL(9,D2:D8)", "=SUBTOTAL(9,E2:E8)"] },
];

function AutomateTab() {
  const [n, setN] = useState(0);
  const [view, setView] = useState("code"); // code | report
  const [sel, setSel] = useState([3, 4]);
  useEffect(() => {
    if (n === 0 || n > logLines.length) return;
    const t = setTimeout(() => {
      setN(n + 1);
      if (n === logLines.length) setView("report");
    }, 450);
    return () => clearTimeout(t);
  }, [n]);
  const running = n > 0 && n <= logLines.length;
  const done = n > logLines.length;
  const [sr, sc] = sel;
  const row = report[sr];
  const fx = row.fx && sc >= 3 ? row.fx[sc - 3] : row.v[sc];
  return (
    <>
      {view === "code" ? (
        <>
          <Code />
          <div className="log" aria-live="polite">
            {n === 0 && <div>Module1 · runs on the clean Sales sheet from the Clean tab.</div>}
            {logLines.slice(0, Math.max(0, n - 1)).map((l, i) => <div key={i}>{i === logLines.length - 1 ? <b>✓ {l}</b> : <>› {l}</>}</div>)}
          </div>
        </>
      ) : (
        <>
          <div className="lab-fx">
            <span className="ref">{COLS[sc]}{sr + 2}</span>
            <span className="fx">{fx}</span>
          </div>
          <div className="grid-wrap" style={{ marginTop: 0 }}>
            <table className="grid sm">
              <ReportCols />
              <thead><tr><th></th>{COLS.map((c) => <th key={c} className={c === COLS[sc] ? "hl" : ""}>{c}</th>)}</tr></thead>
              <tbody>
                <tr className="h"><td>1</td>{HEAD.map((h, j) => <td key={h} className={j > 2 ? "num" : ""}>{h}</td>)}</tr>
                {report.map((r, i) => (
                  <tr key={i} className={r.t || ""}>
                    <td>{i + 2}</td>
                    {r.v.map((c, j) => (
                      <td key={j} onClick={() => setSel([i, j])}
                        className={["click", j > 2 ? "num" : "", i === sr && j === sc ? "sel" : ""].join(" ")}
                        style={{ animation: "fadein .35s ease both", animationDelay: `${i * 60}ms` }}>{c}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Sheets list={["Raw", "Sales", "Summary", "Report"]} active="Report" />
        </>
      )}
      <div className="lab-foot">
        <span>{done ? (view === "report" ? "Click a total to see its formula." : "Macro finished.") : "One click turns Sales into an item-wise report."}</span>
        <div className="btn-row" style={{ gap: 8, flexWrap: "nowrap" }}>
          {done && <button className="btn ghost sm" onClick={() => setView(view === "code" ? "report" : "code")}>{view === "code" ? "View report" : "View code"}</button>}
          <button className="btn blue" onClick={() => { setView("code"); setN(1); }} disabled={running}>{running ? "Running…" : done ? "Run again" : "▶ Run macro"}</button>
        </div>
      </div>
    </>
  );
}

const tabs = [
  { id: "clean", label: "Clean", C: CleanTab },
  { id: "analyse", label: "Analyze", C: AnalyseTab },
  { id: "automate", label: "Automate", C: AutomateTab },
];

export default function HeroLab() {
  const [tab, setTab] = useState("clean");
  const Active = tabs.find((t) => t.id === tab).C;
  return (
    <div>
      <div className="lab">
        <div className="lab-top">
          <div className="lab-dots"><i /><i /><i /></div>
          <span className="lab-file">Ticket Sales Sep 2024.xlsm</span>
          <span style={{ width: 42 }} />
        </div>
        <div className="lab-tabs" role="tablist" aria-label="One dataset: clean, analyze, automate">
          {tabs.map((t, i) => (
            <button key={t.id} role="tab" aria-selected={tab === t.id} onClick={() => setTab(t.id)}><span className="step">{i + 1}</span>{t.label}</button>
          ))}
        </div>
        <div className="lab-body" role="tabpanel"><Active /></div>
      </div>
      <p className="lab-note">
        Sample based on a real client project (customer names changed).{" "}
        <Link href="/projects/vba-macro-for-item-wise-subtotals-of-paypal-transactions/">See the project →</Link>
      </p>
    </div>
  );
}
