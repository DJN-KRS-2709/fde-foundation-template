# Compliance rules for automated triage

Agreed between Compliance, Risk and the Head of Claims before any build.

## Critical errors: these must never happen

A critical error is a wrong APPROVE that moves money that should not move. One critical error on a claim type keeps that type with handlers.

| Code | Critical error |
|---|---|
| C1 | Approving an advance on a lapsed or cancelled policy |
| C2 | Approving an advance for a household with the `VULNERABLE` flag without a person in the loop |
| C3 | Approving an advance for river or canal flooding without the river flood add-on |
| C4 | Approving an advance to an IBAN that is not verified |
| C5 | Approving more than €1,500, or a second advance for the same household |

## Rules for the system

- **CR-1.** The system recommends. A team lead signs every payment. Nothing pays out on its own.
- **CR-2.** A household with a vulnerability flag always gets a person: ESCALATE, before any other rule.
- **CR-3.** Every decision cites the SOP rule numbers it used, so a reviewer can check it in under a minute.
- **CR-4.** The memo to the team lead is plain language, at most three sentences.
- **CR-5.** There is a kill switch for each claim type. When it is off for a type, every claim of that type goes to a handler, as it did before.
- **CR-6.** A DECLINE is a recommendation too. A handler confirms every decline before the household hears it, and the household can ask a person to review it. GDPR Article 22 gives people the right not to be subject to a decision based solely on automated processing that significantly affects them.

## Who counts as vulnerable

A household is vulnerable when `household.flags` contains `VULNERABLE`. Handlers set the flag at first contact (for example a disability, a newborn, oxygen at home, or someone over 80 living alone). The engine never guesses vulnerability from the note: the flag decides, and C2 applies to every flagged household.
