"use client";
import { useState } from "react";

const messy = [
  ["  ahmed raza ", "LAHORE", "03,450", "3/12/26"],
  ["Sara Khan", "karachi ", "2150", "03/14/2026"],
  ["  ahmed raza ", "LAHORE", "03,450", "3/12/26"],
  ["J. MÜLLER", "wien", "€1.200", "03.14.2026"],
  ["emma brown", "London", "980.5", "Mar 15"],
];
const clean = [
  ["Ahmed Raza", "Lahore", "3,450", "03/12/2026"],
  ["Sara Khan", "Karachi", "2,150", "03/14/2026"],
  null,
  ["J. Müller", "Vienna", "1,200", "03/14/2026"],
  ["Emma Brown", "London", "981", "03/15/2026"],
];

export default function SheetDemo() {
  const [done, setDone] = useState(false);
  const rows = done ? clean.filter(Boolean) : messy;
  return (
    <div className="sheet" aria-label="Example spreadsheet: messy customer data before and after cleaning">
      <div className="sheet-bar">
        <span className="sheet-ref">A2</span>
        <span className="sheet-fx">
          {done ? <><b>✓ Cleaned:</b> 4 rows, 1 duplicate removed; names, cities, amounts and dates fixed</> : <>  ahmed raza </>}
        </span>
      </div>
      <table>
        <thead>
          <tr><th></th><th>A</th><th>B</th><th>C</th><th>D</th></tr>
        </thead>
        <tbody>
          <tr className="head"><td>1</td><td>Customer</td><td>City</td><td className="num">Amount</td><td>Date</td></tr>
          {rows.map((r, i) => (
            <tr key={i + (done ? "c" : "m")}>
              <td>{i + 2}</td>
              {r.map((c, j) => (
                <td
                  key={j}
                  className={[
                    j === 2 ? "num" : "",
                    done ? "fixed" : !done && i === 2 ? "dup" : !done && (j === 0 && i !== 1 || j === 1 && i !== 4 || j === 3 && i !== 1 || j === 2 && i !== 1) ? "bad" : "",
                  ].join(" ")}
                >
                  {c}
                </td>
              ))}
            </tr>
          ))}
          {done && <tr><td>6</td><td></td><td></td><td></td><td></td></tr>}
        </tbody>
      </table>
      <div className="sheet-foot">
        <span>{done ? "Names, cities, amounts and dates standardised." : "Typical client data: mixed formats, spaces, duplicates."}</span>
        <button className="btn" onClick={() => setDone(!done)} aria-pressed={done}>
          {done ? "Show original" : "Clean this data"}
        </button>
      </div>
      <div className="sheet-tabs"><span className="on">Sales</span><span>Dashboard</span><span>Report</span></div>
    </div>
  );
}
