import { useState } from "react";
import { CLASSES } from "../data/mockData.js";
import { Badge, Empty, Modal, Sel } from "../components/ui.jsx";

const STATUSES = ["New", "Under Review", "Approved", "Rejected"];
const COLOR = { New: "wa", "Under Review": "nu", Approved: "ok", Rejected: "er" };

export default function Admissions({ apps, setApps, students, setStudents }) {
  const [q, setQ] = useState("");
  const [st, setSt] = useState("");
  const [cls, setCls] = useState("");
  const [selId, setSelId] = useState(null);
  const sel = apps.find((a) => a.id === selId);

  const list = apps.filter(
    (a) => (!q || (a.child + a.ref).toLowerCase().includes(q.toLowerCase())) && (!st || a.status === st) && (!cls || a.cls === cls)
  );
  const setStatus = (id, status, extra = {}) => setApps(apps.map((a) => (a.id === id ? { ...a, status, ...extra } : a)));

  const admit = (a) => {
    const roll = "LSC-" + (1001 + students.length);
    setStudents([...students, { id: students.length + 1, roll, name: a.child, father: a.father, cls: a.cls, sec: "A", stream: a.stream, status: "New", phone: a.phone, addr: "D.I. Khan" }]);
    setStatus(a.id, "Approved", { roll });
  };

  return (
    <div>
      <div className="bar">
        <input className="in" placeholder="Search child name or reference" value={q} onChange={(e) => setQ(e.target.value)} style={{ flex: 1, minWidth: 180 }} />
        <Sel v={st} set={setSt} opts={STATUSES} all="All statuses" />
        <Sel v={cls} set={setCls} opts={CLASSES} all="All classes" />
      </div>
      <div className="tw">
        <table>
          <thead><tr><th>Reference</th><th>Child</th><th>Class</th><th>Guardian</th><th>Applied</th><th>Status</th></tr></thead>
          <tbody>
            {list.map((a) => (
              <tr className="k" key={a.id} onClick={() => setSelId(a.id)}>
                <td>{a.ref}</td><td><b>{a.child}</b></td><td>{a.cls}{a.stream !== "General" ? " · " + a.stream : ""}</td>
                <td>{a.father}</td><td>{a.date}</td><td><Badge t={a.status} c={COLOR[a.status]} /></td>
              </tr>
            ))}
          </tbody>
        </table>
        {!list.length && <Empty m="No applications match these filters." />}
      </div>
      <div className="mu" style={{ marginTop: 8 }}>{list.length} of {apps.length} applications</div>

      {sel && (
        <Modal drawer onClose={() => setSelId(null)}>
          <h2>{sel.child}</h2>
          <Badge t={sel.status} c={COLOR[sel.status]} />
          <div style={{ margin: "12px 0" }}>
            {[["Reference", sel.ref], ["Applied on", sel.date], ["Class", sel.cls], ["Stream", sel.stream], ["Guardian", sel.father], ["Mobile", sel.phone]].map((r) => (
              <div className="row" key={r[0]}><span className="mu">{r[0]}</span><span>{r[1]}</span></div>
            ))}
            {sel.roll && <div className="row"><span className="mu">Admitted as</span><b>{sel.roll}</b></div>}
          </div>
          {sel.status !== "Approved" && (
            <div className="bar">
              <button className="btn p" onClick={() => admit(sel)}>Approve &amp; admit</button>
              {sel.status !== "Under Review" && <button className="btn" onClick={() => setStatus(sel.id, "Under Review")}>Mark under review</button>}
              {sel.status !== "Rejected" && <button className="btn" onClick={() => setStatus(sel.id, "Rejected")}>Reject</button>}
            </div>
          )}
          <button className="btn" onClick={() => setSelId(null)}>Close</button>
        </Modal>
      )}
    </div>
  );
}
