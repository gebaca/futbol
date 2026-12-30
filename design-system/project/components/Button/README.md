Buttons start an action, and each ground has its own variant.

| Variant | Use on | For |
| --- | --- | --- |
| `primary` | `bar` | The main action, once the coach has done something |
| `quiet` | `bar` | The same action before anything is marked, so it is not pressed by accident |
| `outline` | `surface` | Header controls and Cancel |
| `strong` | `attention`, `surface` | The action on a waiting player; the main action for parents |
| `urgent` | `urgent` | The main answer to an urgent alert |
| `plain` | `bar`, `attention`, `urgent` | Undo; the second answer to an alert |

- Use `size="action"` (60px) for the main action and Undo. Everything else is 48px. Never go smaller.
- Say what will happen, with the real number: "Mark the other 14 present", not "Confirm".
- Undo always passes `detail` with what it will undo.
- If you set `label`, it must contain the visible words.
- When a press makes the button disappear, move focus to the panel title.
