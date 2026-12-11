import { useState } from "react";
import { STUDENTS, TEACHERS, APPLICATIONS, SESSIONS } from "./data/mockData.js";
import { Sel } from "./components/ui.jsx";
import Login from "./pages/Login.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Admissions from "./pages/Admissions.jsx";
import Students from "./pages/Students.jsx";
import Faculty from "./pages/Faculty.jsx";
import Academics from "./pages/Academics.jsx";
import Fees from "./pages/Fees.jsx";

const NAV = [
  ["dashboard", "🏠", "Dashboard"],
  ["admissions", "📥", "Admissions"],
  ["students", "🎓", "Students"],
  ["faculty", "👩‍🏫", "Faculty & Timetable"],
  ["attendance", "✅", "Attendance & Results"],
  ["fees", "🧾", "Fees & Challans"],
];

export default function App() {
  const [admin, setAdmin] = useState(null);
  const [open, setOpen] = useState(window.innerWidth > 800);
  const [page, setPage] = useState("dashboard");
  const [ses, setSes] = useState(SESSIONS[0]);
  const [students, setStudents] = useState(STUDENTS);
  const [teachers, setTeachers] = useState(TEACHERS);
  const [apps, setApps] = useState(APPLICATIONS);

  if (!admin) return <Login onLogin={setAdmin} />;

  const go = (p) => {
    setPage(p);
    if (window.innerWidth <= 800) setOpen(false);
  };
  const views = {
    dashboard: <Dashboard students={students} teachers={teachers} apps={apps} go={go} />,
    admissions: <Admissions apps={apps} setApps={setApps} students={students} setStudents={setStudents} />,
    students: <Students students={students} setStudents={setStudents} />,
    faculty: <Faculty teachers={teachers} setTeachers={setTeachers} />,
    attendance: <Academics students={students} />,
    fees: <Fees students={students} />,
  };

  return (
    <div className="app">
      <aside className={"side " + (open ? "o" : "c")}>
        <div className="logo">
          <i>L</i>
          <span className="lb">Leeds School<br /><small className="mu">&amp; College · Admin</small></span>
        </div>
        {NAV.map((n) => (
          <button key={n[0]} className={"nav" + (page === n[0] ? " on" : "")} onClick={() => go(n[0])}>
            <span>{n[1]}</span><span className="lb">{n[2]}</span>
          </button>
        ))}
      </aside>
      <div className="main">
        <header className="top">
          <button className="btn" aria-label="Toggle sidebar" onClick={() => setOpen(!open)}>☰</button>
          <h1>
            Leeds School &amp; College — D.I. Khan
            <small>{NAV.find((n) => n[0] === page)[2]} · Admin Portal · Khyber Pakhtunkhwa</small>
          </h1>
          <Sel v={ses} set={setSes} opts={SESSIONS} />
          <span className="mu">{admin.name}</span>
          <button className="btn" onClick={() => { setAdmin(null); setPage("dashboard"); }}>Log out</button>
        </header>
        <div className="pg">{views[page]}</div>
      </div>
    </div>
  );
}
