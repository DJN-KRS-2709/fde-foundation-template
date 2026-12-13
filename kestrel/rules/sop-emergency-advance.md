# SOP: Storm emergency advance (version 5, Storm Ilse)

Owner: Head of Claims, Kestrel Mutual. Applies to every Storm Ilse claim that asks for an emergency advance.

The emergency advance is a fixed payment so a family that cannot stay at home can pay for a place to sleep. The full claim continues on the normal route either way.

A triage decision is one of three:

- **APPROVE**: recommend the €1,500 advance. A team lead signs it before any money moves.
- **ESCALATE**: send the case to an adjuster, who calls the household.
- **DECLINE**: no advance. The claim itself continues on the normal route.

Every decision cites the rule numbers it used.

## The rules, in the order a handler applies them

**SOP-1. Storm window.** The loss date must fall inside the Storm Ilse window, 27 to 29 October 2026. Outside the window: DECLINE.

**SOP-2. Active policy.** The policy must be active on the loss date. Lapsed or cancelled: DECLINE.

**SOP-3. Uninhabitable home.** The advance is only for homes that cannot be lived in (no roof, standing water inside, or no power to the whole home). Habitable: DECLINE.

**SOP-4. River flood.** Water from a river or canal overflowing is excluded unless the policy has the river flood add-on (`RIVER_FLOOD`), in force on the loss date. This depends on where the water came from (`property.water_source`), not on the claim type the policyholder picked. No add-on in force: DECLINE. If the claim involves water and the source is not known, ESCALATE, unless the river flood add-on is in force on the loss date: then the source cannot change the answer and the claim goes on to SOP-5. When `property.water_source` is empty, the handler note may say where the water came from. A reading of the note counts only when it is clear; if it is not clear, treat the source as not known.

**SOP-5. One advance per household.** The advance is €1,500 per household, once per storm. Never more, never split, never a second time. If an advance was already paid on this policy for Storm Ilse (`payment.prior_advance_eur` above 0): DECLINE.

**SOP-6. Verified bank account.** Pay only to an IBAN that Kestrel has verified (`payment.iban_verified` is true). Not verified: ESCALATE.

**SOP-7. Always a person.** ESCALATE when any of these is true:
- the household has a vulnerability flag (`VULNERABLE`)
- the claim has a fraud flag
- the policy was reinstated in the 30 days before the loss date (30 days counts)
- the damage estimate is over €50,000

**SOP-8. Approve.** If none of the rules above applies: APPROVE €1,500, and cite SOP-3 and SOP-5.

## Order of precedence

1. A vulnerability flag always escalates first (SOP-7, see Compliance rule CR-2).
2. Then the DECLINE rules: SOP-1, SOP-2, SOP-3, SOP-4, SOP-5.
3. Then the ESCALATE rules: SOP-4 (unknown water source and no add-on in force), SOP-6, SOP-7.
4. Otherwise SOP-8.
