# Go-live and rollback rule

Agreed with the Head of Claims before day 1 of shadow mode. Applied per claim type, not to the whole queue.

## Go live for a claim type when all three hold

1. At least **90% agreement** with handlers over the two shadow weeks.
2. **Zero critical errors** in shadow mode (C1 to C5 in `compliance-rules.md`).
3. At least **20 shadow claims** of that type, so the number means something.

Claim types that miss any of the three stay with handlers, and the engine keeps running in shadow on them.

## Rollback

- Any critical error in production switches the engine off for that claim type the same day, using the kill switch.
- If weekly agreement for a live type drops below 85%, it goes back to shadow mode.
