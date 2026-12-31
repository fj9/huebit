# Circular habit tracker: design notes

31 Dec 2026 · @Frankie

A circular tracker works best as a set of concentric tracks, where each angle is a date and each ring is either a habit or a month.

| View | Angle | Rings | Question it answers |
| --- | --- | --- | --- |
| Month | Day 1–31 | Up to 5 habits | How is this month going? |
| Quarter | Day 1–31 | 3 months of one habit | Is it improving? |
| Year | Day 1–31 | 12 months of one habit | What shape did my year have? |

## The current view

The December 2026 wheel is clean, with a clear outline on today and large, readable dates. These changes would make it do more:

- **One ring, one habit.** Splitting the band into tracks shows several habits at once.
- **An empty centre.** Put the habit name, the count (“2 of 31”) and a log button there.
- **Two shades of blue.** The 12th and 23rd differ; if that shows amount, add a key.
- **No seam.** A gap at the top marks where the month starts and holds ring labels, as in the printed wheel.
- **Past and future look alike.** Draw future days fainter than missed ones.

## Psychology of the circle

Use the circle for the feeling of a cycle filling up, not for precise comparison.

- **Closing the loop.** An unfinished ring shows how far is left. People [sped up as they neared a reward](https://business.columbia.edu/faculty/research/goal-gradient-hypothesis-resurrected-purchase-acceleration-illusionary-goal) in loyalty-card research; that a month-ring does the same is my inference.
- **A fresh start.** Each new circle is empty, so a poor month does not carry over visually.
- **Rhythm over streaks.** Gaps sit inside a whole, so show a total in the centre rather than a run that can break.
- **Harder to read.** In a [study of daily traffic-accident data](https://cg.tuwien.ac.at/research/publications/2019/waldner-2019-rld), a straight bar chart beat radial charts on accuracy, speed and preference. Offer a grid view of the same data.
- **Outer rings look bigger.** The same day covers more area further out, so put the habit or month that matters most on the outside.

## Logging flow

Logging should never depend on hitting a thin wedge.

1. Open the app to this month, with today outlined.
2. Tap the large button in the centre to log today.
3. For several habits, the button opens a short list: tick, or pick an amount.
4. Today’s segments fill with a brief animation and a light haptic, and the count goes up.
5. To fix an earlier day, tap or drag around the ring; the centre shows the date before you confirm.
6. Pinch out, or use the Month, Quarter and Year switch, to zoom. Tap a month ring to open it.

Apple asks for [touch targets of at least 44 × 44 points](https://developer.apple.com/design/tips). Thin ring segments are much smaller, so quarter and year views are mainly for looking.

## Month view

Each ring is a habit, and one spoke across all rings is one day.

![Diagram: Month: one ring per habit (month view · 4 habit rings)](images/chart-1f5995320ee122f2.png)

+ Month \| Quarter \| Year
  + January 2027
  + AM
  + PM
  + Move
  + Read
  + This month: 38 of 48
  + Tap a day to edit
  + Log today · 12 Jan

## Quarter view

January sits inside and March outside, so the habit grows outwards like tree rings. Every ring has 31 slots to keep dates aligned, and February’s last three stay empty.

![Diagram: Quarter: one habit, three months (quarter view · 3 month rings)](images/chart-9356e8f9ebf17805.png)

+ Journalling
  + Quarter 1, 2027
  + Mar
  + Feb
  + Jan
  + 38
  + times so far
  + Jan 23 \| Feb 15 \| Mar to come
  + Tap a ring to open that month

## Year view

A year does fit, as 12 rings of up to 31 segments. On a phone each ring is only about 10 points deep, so it shows the shape of the year and tapping opens a month.

![Diagram: Year: twelve rings, one habit (year view · 12 month rings)](images/chart-e01a0cb8139678b0.png)

*The text below describes the image above and may be incomplete or inexact.*

+ Exercise
  + 2027
  + Dec
  + Jun
  + Jan
  + 128
  + days
  + Pale: short \| Strong: long
  + Tap a ring to open that month

## Drawing and interaction rules

One ring component can draw all three views if it takes a list of rings, each with 31 slots.

- **Angle:** day 1 starts just right of a 40° gap at the top and runs clockwise.
- **Slots:** always 31. Draw nothing for dates that don’t exist.
- **Fill:** colour says which habit; strength says how much, in three levels at most.
- **States:** done, missed, rest, future and today each look different without relying on colour alone.
- **Limits:** five habit rings in month view; one habit in quarter and year.
- **Taps:** work out the day from the touch angle and the ring from its distance to the centre.
- **Accessibility:** provide the grid view, and read each segment as “12 January, Move, done”.
