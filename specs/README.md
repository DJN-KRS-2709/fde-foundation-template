# Specs

Lab 1 writes `specs/triage-spec.md` here. Labs 2 to 4 build and test against it. Use these headings:

1. **The outcome.** The promise (24 hours), today's number (11 days), and what the app changes.
2. **Users.** Who uses each screen: handlers, team leads, the Head of Claims.
3. **Decisions.** APPROVE (the €1,500 advance, a team lead signs), ESCALATE (an adjuster calls), DECLINE (no advance, the claim continues).
4. **Rules.** Every SOP and compliance rule the engine applies, with its number, the claim fields it reads in `data/claims.json`, and the decision it leads to.
5. **Order of precedence.** Which rule wins when two apply.
6. **Critical errors.** C1 to C5 from `kestrel/rules/compliance-rules.md`, and how the app prevents each one.
7. **Screens.** The triage queue, the Claim Inspector, and in Lab 4 the Shadow mode and go-live tab.
8. **How we will know it works.** The golden set in `evals/`, the held-out set, and the go-live rule.
9. **Out of scope.** What this version will not do, and why.
