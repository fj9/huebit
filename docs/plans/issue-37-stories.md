# Stories for the reworked circular view

## Story: Redraw the circular month as a gapped ring
Label: feature

As a tracker, I want the circular month to have a gap at the top and date numbers outside the ring, so that I can see where the month starts and read the dates easily.

This rests on the spec's assumption that every ring has 31 slots, with dates that do not exist left blank.

### Acceptance criteria
- [ ] In Month with the Circle layout, the habit's ring has a gap at the top, between the last day and the 1st, and the ring label sits in the gap
- [ ] The ring has 31 slots, and dates that do not exist (for example 29 to 31 February 2027) are left blank
- [ ] Date numbers sit outside the ring and are readable
- [ ] Today keeps a clear outline
- [ ] Each segment is read out with its date, habit and state
- [ ] Tapping a day up to today still logs or corrects it, and future days cannot be logged
- [ ] The Grid layout and Week view behave as before, and logged data is unchanged

## Story: Show done, missed, future and today differently
Label: feature

As a tracker, I want each kind of day to look different, so that I can see what I have missed and what is still to come.

This rests on the spec's assumption that the app does not record when a habit was added, so existing habits count "missed" from their earliest logged day.

### Acceptance criteria
- [ ] In the circular Month, done, missed, future and today can be told apart without relying on colour
- [ ] A past day is shown as missed from the day the habit was added, or from its earliest logged day if that is sooner
- [ ] Days before that look blank
- [ ] Graded habits keep their existing levels and colours, with darker shades meaning more
- [ ] A key lists a graded habit's levels
- [ ] Each segment's read-out gives the state it shows
- [ ] Anything already logged is kept

## Story: Put the name and count inside the month ring
Label: feature

As a tracker, I want the habit name and a count in the middle of the ring, so that I can see my progress without a streak that can break.

This rests on the spec's assumption that the Month count is days logged out of days counted so far.

### Acceptance criteria
- [ ] In the circular Month, the habit name sits inside the ring
- [ ] The count for the month shown sits inside the ring, as days logged out of days counted so far
- [ ] The count updates when a day is logged or cleared
- [ ] The arrows still move between months, and you cannot go into the future

## Story: Compare habits as shared rings in the circular month
Label: feature

As a tracker with several habits, I want one ring per habit with the days lined up, so that I can see how the month is going across them.

This rests on reading the spec as putting the shared rings in Compare, with "One habit" still showing a single ring.

### Acceptance criteria
- [ ] In Compare, with Month and the Circle layout, one shared set of rings replaces the separate circles, one ring per chosen habit
- [ ] No more than five habit rings show at once
- [ ] You can tick which habits show; it starts with the first five added, the first of them outermost
- [ ] Each day lines up across the rings
- [ ] Ring labels sit in the gap at the top, and date numbers sit outside the outer ring
- [ ] The date and the count sit inside the rings, the count being days logged out of days counted so far across the shown habits
- [ ] Each segment is read out with its date, habit and state
- [ ] Done, missed, future and today can be told apart without relying on colour, and a key lists the levels of any graded habit shown
- [ ] Today is outlined, and tapping a day up to today still logs or corrects it for that ring's habit
- [ ] Compare in the Grid layout, Week and Quarter behaves as before

## Story: Log today from a central button in Month
Label: feature

As a tracker, I want a large button in the middle of the circular month, so that I can log today without tapping a thin wedge.

### Acceptance criteria
- [ ] The circular Month has a large central button that logs today
- [ ] With one yes/no habit shown, the button logs today for that habit
- [ ] With several habits shown, the button opens a short list to tick them
- [ ] For a graded habit, on its own or in the list, you can pick an amount
- [ ] The rings and the count update after logging
- [ ] The habit name or date and the count still sit inside the ring

## Story: Correct earlier days by tap or drag in Month
Label: feature

As a tracker, I want to see the date before I confirm a change to an earlier day, so that I do not edit the wrong one by mistake.

This uses the spec's default for Notes' extras: only showing the date before confirming is included.

### Acceptance criteria
- [ ] In the circular Month, an earlier day can be chosen by tapping it or by dragging around the ring
- [ ] The date of the chosen day is shown in the centre, and nothing changes until you confirm
- [ ] Confirming corrects that day for the habit whose ring was chosen, including picking an amount for a graded habit
- [ ] Future days cannot be logged
- [ ] Logging from the Grid layouts and Week view behaves as before

## Story: Add a circular quarter with three month rings
Label: feature

As a tracker, I want a quarter of one habit as three rings, so that I can see whether it is improving.

This rests on the spec's assumptions that Quarter gets the Grid/Circle switch, quarters are calendar quarters and the arrows keep working.

### Acceptance criteria
- [ ] Quarter has a Grid/Circle switch, and the Circle layout shows one habit as three rings, one per month, with the first month innermost
- [ ] Ring labels sit in the gap at the top, and every ring has 31 slots with dates that do not exist left blank
- [ ] The habit name or date and the count sit inside the rings
- [ ] Done, missed, future and today can be told apart without relying on colour, today is outlined, and a key lists a graded habit's levels
- [ ] Each segment is read out with its date, habit and state
- [ ] Tapping a ring opens that month, and days are not edited from the quarter rings
- [ ] The arrows move between quarters, and you cannot go into the future
- [ ] The Quarter grid, including in Compare, behaves as before

## Story: Redraw the circular year as twelve month rings
Label: feature

As a tracker, I want a whole year of one habit as twelve rings, so that I can see what shape my year had.

This rests on the spec's assumption that the arrows keep working in Year.

### Acceptance criteria
- [ ] In Year with the Circle layout, one habit shows as twelve rings, with January innermost
- [ ] Ring labels sit in the gap at the top, and every ring has 31 slots with dates that do not exist left blank
- [ ] The habit name or date and the count sit inside the rings
- [ ] Done, missed, future and today can be told apart without relying on colour, today is outlined, and a key lists a graded habit's levels
- [ ] Each segment is read out with its date, habit and state
- [ ] Tapping a ring opens that month, and days are not edited from the year rings
- [ ] The arrows move between years, and you cannot go into the future
- [ ] The Year grid and Week view behave as before, and logged data is unchanged
