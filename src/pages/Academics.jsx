import { useState } from "react";
import { SUBJ, groups, mark, grade } from "../data/mockData.js";
import { Badge, Empty, Sel } from "../components/ui.jsx";

const MARKS = [["P", "Present"], ["A", "Absent"], ["L", "Leave"]];

export default function Academics({ students }) {
  const [tab, setTab] = useState("att");
  const [g, setG] = useState(groups[10]);
  const [term, setTerm] = useState("Mid-Term");
  const [att, setAtt] = useState({});
  const [cls, stream] = g.split("|");
  const list = students.filter((s) => s.cls === cls && s.stream === stream);
  const subs = SUBJ[stream];
  const val = (s) => att[s.id] || "P";
  const cnt = (k) => list.filter((s) => val(s) === k).length;

  return (
    <div>
      <div className="tabs">
        <button className={"btn" + (tab === "att" ? " on" : "")} onClick={() => setTab("att")}>Daily Attendance</button>
        <button className={"btn" + (tab === "res" ? " on" : "")} onClick={() => setTab("res")}>Exam Results</button>
      </div>
      <div className="bar">
        <span className="mu">Class | Stream</span>
        <Sel v={g} set={setG} opts={groups} />
        {tab === "res" && <Sel v={term} set={setTerm} opts={["Mid-Term", "Final Term", "Pre-Board"]} />}
        {tab === "att" && <span className="mu">Date: {new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })}</span>}
      </div>

      {tab === "att" ? (
        <div>
          <div className="bar">
            <Badge t={"Present " + cnt("P")} c="ok" />
            <Badge t={"Absent " + cnt("A")} c="er" />
            <Badge t={"Leave " + cnt("L")} c="wa" />
            <button className="btn" onClick={() => setAtt({})}>Reset</button>
          </div>
          <div className="tw">
            <table>
              <thead><tr><th>Roll</th><th>Name</th><th>Status</th></tr></thead>
              <tbody>
                {list.map((s) => (
                  <tr key={s.id}>
                    <td>{s.roll}</td><td>{s.name}</td>
                    <td>
                      <div className="seg">
                        {MARKS.map((o) => (
                          <button key={o[0]} className={val(s) === o[0] ? o[0] : ""} onClick={() => setAtt({ ...att, [s.id]: o[0] })}>{o[1]}</button>
                        ))}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {!list.length && <Empty m="No students in this class." />}
          </div>
        </div>
      ) : (
        <div className="tw">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                {subs.map((x) => <th key={x}>{x} /100</th>)}
                <th>Total</th><th>%</th><th>Grade</th>
              </tr>
            </thead>
            <tbody>
              {list.map((s) => {
                const m = subs.map((_, i) => mark(s.id + term.length, i + 1));
                const t = m.reduce((a, b) => a + b, 0);
                const p = t / subs.length;
                const gr = grade(p);
                return (
                  <tr key={s.id}>
                    <td><b>{s.name}</b></td>
                    {m.map((v, i) => <td key={i}>{v}</td>)}
                    <td>{t}/{subs.length * 100}</td>
                    <td>{p.toFixed(1)}</td>
                    <td><Badge t={gr[0]} c={gr[1]} /></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {!list.length && <Empty m="No results available." />}
        </div>
      )}
    </div>
  );
}
