import { useState } from "react";
import { CLASSES, STREAMS } from "../data/mockData.js";
import { Badge, Empty, Modal, Sel, stC } from "../components/ui.jsx";

const SECTIONS = ["A", "B", "C", "D"];

function AddForm({ onClose, onSave }) {
  const [f, setF] = useState({ name: "", father: "", phone: "", cls: "Class 1", sec: "A", stream: "General" });
  const [e, setE] = useState({});
  const set = (k, v) => setF({ ...f, [k]: v });
  const inter = f.cls === "1st Year" || f.cls === "2nd Year";
  const opts = inter ? STREAMS.slice(2) : f.cls === "Class 9" || f.cls === "Class 10" ? ["Science", "Arts"] : ["General"];
  const stream = opts.includes(f.stream) ? f.stream : opts[0];

  const submit = () => {
    const x = {};
    if (f.name.trim().length < 3) x.name = "Enter full name (min 3 letters)";
    if (f.father.trim().length < 3) x.father = "Enter father name";
    if (!/^03\d{2}-?\d{7}$/.test(f.phone)) x.phone = "Use format 03XX-XXXXXXX";
    setE(x);
    if (!Object.keys(x).length) onSave({ ...f, name: f.name.trim(), father: f.father.trim(), stream });
  };

  const field = (k, label, ph) => (
    <div className="f">
      <label>{label}</label>
      <input className="in" value={f[k]} placeholder={ph} onChange={(ev) => set(k, ev.target.value)} />
      {e[k] && <span className="err">{e[k]}</span>}
    </div>
  );

  return (
    <Modal onClose={onClose}>
      <h2>Add Student</h2>
      {field("name", "Student name", "e.g. Ahmad Khan")}
      {field("father", "Father name", "")}
      {field("phone", "Guardian phone", "0333-1234567")}
      <div className="bar">
        <div className="f"><label>Class</label><Sel v={f.cls} set={(v) => set("cls", v)} opts={CLASSES} /></div>
        <div className="f"><label>Section</label><Sel v={f.sec} set={(v) => set("sec", v)} opts={SECTIONS} /></div>
        <div className="f"><label>Stream</label><Sel v={stream} set={(v) => set("stream", v)} opts={opts} /></div>
      </div>
      <div className="bar">
        <button className="btn p" onClick={submit}>Save student</button>
        <button className="btn" onClick={onClose}>Cancel</button>
      </div>
    </Modal>
  );
}

export default function Students({ students, setStudents }) {
  const [q, setQ] = useState("");
  const [cls, setCls] = useState("");
  const [sec, setSec] = useState("");
  const [st, setSt] = useState("");
  const [ad, setAd] = useState("");
  const [sel, setSel] = useState(null);
  const [add, setAdd] = useState(false);

  const list = students.filter(
    (s) =>
      (!q || (s.name + s.roll).toLowerCase().includes(q.toLowerCase())) &&
      (!cls || s.cls === cls) && (!sec || s.sec === sec) && (!st || s.stream === st) && (!ad || s.status === ad)
  );

  const save = (s) => {
    setStudents([...students, { ...s, id: students.length + 1, roll: "LSC-" + (1001 + students.length), status: "New", addr: "D.I. Khan" }]);
    setAdd(false);
  };

  return (
    <div>
      <div className="bar">
        <input className="in" placeholder="Search name or roll no." value={q} onChange={(e) => setQ(e.target.value)} style={{ flex: 1, minWidth: 180 }} />
        <Sel v={cls} set={setCls} opts={CLASSES} all="All classes" />
        <Sel v={sec} set={setSec} opts={SECTIONS} all="All sections" />
        <Sel v={st} set={setSt} opts={STREAMS} all="All streams" />
        <Sel v={ad} set={setAd} opts={["Active", "New", "Pending"]} all="Any status" />
        <button className="btn p" onClick={() => setAdd(true)}>+ Add Student</button>
      </div>
      <div className="tw">
        <table>
          <thead><tr><th>Roll No</th><th>Name</th><th>Class</th><th>Sec</th><th>Stream</th><th>Admission</th></tr></thead>
          <tbody>
            {list.map((s) => (
              <tr className="k" key={s.id} onClick={() => setSel(s)}>
                <td>{s.roll}</td><td><b>{s.name}</b></td><td>{s.cls}</td><td>{s.sec}</td><td>{s.stream}</td>
                <td><Badge t={s.status} c={stC(s.status)} /></td>
              </tr>
            ))}
          </tbody>
        </table>
        {!list.length && <Empty m="No students match these filters." />}
      </div>
      <div className="mu" style={{ marginTop: 8 }}>{list.length} of {students.length} students</div>

      {sel && (
        <Modal drawer onClose={() => setSel(null)}>
          <h2>{sel.name}</h2>
          <Badge t={sel.status} c={stC(sel.status)} />
          <div style={{ marginTop: 12 }}>
            {[["Roll No", sel.roll], ["Father", sel.father], ["Class", sel.cls + " – " + sel.sec], ["Stream", sel.stream], ["Phone", sel.phone], ["Address", sel.addr]].map((r) => (
              <div className="row" key={r[0]}><span className="mu">{r[0]}</span><span>{r[1]}</span></div>
            ))}
          </div>
          <button className="btn" style={{ marginTop: 14 }} onClick={() => setSel(null)}>Close</button>
        </Modal>
      )}
      {add && <AddForm onClose={() => setAdd(false)} onSave={save} />}
    </div>
  );
}
