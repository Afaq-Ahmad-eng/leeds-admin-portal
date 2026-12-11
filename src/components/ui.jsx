export const Badge = ({ t, c }) => <span className={"b " + c}>{t}</span>;

export const Empty = ({ m }) => (
  <div className="empty">📭<br />{m}</div>
);

export const Modal = ({ onClose, children, drawer }) => (
  <div className={"ov s" + (drawer ? "" : " m")} onClick={onClose}>
    <div className={drawer ? "dr" : "md"} onClick={(e) => e.stopPropagation()}>
      {children}
    </div>
  </div>
);

export const stC = (s) => ({ Active: "ok", New: "wa", Pending: "er", Paid: "ok" }[s] || "nu");
export const feeC = (s) => ({ Paid: "ok", Pending: "wa", Overdue: "er" }[s]);

export const Sel = ({ v, set, opts, all }) => (
  <select className="in" value={v} onChange={(e) => set(e.target.value)}>
    {all && <option value="">{all}</option>}
    {opts.map((o) => (
      <option key={o} value={o}>{o}</option>
    ))}
  </select>
);
