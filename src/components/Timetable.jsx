import { DAYS, PER, TEACHERS } from "../data/mockData.js";

const short = (n) => n.replace(/^(Prof\. Dr\.|Prof\.|Ms\.|Mr\.) /, "");

export default function Timetable({ subs }) {
  const teacherOf = (s) => TEACHERS.find((t) => t.subject === s);
  return (
    <div className="tw">
      <table className="tt">
        <thead><tr><th>Period</th>{DAYS.map((d) => <th key={d}>{d}</th>)}</tr></thead>
        <tbody>
          {PER.map((p, i) => (
            <tr key={p}>
              <td><b>{p}</b></td>
              {DAYS.map((d, j) => {
                const s = subs[(i + j) % subs.length];
                const t = teacherOf(s);
                return <td key={d}><b>{s}</b>{t ? short(t.name) : "Staff"}</td>;
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
