export const TYPE_LABEL = {
  wind_roof: "Wind and roof",
  water_ingress: "Water ingress",
  river_flood: "River flood",
  contents_only: "Contents only",
};
export const DECISION_LABEL = {
  APPROVE: "Approve €1,500 advance",
  ESCALATE: "Escalate to adjuster",
  DECLINE: "Decline advance",
};
export const DECISION_SHORT = { APPROVE: "Approve", ESCALATE: "Escalate", DECLINE: "Decline" };

export const eur = (n) =>
  new Intl.NumberFormat("en-IE", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(n || 0);

export function hoursBetween(fromIso, toIso) {
  return Math.max(0, Math.round((new Date(toIso) - new Date(fromIso)) / 36e5));
}

export function waitLabel(hours) {
  hours = Math.round(hours);
  if (hours < 48) return `${hours} h`;
  const d = Math.floor(hours / 24);
  const h = hours % 24;
  return h ? `${d} d ${h} h` : `${d} d`;
}

export const pct = (a, b) => (b ? Math.round((100 * a) / b) : 0);

export function median(values) {
  if (!values.length) return 0;
  const s = [...values].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
}
