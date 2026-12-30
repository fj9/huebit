# Huebit: product brief

> **Status:** Draft, awaiting human review. Merging the PR that adds this file approves it.
> **Source:** issue #1 and the owner's answers during drafting · **Drafted:** 2026-12-30 by the spec agent

Evidence tags used throughout:
**[Stated]** came from the issue or the owner's comments ·
**[Assumption]** inferred by the agent, not verified ·
**[Question]** needs the owner's answer.

## 1. Summary

Huebit is a mobile habit-tracking app inspired by printed "Year in Pixels" journal templates. It brings the visual satisfaction of colouring in pixels to the phone, with flexible views and customisable aesthetics. [Stated]

The issue calls it "Pixel"; the owner has renamed it Huebit, as Pixel is a phone brand. [Stated]

## 2. Audience

- **Who:** users who want to build better habits by making tracking accessible on their phone, aesthetic and visible. The owner is the first user, and others are welcome. [Stated]
- **What we do not know about them:** anything more specific about the other users.

## 3. Problem

Colouring in pixels is "a great, aesthetic way to make habits stick", similar to filling in templates on printed pages, but paper trackers are not always accessible on the go. Users need a mobile app that brings that tactile, visual satisfaction to their phone, with flexible views and customisable aesthetics. [Stated]

## 4. Idea

All [Stated].

- **Views:** Year in Pixels, Quarter, Month and Week. Month and Year each also have a circular layout.
- **Tracking modes:** a single habit in depth, or multiple habits together. "Together" means separate grids on one screen. A pixel shows one habit, so there is no shared grid (owner's change after first approval).
- **Data types:** binary completion, or graded values on a colour scale (for example mood or minutes of exercise), using mapped colours. Graded habits start with default levels that can be edited per habit.
- **Past days:** any past day can be filled in or corrected.
- **Managing habits:** habits can be renamed and deleted.
- **Visual customisation:** curated, pre-made themes, plus a colour picker for custom palettes.
- **Data:** CSV export for use in tools such as Google Sheets, plus a JSON backup that can be restored.

### Directions worth exploring

None beyond the above.

## 5. What success looks like

The owner will judge success on the features in the issue's "Done means" list, with no separate usage measure. [Stated] The checks are proposals.

| Success criterion | Source | How it could be checked |
|---|---|---|
| Users can create and track both single-habit and multi-habit pixel trackers on their phone. | Stated | Proposed [Assumption]: on an iPhone, create one of each, log a day, reload and confirm it is still there. |
| Users can switch between Year, Quarter, Month (including a circular layout) and Week views. | Stated | Proposed [Assumption]: the same logged days show correctly in every view, including circular Month and Year. |
| Users can log binary completion or graded/scale values using mapped colours. | Stated | Proposed [Assumption]: log each type and confirm the colour matches the mapping. |
| Users can choose curated themes or define a custom palette with a colour picker. | Stated | Proposed [Assumption]: apply a theme, then a custom palette, and confirm both persist after a reload. |

## 6. Scope

All [Stated].

- **In scope:** everything in section 4, all in the first release.
- **Platform:** a web app on GitHub Pages, added to the home screen, iPhone first. Android is checked but does not block release.
- **Out of scope:** reminders, sync between devices, accounts and sharing.

## 7. Constraints and dependencies

From the issue [Stated]:

- Must work on iPhone, using GitHub Pages.
- Must store all data locally.
- Must give the user the option to export their data.

From `docs/app-spec.md`, which the owner confirms applies in full [Stated], except that Android does not block release:

- A free, static web app that installs on a phone and works offline, with no server, accounts or tracking.
- Data is kept in `localStorage`, with versioned records and an app-specific key prefix.
- **Save a copy** (JSON download) and a way to restore it.
- Phone-first layout, touch targets of 44px or more, and light, dark and text-size settings.
- A set page layout, footer (including a Ko-fi tip link) and About page.
- Its "Done when" list.

From `README.md`: work runs through the factory's issue process, with stories created from this brief once it is merged.

The repo has no `CLAUDE.md`.

## 8. Assumptions

| # | Assumption | Why it matters | How to validate |
|---|---|---|---|
| A1 | This repo can publish to GitHub Pages with its current visibility and account plan. [Assumption] | Hosting is a stated constraint. | Check Settings → Pages before building. |

## 9. Open questions for the owner

None outstanding.

## 10. Risks

- Everything is in the first release, including two tracking modes, two data types, circular Month and Year views and two kinds of theming, so it could be slow to arrive. [Assumption]
- With data held only on the device, clearing browser data or losing the phone could lose history recorded since the last backup. [Assumption]
- Year view puts many days on a phone screen, which may make pixels hard to tap at the template's 44px minimum. [Assumption]
- Custom palettes could produce colours that are hard to tell apart, weakening the at-a-glance view. [Assumption]

## 11. Evidence and gaps

- **Facts supplied by the owner:** the app is inspired by printed "Year in Pixels" journal templates; the owner's view is that colouring in pixels helps habits stick, and that paper trackers are not always accessible on the go. No sources or user research were supplied.
- **Not evidenced:** market size, competitors, audience demographics, willingness to pay. Research is a separate step and has not been done.

## 12. Next step

On merge, the idea moves from Spec to Plan (ADR-0003).
