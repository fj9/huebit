# Rework the circular view: change spec

> **Status:** Draft, awaiting human review. Merging the PR that adds this file approves it.
> **Source:** issue #37 and the owner's answers during drafting · **Drafted:** 2026-12-31 by the spec agent · **App brief:** docs/brief.md

Evidence tags used throughout:
**[Stated]** came from the issue or the owner's comments ·
**[Assumption]** inferred by the agent, not verified ·
**[Question]** needs the owner's answer.

"Notes" means the owner's research, `docs/changes/issue-37/assets/asset-4.md`.

## 1. Summary

The circular view becomes a tracker with concentric rings and three zoom levels: Month, Quarter and Year. [Stated]

## 2. Why

"The current view uses one ring and leaves the centre empty. The new one shows several habits, or a whole year of one, in the same space. Logging today takes a big button rather than a thin wedge. A count shows progress without a streak that can break. It's easier to see what has been missed and what is still to come." [Stated]

## 3. What changes

**Rings**

- **Month:** one ring per habit, up to five, with each day lined up across the rings. You tick which habits show; it starts with the first five added, the first outermost. [Stated]
- **Quarter:** three rings for one habit, one per month, first month innermost. [Stated]
- **Year:** twelve rings for one habit, January innermost. [Stated]
- **Gap:** ring labels sit at the top, between the last day and the 1st. [Stated]
- **Dates:** in Month, date numbers sit outside the outer ring. [Stated]

**Days**

- Done, missed, future and today each look different. [Stated] Rest days are left for a later change. [Stated]
- A past day is "missed" from the day the habit was added, or its earliest logged day if sooner. Earlier days look blank. [Stated]
- Graded habits keep their existing levels and colours. Darker shades mean more, and the key lists the levels. [Stated]

**Centre, logging and moving around**

- The habit name or date and the count all sit inside the ring. [Stated]
- In Month, a large central button logs today. With several habits or a graded one, it opens a short list to tick or pick an amount. [Stated]
- Earlier days are edited in Month only, by tap or drag. [Stated]
- In Quarter and Year, tapping a ring opens that month. [Stated]

**Comparing habits**

- In the circle layout, the shared Month rings replace Compare's separate circles. [Stated] This is an exception to the brief's "no shared grid". [Stated]

Today, circles exist only for Month (one habit, one ring) and Year (one slice per month). Quarter has no circle. [Assumption: read from the code]

## 4. What does not change

- Anything already logged is kept. [Stated]
- Today keeps its clear outline. [Stated]
- Dates stay readable in month view. [Stated]
- The arrows still move between months, and you cannot go into the future. [Stated]
- Colour is never the only way to tell states apart. [Stated]
- The Grid layout stays, including Compare in Grid layouts, Week and Quarter. [Stated]
- Week view stays as it is, without a circle. [Stated]

**Out of scope:** a separate grid view for comparing data [Stated]; rest days. [Stated]

## 5. Wireframes and references

| File | What it shows | Notes |
|---|---|---|
| docs/changes/issue-37/assets/asset-1.png | Year: twelve rings, "128 days", a pale/strong key | Wireframe [Stated] |
| docs/changes/issue-37/assets/asset-2.png | Quarter: three rings, "38 times so far", monthly totals | Wireframe [Stated] |
| docs/changes/issue-37/assets/asset-3.png | Month: four habit rings, "Log today", "This month: 38 of 48" | Count moves inside the ring; date numbers are added [Stated] |
| docs/changes/issue-37/assets/asset-4.md | Design notes: views, logging, states, accessibility | Owner's research; answers above take precedence [Stated] |

## 6. Done when

- [ ] Month shows up to five chosen habit rings with days aligned. [Stated]
- [ ] Quarter and Year show one habit, with the earliest month innermost. [Stated]
- [ ] Today can be logged from the central button in Month, including several or graded habits. [Stated]
- [ ] An earlier day can be corrected by tap or drag in Month; future days cannot be logged. [Stated]
- [ ] Tapping a month ring opens that month. [Stated]
- [ ] Done, missed, future and today can be told apart without relying on colour, and the key lists a graded habit's levels. [Stated]
- [ ] Date numbers are readable outside the outer ring, and today is outlined. [Stated]
- [ ] The name or date and the count are inside the ring. [Stated]
- [ ] Each segment is read out with date, habit and state (Notes). [Stated]
- [ ] Grid layouts and Week view behave as before, and logged data is unchanged. [Stated]

## 7. Assumptions

| # | Assumption | Why it matters | How to validate |
|---|---|---|---|
| A1 | Every ring has 31 slots, and dates that do not exist are left blank (Notes say so; the wireframes are unclear). [Assumption] | Day alignment | Check February |
| A2 | Quarters remain calendar quarters. [Assumption] | Which months show | Confirm |
| A3 | The arrows also keep working in Quarter and Year. [Assumption] | Navigation | Confirm |
| A4 | The wireframes' habit names, dates and counts are examples only. [Assumption] | Avoids building sample content | Confirm |
| A5 | The Month count is days logged out of days counted so far, across the shown habits. [Assumption] | Centre content | Confirm |
| A6 | The app does not record when a habit was added, so existing habits count "missed" from their earliest logged day. [Assumption] | Day states | Check during Plan |
| A7 | Quarter gets the Grid/Circle switch, so its grid stays available. [Assumption] | Navigation | Confirm |

## 8. Open questions for the owner

| # | Question | Why it matters | Default if unanswered |
|---|---|---|---|
| Q12 | Which of Notes' extras are in: showing the date before confirming an edit, fill animation, pinch to zoom, haptic? [Question] | Size of the change | Only show the date before confirming |

## 9. Evidence and gaps

- **Supplied by the owner:** the issue, three wireframes, design notes and answers to questions during drafting.
- **Not evidenced:** how other apps do this. The notes cite studies and platform guidance, which have not been checked.

## 10. Next step

On merge, the change moves to Plan, where it is split into small stories.
