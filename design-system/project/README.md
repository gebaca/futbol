The coach is standing on a pitch, phone in one hand, sun on the screen, with sixteen children waiting. Design for that moment first.

## Principles

1. **Tap the exceptions.** The usual case is one button. Only what is unusual needs a tap.
2. **Show, then say.** Every status has a shape, an icon and a word. Colour only helps.
3. **Never claim what has not happened.** Work is "saved on this phone" until it is sent. A parent is "told" only once the message has gone.
4. **Every mistake is reversible.** Undo is always there and names what it will undo.

## Writing

Use short, plain sentences in sentence case. Speak to the coach directly. No exclamation marks and no emoji.

| Write | Not |
| --- | --- |
| Tap anyone who isn't here | Select absent players |
| Mark the other 14 present | Confirm |
| Offline. Changes are saved on this phone | Error: no connection |
| Message waiting for connection | Pending |

- Put real numbers in buttons and titles.
- Say "parent" to coaches, not "legal guardian".
- Use 24-hour times: 17:45.

## Talking to parents

- Say what happened first, then what to do. If nothing is needed, say that.
- Use the child's first name, never "your child" or "the player".
- Say only what is known. "The coach has opened your alert" does not mean the coach is looking.
- Apologise plainly for our mistakes: "Dani was marked absent by mistake. We're sorry for the worry."
- Never ask for medical details.

## Forms

- Ask for as little as possible first. A title and a category are enough to save an idea.
- Save as the coach types, and say where: "Draft saved on this phone". Leaving never loses work.
- Mark what is missing with an icon and words, and list it at the top with buttons that jump there.
- Fold finished sections when a form opens again.
- Remind coaches to photograph notes or cones, not children.

## Colour

- Green is the ground. Put players on `pitch-ground`, with `pitch-ink` for text.
- White `surface` with `ink` is for the header and for corrections.
- Yellow `attention` means someone is still waiting for the coach. Do not decorate with it.
- Black `absent-fill` is only for absence. Black is also used for buttons on yellow or white, and for `urgent`.
- `urgent` is only for a child who may be missing. Never use it for a failed sync or a deadline.
- There is no red. An absent child is not an error, and neither is an empty field.
- The `drawing-` colours are only for exercise drawings, where black means defenders.
- `pitch-line` and `pitch-stripe` are decoration and must never carry meaning.

### Outdoor theme

Set `data-theme="outdoor"` on the screen. The pitch turns white with black text and thicker shirt outlines. The header, yellow panel and layout stay the same, so nothing moves. The coach turns it on, and the app remembers it.

## Type

Everything is Saira Semi Condensed, a narrow face that fits full names at large sizes. Load weights 400, 600, 700 and 800 from Google Fonts for design work. **The app must carry its own copy**, because it has to work offline.

- Use the `type-` styles. Sizes are in `rem`, so they follow the phone's text size.
- Never go below `type-note` (0.875rem).
- Use tabular numbers for counts and times.

## Layout and shape

- Text starts 20px from the left (`space-20`). The main action sits at the bottom, in thumb reach.
- Anything tappable is at least `target-min` (48px) high. Main actions are `target-action` (60px).
- Heights are minimums. Rows and buttons grow with their text, and nothing is cut off.
- Buttons use `radius-control`. Panels and bars are square and run edge to edge.
- No shadows and no gradients. Borders and solid colour separate things in sunlight.

## Icons

Simple outlines with round ends. In code, use the Lucide equivalents: `Check`, `X`, `Clock`, `Undo2`, `ChevronLeft`, `Sun`, `MessageSquare`, `Bell`, `Phone`, `Plus`, `Minus`, `Search`, `Camera`, `Mic`, `CloudOff`, `RefreshCw` and `TriangleAlert`. The shirt and the exercise drawings are the only custom ones.

## Motion

Motion does two jobs: it confirms a tap, and it shows what changed. It stays inside the phone screens, and uses the four `motion-` values in `front/src/styles/tokens.css`. The case study page has a copy of them.

- **A tap** shrinks the control at once, then eases back in `motion-change` (240ms).
- **Changed text** fades in over `motion-change`. It is readable at once and never waits for another animation.
- **Panels and alerts** are revealed from the bottom in `motion-enter` (320ms). A parent's notification drops in from the top.
- **Shirts** change colour. "Mark the other 14 present" crosses the pitch as one short wave.
- **Toasts** drop in at the top of the phone for four seconds. They repeat what the screen already says, never take a tap, and are hidden from screen readers, which get the same words from the status region.
- An urgent alert stays in view until it is answered. A toast never replaces it.
- With reduced motion on, things fade and nothing moves.

CSS is enough for all of this. GSAP is kept for the tactical board.

## Access

- Focus is a `focus` ring with a white ring inside it.
- When a pressed button disappears, move focus to the new title. Announce each change once.
- Check every screen at 200% text and at 320px wide.

## Children's privacy

- Show photos to staff only. Use initials when there is no photo.
- Never use real children in designs, tests or examples.
- Never put a child's name or details in a link.

## Not decided yet

There is no product name or logo, so set the name in plain type. There is no Outdoor version of the exercise library yet. It is not decided whether two guardians both get messages. The interface language is not chosen; allow longer words than English.
