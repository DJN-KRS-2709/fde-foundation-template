# Go-live and rollback rule

Agreed with the Head of Claims before day 1 of shadow mode. Applied per claim type, not to the whole queue.

## Go live for a claim type when all four hold

1. At least **90% agreement** with handlers over the two shadow weeks.
2. **Zero critical errors** in shadow mode (C1 to C5 in `compliance-rules.md`).
3. At least **20 shadow claims** of that type, so the number means something.
4. **Zero critical errors** for that type in the latest eval run, on the golden set and the held-out set.

Claim types that miss any of the four stay with handlers, and the engine keeps running in shadow on them.

## How the shadow numbers are counted

- **Agreement:** the engine made the same decision as the handler.
- **Safe deferral:** the engine escalated and the handler then decided. It is not agreement, and it is not a disagreement: nothing unsafe happened.
- **Disagreement:** the engine and the handler decided differently, and the engine did not escalate.
- **Critical errors** are counted from the claim facts against C1 to C5, whatever the handler did. A handler can break the SOP too: those rows are marked as human critical errors and never count for or against the engine.
- With fewer than 100 claims, show the 95% confidence interval next to every agreement number, so nobody reads 94% on 18 claims as a sure thing.

## Rollback

- Any critical error in production switches the engine off for that claim type the same day, using the kill switch for that type.
- If weekly agreement for a live type drops below 85%, it goes back to shadow mode.
