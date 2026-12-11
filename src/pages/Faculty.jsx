import { useState } from "react";
import { CLASSES, SUBJ } from "../data/mockData.js";
import { Modal, Sel } from "../components/ui.jsx";
import Timetable from "../components/Timetable.jsx";

const SUBJECTS = ["English", "Urdu", "Maths", "Physics", "Chemistry", "Biology", "Computer", "Islamiyat", "Civics", "Economics", "Education", "Science"];
const DEPTS = ["Science", "Languages", "Humanities", "ICS"];

function AddTeacher({ onClose, onSave }) {
  const [f, setF] = useState({ name: "", phone: "", subject: SUBJECTS[0], dept: DEPTS[0], classes: [] });
  const [e, setE] = useState({});
  const toggle = (c) => setF({ ...f, classes: f.classes.includes(c) ? f.classes.filter((x) => x !== c) : [...f.classes, c] });

  const submit = () => {
    const x = {};
    if (f.name.trim().length < 3) x.name = "Enter the teacher's full name";
    if (!/^03\d{2}-?\d{7}$/.test(f.phone)) x.phone = "Use format 03XX-XXXXXXX";
    if (!f.classes.length) x.classes = "Assign at least one class";
    setE(x);
    if (!Object.keys(x).length) onSave({ ...f, name: f.name.trim() });
  };

  return (
    <Modal onClose={onClose}>
      <h2>Add Teacher</h2>
      <div className="f"><label>Full name</label><input className="in" value={f.name} placeholder="e.g. Ms. Sara Khan" onChange={(ev) => setF({ ...f, name: ev.target.value })} />{e.name && <span className="err">{e.name}</span>}</div>
      <div className="f"><label>Mobile</label><input className="in" value={f.phone} placeholder="0345-1234567" onChange={(ev) => setF({ ...f, phone: ev.target.value })} />{e.phone && <span className="err">{e.phone}</span>}</div>
      <div className="bar">
        <div className="f"><label>Subject</label><Sel v={f.subject} set={(v) => setF({ ...f, subject: v })} opts={SUBJECTS} /></div>
        <div className="f"><label>Department</label><Sel v={f.dept} set={(v) => setF({ ...f, dept: v })} opts={DEPTS} /></div>
      </div>
      <div className="f">
        <label>Assigned classes</label>
        <div className="bar">
          {CLASSES.map((c) => (
            <label key={c} style={{ display: "flex", gap: 4, alignItems: "center" }}>
              <input type="checkbox" checked={f.classes.includes(c)} onChange={() => toggle(c)} /> {c}
            </label>
          ))}
        </div>
        {e.classes && <span className="err">{e.classes}</span>}
      </div>
      <div className="bar">
        <button className="btn p" onClick={submit}>Save teacher</button>
        <button className="btn" onClick={onClose}>Cancel</button>
      </div>
    </Modal>
  );
}

export default function Faculty({ teachers, setTeachers }) {
  const [cls, setCls] = useState("1st Year");
  const [add, setAdd] = useState(false);
  const key = cls === "1st Year" || cls === "2nd Year" ? "Pre-Medical" : cls === "Class 9" || cls === "Class 10" ? "Science" : "General";

  const save = (t) => {
    setTeachers([...teachers, { ...t, id: teachers.length + 1, active: true, empId: "EMP-" + (101 + teachers.length) }]);
    setAdd(false);
  };

  return (
    <div className="grid">
      <div className="card">
        <div className="bar">
          <h2 style={{ margin: 0, flex: 1 }}>Faculty ({teachers.length})</h2>
          <button className="btn p" onClick={() => setAdd(true)}>+ Add Teacher</button>
        </div>
        <div className="tw">
          <table>
            <thead><tr><th>Emp ID</th><th>Name</th><th>Subject</th><th>Department</th><th>Assigned classes</th><th>Mobile</th></tr></thead>
            <tbody>
              {teachers.map((t) => (
                <tr key={t.id}><td>{t.empId}</td><td><b>{t.name}</b></td><td>{t.subject}</td><td>{t.dept}</td><td>{t.classes.join(", ")}</td><td>{t.phone}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <div className="card">
        <div className="bar">
          <h2 style={{ margin: 0, flex: 1 }}>Weekly Timetable</h2>
          <Sel v={cls} set={setCls} opts={CLASSES} />
        </div>
        <Timetable subs={SUBJ[key]} />
      </div>
      {add && <AddTeacher onClose={() => setAdd(false)} onSave={save} />}
    </div>
  );
}
