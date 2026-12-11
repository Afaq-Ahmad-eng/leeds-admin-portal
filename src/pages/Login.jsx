import { useState } from "react";

export default function Login({ onLogin }) {
  const [id, setId] = useState("");
  const [pw, setPw] = useState("");
  const [err, setErr] = useState("");

  const submit = (e) => {
    e.preventDefault();
    if (id.trim().toLowerCase() === "Superadmin" && pw === "admin@123") onLogin({ name: "Administrator" });
    else setErr("Invalid admin ID or password.");
  };

  return (
    <div className="lg">
      <form className="card" onSubmit={submit}>
        <div className="logo"><i>L</i><span>Leeds School<br /><small className="mu">&amp; College · Admin Portal</small></span></div>
        <h2>Administrator Login</h2>
        <div className="f"><label>Admin name</label><input className="in" value={id} onChange={(e) => setId(e.target.value)} autoComplete="username" /></div>
        <div className="f"><label>Password</label><input className="in" type="password" value={pw} onChange={(e) => setPw(e.target.value)} autoComplete="current-password" /></div>
        {err && <div className="err" style={{ marginBottom: 8 }}>{err}</div>}
        <button className="btn p" type="submit" style={{ width: "100%" }}>Sign in</button>
        <p className="mu" style={{ fontSize: 12 }}>Demo: admin / admin@123</p>
      </form>
    </div>
  );
}
