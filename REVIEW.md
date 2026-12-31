# Review and handoff, 31 December 2026

Read `PRODUCT.md` first for the product rules. This file holds Gerard's review findings and what happens next.

## Where things are

- Branch `feat/attendance-demo`. The first version is committed and pushed (06c90ae). The GitHub repo is public.
- This file stays out of git on purpose: it holds private working notes, and the repo is public.
- Run it with `npm --prefix front run dev`, then open http://localhost:5173.
- Pages: `/demo` (React), `/design-system` (React), `/case-study/` (a separate HTML page with its own CSS and script).
- Styles: `front/src/styles/tokens.css` and `components.css`. Mock data: `front/src/api/mock/data.ts`.

## Gerard's findings

Gerard did not give priorities.

### Demo
1. Components have no animation when they appear or change state. Keep the animation inside the phone screens.
2. Every click needs a small, very simple animation that confirms it.
3. The message at the top of the phone is too easy to miss. Make it an animated toast that is noticed at once.
4. Text changes too suddenly. Fade it.

### Design system
5. A quick, simple fade when the page renders.
6. Sections (tokens and components) can be collapsed. All are open when the page loads.

### Case study
7. Sections animate the first time they appear.
8. Buttons have a hover animation and a click animation.
9. Accent boxes, such as "In banking" under "Then protect it", use a subtle but noticeable border instead of a white square.
10. The footer has a small animation when you reach it.
11. The "Try the alert" demo uses the same animations as `/demo`.

## Things to settle while building (Claude's notes, not Gerard's findings)

- The motion rules are now in `design-system/project/README.md`, "Motion", and in `design-system/build.mjs`, which writes that file.
- GSAP is reserved for the tactical board (`PRODUCT.md`). CSS should be enough here.
- Respect `prefers-reduced-motion`.
- Fades must not delay urgent information, block a second tap, or interrupt screen reader announcements and focus.
- Case study content must stay visible if its script fails.
- Put motion durations and easing in `tokens.css`. The case study does not load that file, so match the values there.

## Next steps

Steps 1 to 3 (run Impeccable, compare, fix) are done and committed to `main`. The case study is also in Spanish at `/case-study/es/`; both languages share `style.css` and `demo.js`, so change the text in both HTML files. The demo and design system are in Spanish at `/demo/es` and `/design-system/es`; each English sentence sits beside its Spanish one in the code, as `tr(English, Spanish)`. All 11 findings above are built. Also fixed, from Impeccable: the alert and next step stay in view, a parent's note is kept, failed sending shows an error, shared links have a preview image, the hero lines and section dividers, page titles, a page for wrong addresses, and token values on the design system page.

4. Include the fonts in the app instead of loading them from Google, and write the README.
5. Put it online on Vercel with `front` as the root directory. Test direct links to all three pages, and the link preview (its address comes from Vercel's `VERCEL_PROJECT_PRODUCTION_URL` during the build).
6. Add the project to Gerard's portfolio website. Claude has not seen its code and needs the folder path.
7. Finish one LinkedIn post: the story, a short demo video and the live link. Suggested date: 7 January 2027.

Agustin agreed to sharing the project and to being credited by full name (confirmed by Gerard on 2026-12-31).

## Already decided

- The email stays in the case study footer.
- The exercise library is not part of this round.
- Update the app's case study, not the private claude.ai copy, which still has an older Status line.
