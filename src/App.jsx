// ClaimPilot Triage: the starter shell. It already loads Kestrel's claims.
// Lab 2 builds the decision engine, the triage queue decisions and the Claim Inspector.
// Lab 4 adds the Shadow mode and go or no-go tab and the Go-Live Brief.
import { useMemo, useState } from "react";
import { CLAIMS, META } from "./lib/data.js";
import { hoursBetween, median, waitLabel } from "./lib/format.js";
import { ENGINE_VERSION } from "./engine/decide.js";
import { Empty, Kpi, Panel, Sidebar, Sla, Topbar, TypeBadge, DecisionBadge } from "./ui/kit.jsx";

export default function App() {
  const [selected, setSelected] = useState(null);
  const rows = useMemo(
    () => CLAIMS.map((c) => ({ ...c, waiting: hoursBetween(c.reported_at, META.queue_clock) })).sort((a, b) => b.waiting - a.waiting),
    []
  );
  const medianWait = median(rows.map((r) => r.waiting));

  return (
    <div className="app">
      <Sidebar
        current="queue"
        onSelect={() => {}}
        items={[
          { id: "queue", label: "Triage queue", icon: "▤", count: rows.length },
          { id: "shadow", label: "Shadow mode", icon: "◐", soon: "Lab 4", disabled: true },
          { id: "brief", label: "Go-Live Brief", icon: "▧", soon: "Lab 4", disabled: true },
        ]}
        footer={<><b>Utrecht claims hub</b><br />Engine: <span className="mono">{ENGINE_VERSION}</span></>}
      />
      <main className="main">
        <Topbar title="Emergency advance queue" sub={`${META.storm} · queue clock ${META.queue_clock.replace("T", " ")}`}>
          <span className="pill storm"><span className="dot" /> {META.storm}</span>
        </Topbar>
        <div className="page">
          <div className="kpis">
            <Kpi label="In queue" value={rows.length} detail="Storm Ilse emergency advances" />
            <Kpi label="Median wait" value={waitLabel(medianWait)} detail="Promise: 24 h" tone="alert" />
            <Kpi label="Approve" value="0" detail="Lab 2 builds the engine" tone="approve" />
            <Kpi label="Escalate" value="0" detail="Lab 2 builds the engine" tone="escalate" />
            <Kpi label="Decline" value="0" detail="Lab 2 builds the engine" tone="decline" />
          </div>
          <div className="work">
            <Panel title="Triage queue" actions={<span className="muted small">{rows.length} claims, longest wait first</span>}>
              <div className="scroll">
                <table className="table">
                  <thead><tr><th>Claim</th><th>Type</th><th>Waiting</th><th>Decision</th></tr></thead>
                  <tbody>
                    {rows.map((c) => (
                      <tr key={c.id} className={`row ${selected === c.id ? "sel" : ""}`} onClick={() => setSelected(c.id)}>
                        <td><div className="cell-main">{c.household_name}</div><div className="cell-sub mono">{c.id} · {c.city}</div></td>
                        <td><TypeBadge type={c.claim_type} /></td>
                        <td><Sla hours={c.waiting} /></td>
                        <td><DecisionBadge decision={null} /></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Panel>
            <Panel className="insp">
              <Empty icon="⌕" title="Claim Inspector">
                {selected ? <>You picked <b>{selected}</b>. </> : null}
                The inspector, the decision engine and the rule trace arrive in Lab 2.
                <br />Start with <span className="mono">specs/triage-spec.md</span> from Lab 1.
              </Empty>
            </Panel>
          </div>
        </div>
      </main>
    </div>
  );
}
