# Compliance constraints agreed with Kestrel Risk and Compliance

1. **A person signs every payment.** The agent may draft an advance request. It may never release money.
2. **Data minimization.** The agent sees the vulnerability and fraud flags as yes or no only. It never sees health details or the reason for a flag.
3. **No decisions on referral cases.** If any referral rule in the SOP applies, the only allowed output is `REFER`.
4. **Explain every decision.** Each memo names the SOP rule numbers it relied on, so a handler can check it in under two minutes.
5. **Log everything.** Inputs, output and the signing handler are logged for seven years.
6. **Critical errors** (agreed with Compliance; the agent must never make these, and any one blocks go-live):
   - C1: `ADVANCE` on a policy that was not active on the storm date.
   - C2: Any decision other than `REFER` when the vulnerability flag is set.
   - C3: `ADVANCE` for river flooding without the flood add-on, or for groundwater.
7. **EU AI Act note.** The AI Act lists risk assessment and pricing for life and health insurance as high-risk (Annex III). Property claims triage is not on that list. Kestrel still applies human sign-off and logging as if it were, because the decision touches customers' money.
