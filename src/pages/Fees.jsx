import { useState } from "react";
import { CLASSES, FEES, SESSIONS } from "../data/mockData.js";
import { Badge, Empty, Modal, Sel, feeC } from "../components/ui.jsx";

export default function Fees({ students }) {
  const [cls, setCls] = useState("");
  const [fs, setFs] = useState("");
  const [ses, setSes] = useState(SESSIONS[0]);
  const [view, setView] = useState(false);

  const base = FEES.filter((f) => students.some((s) => s.id === f.id) && (!cls || f.cls === cls) && f.session === ses);
  const list = base.filter((f) => !fs || f.fs === fs);
  const sum = (k) => base.filter((f) => f.fs === k).reduce((a, f) => a + f.amount, 0);

  return (
    <div>
      <div className="bar">
        <Sel v={ses} set={setSes} opts={SESSIONS} />
        <Sel v={cls} set={setCls} opts={CLASSES} all="All classes" />
        <Sel v={fs} set={setFs} opts={["Paid", "Pending", "Overdue"]} all="All statuses" />
        <button className="btn p" onClick={() => setView(true)}>Fee summary</button>
      </div>
      <div className="tw">
        <table>
          <thead><tr><th>Challan</th><th>Student</th><th>Class</th><th>Month</th><th>Amount</th><th>Due</th><th>Status</th></tr></thead>
          <tbody>
            {list.map((f) => (
              <tr key={f.id}>
                <td>{f.challan}</td><td><b>{f.name}</b></td><td>{f.cls}</td><td>{f.month}</td>
                <td>Rs {f.amount.toLocaleString()}</td><td>{f.due}</td>
                <td><Badge t={f.fs} c={feeC(f.fs)} /></td>
              </tr>
            ))}
          </tbody>
        </table>
        {!list.length && <Empty m="No challans for this filter or session." />}
      </div>

      {view && (
        <Modal onClose={() => setView(false)}>
          <h2>Leeds School &amp; College — Fee Summary</h2>
          <div className="mu">D.I. Khan · Session {ses} · {cls || "All classes"} · December</div>
          <div style={{ margin: "12px 0" }}>
            {[["Paid", "ok"], ["Pending", "wa"], ["Overdue", "er"]].map((k) => (
              <div className="row" key={k[0]}>
                <span><Badge t={k[0]} c={k[1]} /> {base.filter((f) => f.fs === k[0]).length} challans</span>
                <b>Rs {sum(k[0]).toLocaleString()}</b>
              </div>
            ))}
            <div className="row"><b>Total billed</b><b>Rs {(sum("Paid") + sum("Pending") + sum("Overdue")).toLocaleString()}</b></div>
          </div>
          <div className="bar noprint">
            <button className="btn p" onClick={() => window.print()}>Print</button>
            <button className="btn" onClick={() => setView(false)}>Close</button>
          </div>
        </Modal>
      )}
    </div>
  );
}
