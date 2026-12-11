import { CLASSES, FEES, NOTICES } from "../data/mockData.js";
import { Badge } from "../components/ui.jsx";

const QUICK = [
  ["admissions", "📥 Review Admissions"],
  ["students", "➕ Add Student"],
  ["faculty", "👩‍🏫 Add Teacher"],
  ["attendance", "✅ Attendance & Results"],
  ["fees", "🧾 Fee Challans"],
];

export default function Dashboard({ students, teachers, apps, go }) {
  const paid = FEES.filter((f) => f.fs === "Paid").reduce((a, f) => a + f.amount, 0);
  const total = FEES.reduce((a, f) => a + f.amount, 0);
  const sections = new Set(students.map((s) => s.cls + s.sec)).size;
  const fresh = apps.filter((a) => a.status === "New").length;
  const metrics = [
    ["Total Students", students.length, "Class 1 to 2nd Year"],
    ["Active Faculty", teachers.length, "Across " + new Set(teachers.map((t) => t.dept)).size + " departments"],
    ["Classes / Sections", CLASSES.length + " / " + sections, "Current session"],
    ["Fee Collection", Math.round((paid / total) * 100) + "%", "Rs " + paid.toLocaleString() + " of " + total.toLocaleString()],
    ["New Applications", fresh, "Awaiting review"],
  ];

  return (
    <div className="grid">
      <div className="grid g4">
        {metrics.map((m) => (
          <div className="card" key={m[0]}>
            <div className="mu">{m[0]}</div>
            <div className="big">{m[1]}</div>
            <div className="mu">{m[2]}</div>
          </div>
        ))}
      </div>
      <div className="grid g2">
        <div className="card">
          <h2>Notices &amp; Announcements</h2>
          {NOTICES.map((n) => (
            <div className="nt" key={n.id}>
              <div>{n.t}</div>
              <div className="mu">{n.d} · <Badge t={n.tag} c="nu" /></div>
            </div>
          ))}
        </div>
        <div className="card">
          <h2>Quick Actions</h2>
          <div className="grid">
            {QUICK.map((q) => (
              <button key={q[0]} className="btn" onClick={() => go(q[0])}>{q[1]}</button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
