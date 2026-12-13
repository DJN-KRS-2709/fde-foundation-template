# UI guide: how ClaimPilot Triage looks

ClaimPilot Triage is an operations tool for claims handlers and team leads. It should feel calm, dense and trustworthy: lots of facts, no decoration. Use what is already here, so every screen looks like one product.

## Layout

- **Sidebar** (`Sidebar` in `src/ui/kit.jsx`): one item per screen. Today: Triage queue. Lab 4 adds Shadow and go-live, and the Go-Live Brief.
- **Top bar** (`Topbar`): the screen title, a one-line subtitle, and status pills on the right. The kill switch goes here in Lab 4.
- **Page** (`<div className="page">`): KPI cards first (`<div className="kpis">` with `Kpi`), then the work area.
- **Work area** (`<div className="work">`): the queue on the left, the Claim Inspector on the right (`<Panel className="insp">`).

## Components in `src/ui/kit.jsx`

| Component | Use it for |
|---|---|
| `Kpi` | A number with a label and one line of detail. Tones: `approve`, `escalate`, `decline`, `alert` |
| `Panel` | Any card with an optional title and actions |
| `DecisionBadge` | APPROVE, ESCALATE or DECLINE in the right color. `short={false}` gives the full label |
| `TypeBadge`, `RuleBadge` | The claim type, and an SOP rule id such as SOP-4 |
| `Sla` | Hours waiting against the 24-hour promise |
| `Toggle`, `Switch` | Test this claim live, and the kill switch |
| `Empty` | A friendly empty state |

## Classes in `src/styles.css`

- Queue: `.table`, `tr.row`, `tr.row.sel`, `.toolbar`, `.chip` (`.chip.on`), `.input`, `.scroll`
- Inspector: `.insp-head`, `.decision.APPROVE | .ESCALATE | .DECLINE` with `.big` and `.memo`, `.facts` with `.fact .k` and `.fact .v`, `.note` for the handler's words, `.trace` with `li.pass | .fail | .flag | .skip` and `.ic`, `.whatif`
- Shadow tab (Lab 4): `.grid-4`, `.grid-2`, `.type-card`, `.verdict.go | .shadow | .human`, `.meter` with `.mark` at 90%, `.criteria` (`li.no` for a miss), `.hist` with `.b` bars, `.stat-row` with `.stat`, `.ask`, `.kill`, `.banner.off`
- Go-Live Brief (Lab 4): `.brief` with `.brief-head`, `.brief-rec.go | .shadow | .human`, `.brief-ask`, `.brief-table`, `.brief-cols`, `.brief-sign` with `.line`, `.brief-check`, `.brief-foot`. Put the Print / Save PDF button in `.brief-tools`. Anything with `.no-print` is hidden on paper, and the print styles hide the sidebar and top bar so the brief prints as one A4 page.

## Words on screen

- Decisions read **Approve €1,500 advance**, **Escalate to adjuster**, **Decline advance** (`DECISION_LABEL` in `src/lib/format.js`).
- Say "a team lead signs" next to every approval. The app recommends, a person signs (CR-1).
- Show the rule ids a decision rests on, every time (CR-3).
- Money in euros with `eur()`. Waiting time with `waitLabel()`.
