A player tile is one player on the pitch: a shirt with their number, or their photo, plus their status.

| Status | Shirt | Mark |
| --- | --- | --- |
| Not recorded | Dashed outline, no fill | None |
| Present | White, or pale green outdoors | Tick |
| Absent | Black with a white outline | Cross |
| Late | Yellow | Clock |
| Justified | Grey with striped shoulders | Speech bubble |

- Lay tiles in a grid that fits as many 4.6rem columns as it can, so large text gets fewer columns. The grid scrolls, never the header or panel.
- `compact` is for an open panel or a squad over 16.
- Two players with the same first name: pass `label` as "Emma F.", then the full name if the initials match too.
- While the register is open, a tap switches Absent and Not recorded. Once complete, a tap opens a Panel of Choices.
- Pass `hint` with what a tap does, such as "Tap to mark absent".
- Shirts are the default. Photos are for coaches who don't know the squad yet, and are shown to staff only.
