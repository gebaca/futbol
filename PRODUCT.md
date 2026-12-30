# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

React + TypeScript + Vite, Tailwind CSS v4, TanStack Query and Form, Zod, Axios, Lucide icons. GSAP only for the tactical board. FastAPI backend, PostgreSQL planned. Built so far: attendance, the parent's messages and the urgent alert as a front end with mock data (`front/`), and a first player list in the API (`back/`). They are not connected. The source document marks more parts as live than exist.

## Users

- **Primary: coach on the pitch.** Standing, often in direct sunlight, phone possibly dirty, short on time. Takes attendance, plans sessions, shares exercises.
- **Buyer: academy director or manager** (50 to 500 players). Wants real-time visibility of operations.
- **Secondary: parent or legal guardian.** Wants timely information and to know who is contacting them.

## Product Purpose

One platform for football academies that connects player management, technical planning and family communication, replacing WhatsApp, Excel, PDFs and paper. It is a portfolio case study first; design decisions must still hold when it is built.

Success at 90 days: register completed in under 2 minutes per session (coach promise: 30 seconds), over 40% of exercises reused at 6 months, over 60% parent notification open rate, over 85% academy retention after the first month, zero reported privacy incidents.

## Positioning

Built for the pitch, not the office: works offline, with child privacy built into the communication flows and a structured exercise repository.

## Operating Context

- Attendance happens at the start of a session, sometimes with no connection.
- Post-session tasks happen in the changing room, on a phone, with about 5 minutes.
- Longer planning happens the evening before, at a desk.

## Capabilities and Constraints

- Attendance statuses: Not yet recorded, Present, Absent, Late, Justified absence. Late is a confirmed addition to the source document.
- Confirmed register method: tap only the players who aren't here, then one action marks everyone still unrecorded as present. This is an addition to AT-02.
- While the register is open, a tap switches a player between Absent and Not yet recorded. Tapping again always clears a mistake.
- Late is recorded only once the register is complete, with "Arrived" or by correcting the player.
- Once the register is complete, tapping a player opens a choice of Present, Late or Absent. A single tap never changes a completed record.
- No confirmation step when marking attendance. Undo is always offered and names what it will undo.
- Changes save on the phone first, then sync. The app never says a parent was told until the message has been sent; offline, it says the message is waiting for a connection.
- If a player is Absent 15 minutes after the session starts, the guardian gets one automatic message, labelled "Automated notice" and signed "Sent automatically by [academy name]".
- The parent's latest message always matches the register. If the record changes after a message went out, the parent hears again: an arrival with its time, a correction, or an absence. This replaces the fixed limit of one notification per session per player.
- Arrivals and corrections wait 30 seconds before sending, so Undo can stop a mistaken one. Exception: answers to an urgent alert are sent at once.
- These messages are never grouped with others, and a new one replaces the older one on the lock screen.
- During the parent's quiet hours, a message arrives in the app without a sound.
- Lock screen notifications show the player's first name, team and time only: no surname, photo or location. Parents can hide the name.
- From an absence message, a parent can say the child should be there. That alerts the coach and academy in the app and offers a button to call the academy.
- An urgent alert is announced, vibrates, and makes a sound where the phone allows it. It stays visible on every coach screen until answered.
- If the coach answers "Not here", the player stays at the top of the list as urgent, with a button to call the academy, until found. Both answers can be undone, which reopens the alert.
- The parent sees each step of their alert: sent, opened by the coach, and found or not found. The app says only what it knows; "opened" never means "checking".
- A parent's reason for an absence is not shown in the register list, because others may see the coach's phone. The coach sees it only after opening the player.
- When the coach marks an absence as justified, the parent sees "Accepted as justified" in the message, without a new notification.
- A parent explains an absence by tapping a reason (Ill, Family, School, Other), with an optional note and one file. This refines AT-05.
- An absence that syncs after the session has ended is still sent, and says when it was recorded, when it was sent and why it is late.
- Late counts as attended in the attendance percentage and is shown separately in the history.
- The register shows squad numbers on shirts by default and photos in the Faces view. First names are shown, with an initial or surname added when two players share one.
- Session notes are visible to staff only.
- Data about a minor is visible only to that player's guardian and academy staff.
- Exercise categories: Technique, Team play, Physical, Goalkeepers and Mindset. Tactics is merged into Team play. This replaces the six in the source document.
  - Subcategories: Technique (Control, Dribbling, Passing, Finishing); Team play (Rondos, Possession, Pressing, Transitions, Set pieces); Physical (Speed, Agility, Strength, Endurance); Goalkeepers (Shot stopping, Crosses, Footwork, Distribution); Mindset (Concentration, Decisions, Teamwork). To be checked with a real coach.
- Exercise tags describe only what other fields don't, 1 to 5 per exercise, from a fixed list: Indoors, Wet weather, Tight space; Small-sided, Game-based, Competitive, No ball; Low, Medium or High intensity; Warm-up, Cool-down, Integration. Coaches can propose new tags to the admin.
- Similar exercises are shown while the coach types a title. The duplicate check stops them only once, at publishing.
- Exercise reuse (over 40% at 6 months) is the main library measure. Linked variants are not a target.
- A session plan locks when the register is completed.
- Missing fields are marked with an icon and words, never red.
- An exercise has an age range (youngest to oldest), not one level. The youngest age decides whether the U6/U8 adaptation note is required.
- A title and category are enough to save a private draft, with an optional photo or voice note. All other required fields are needed only to publish.
- Any coach can publish to the academy library once the required fields and the duplicate check pass. Admins can edit or archive afterwards.
- Exercise drafts save automatically on the phone as the coach types, and only that coach can see them. Leaving a form never loses work. Deleting a draft can be undone.
- Photos and voice notes stay with the draft while the coach finishes it. A voice note is never published. A photo is published only if the coach chooses to.
- No two published exercises in an academy can have the same title, ignoring capitals and accents. Similar titles only prompt a question.
- A published exercise shows its author. The author and admins can edit it. Changes stay a private draft until saved, then every coach sees the new version.
- Search accepts small typos. A no-results message says only what is true and offers the filters that would help.

Undecided:

- Product name and interface language.
- When two guardians are registered: whether both get messages, and whether each sees the other's explanation.

## Evidence on Hand

Source: the product analysis document supplied by the user. There are no real players, photos, testimonials, usage data or brand assets. Do not present sample data as real.

## Product Principles

1. The pitch comes first: usable standing up, outdoors, one-handed.
2. The common case takes the fewest taps; exceptions stay easy to correct.
3. Never lose or hide a record: always show what is recorded and what is not yet synced.
4. Parents always know who is contacting them and why.
5. Child privacy is enforced by the product, not left to the coach.

## Accessibility & Inclusion

- Touch targets at least 48px high.
- Readable in direct sunlight, with a manual high-contrast Outdoor mode.
- Usable at 200% text size, by keyboard and with a screen reader.
- Status never relies on colour alone.
