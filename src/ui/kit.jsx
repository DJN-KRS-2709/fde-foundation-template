// Ready-made building blocks for ClaimPilot Triage. Use them so every screen looks like one product.
// See docs/ui-guide.md for when to use which.
import { DECISION_LABEL, DECISION_SHORT, TYPE_LABEL, waitLabel } from "../lib/format.js";

export function BrandMark({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <path d="M4 22 L16 6 L28 22 L20 18.5 L16 26 L12 18.5 Z" fill="#34d1bf" />
    </svg>
  );
}

export function Sidebar({ items, current, onSelect, footer }) {
  return (
    <aside className="side">
      <div className="brand">
        <div className="brand-mark"><BrandMark /></div>
        <div><b>ClaimPilot Triage</b><span>Kestrel Mutual</span></div>
      </div>
      {items.map((it) => (
        <button key={it.id} className={`nav-item ${current === it.id ? "on" : ""}`} onClick={() => !it.disabled && onSelect(it.id)} aria-current={current === it.id ? "page" : undefined} disabled={it.disabled}>
          <span aria-hidden="true">{it.icon}</span>
          {it.label}
          {it.count != null && <span className="count">{it.count}</span>}
          {it.soon && <span className="soon">{it.soon}</span>}
        </button>
      ))}
      <div className="side-foot">{footer}</div>
    </aside>
  );
}

export function Topbar({ title, sub, children }) {
  return (
    <header className="top">
      <div><h1>{title}</h1>{sub && <div className="sub">{sub}</div>}</div>
      <div className="spacer" />
      {children}
    </header>
  );
}

export function Kpi({ label, value, detail, tone = "" }) {
  return (
    <div className={`kpi ${tone}`}>
      <div className="label">{label}</div>
      <div className="v">{value}</div>
      {detail && <div className="d">{detail}</div>}
    </div>
  );
}

export function Panel({ title, actions, children, className = "" }) {
  return (
    <section className={`panel ${className}`}>
      {title && <div className="panel-head"><h2>{title}</h2><div className="spacer" />{actions}</div>}
      {children}
    </section>
  );
}

export const DecisionBadge = ({ decision, short = true }) => (
  <span className={`badge ${decision || "NONE"}`}>{decision ? (short ? DECISION_SHORT[decision] : DECISION_LABEL[decision]) : "Not triaged"}</span>
);
export const TypeBadge = ({ type }) => <span className="badge type">{TYPE_LABEL[type] || type}</span>;
export const RuleBadge = ({ rule }) => <span className="badge rule">{rule}</span>;

// Waiting time against the promise: teal within it, then amber (up to 3x), red (up to 7 days), dark red beyond.
export function Sla({ hours, promise = 24 }) {
  const level = hours <= promise ? "ok" : hours <= promise * 3 ? "warn" : hours <= 168 ? "late" : "severe";
  const w = Math.min(100, Math.round((hours / (promise * 6)) * 100));
  return (
    <div className={`sla ${level}`} title={`Waiting ${hours} h. Promise: ${promise} h.`}>
      <span className="num small">{waitLabel(hours)}</span>
      <span className="bar"><i style={{ width: `${w}%` }} /></span>
    </div>
  );
}

export function Switch({ on, danger = false }) {
  return <span className={`switch ${on ? "on" : ""} ${danger ? "danger" : ""}`} aria-hidden="true" />;
}

export function Toggle({ label, on, onChange, danger }) {
  return (
    <button type="button" className="toggle" role="switch" aria-checked={on} onClick={() => onChange(!on)}>
      <span>{label}</span>
      <Switch on={on} danger={danger} />
    </button>
  );
}

export function Empty({ icon = "◎", title, children }) {
  return (
    <div className="empty">
      <div className="icon" aria-hidden="true">{icon}</div>
      <h3>{title}</h3>
      <div className="small">{children}</div>
    </div>
  );
}
