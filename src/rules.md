# Drawing icons

Line icons on a 16 × 16 grid, drawn as data in TypeScript. `core.ts` holds the first 237. Read 20 of them before you
draw. Copy their style, not their coordinates.

## Grid

- 16 × 16 units. One unit is 1px at 16px.
- The live area is 1 to 15. Every stroke edge stays inside it, so centerlines stay inside 1.75 to 14.25. Only corner
  badges may run into the padding, up to the canvas edge (see Badges).
- Snap points to quarter units. Put straight lines on .25 or .75.
- Keylines, measured at the outer edge: circle Ø14 (ring r 6.25 at 8,8), square 13, landscape 14 × 12, portrait 12 × 14.
- Center what's drawn, rounded corners included. `scripts/icon-check.ts` measures it. Fix off-center icons with
  `nudge(shapes, dx, dy)`.

## Stroke and shape

- One weight: 1.25, round caps and joins (iconGrid.stroke). No hairlines and no bold strokes.
- Corner radius 2.5 for containers 10 units and up, 1.5 for shapes 6 to 10, 1 for details. Tight corners (a file's fold,
  a chat bubble's tail) use `radii` per point, 0.5 to 0.75.
- Radius scales with the shape's size: a small shape gets a proportionally smaller radius, so it doesn't turn into a
  blob. The round join adds half the stroke to every corner, so `radiusFor(size, ratio)` in kit.ts keeps radius plus
  0.625 at `ratio` of the size: 0.25 for boxes (2.5 at 12.5), 0.2 for triangles (carets, play marks: 0.5 at 5.5, 0 under
  about 3.5). `scaled()` shrinks radii the same way (`radiusScaled`). Use it for small marks and badges: play marks,
  carets, the big arrows' stem, send-fast's small plane.
- At most 3 or 4 elements per icon. Keep it simple and readable at 16px.
- Tips are always sharp: anything meant as a point (arrow and triangle heads, the big arrows' tip and both ends of their
  head, star points, bookmark and flag points, pen and pencil nibs, sparkle points, a letter A's apex) gets no
  corner radius, the round join is enough. Set it per point with
  `radii` (`starTips(spikes, inner)` for stars). Small tips must be sharp to read at 16px. A sharp tip reaches further
  than a rounded one, so check it still keeps to the live area.
- Exception, the designer's pick: carets and tags round their tip like their other corners, one radius on every corner.
  - Carets (arrows.ts, every caret-* and carets-* icon, lines and filled): 0.75 on the big caret (caret-up and its
    to-line and from-line versions), 0.25 on the small ones (caret-expand, the axis carets, the filled carets), 0 on the four-way carets, too small to round.
  - Tags (core's tag and every tag-* variant, tags): 1.5 on every corner, the point too.

## Spacing

- Separate strokes keep 3 units between centerlines (1.75 clear at the 1.25 stroke). That covers parallel lines and
  ends that face each other across a gap.
- Small details (dots, rays, a question mark's dot) may keep 0.75 clear.
- A line that ends on another shape's corner point connects to it automatically. End lines exactly on corner points
  when they should join.

## Fill

- Fill only shows state inside an outline (a sidebar panel, a toggle knob), kept 1.5 clear of it.
- Dots that sit with lines are as thick as the stroke, Ø1.25: `markDot(cx, cy)`. That covers a ! or ? or i, signal and
  wifi bases, dotted arcs and trails (arrow-dotted-*, arrow-up-down-trail), a dial's ticks, eyes, keys, windows, bullets.
  A Ø2 `dot(cx, cy)` only where the dots are the mark itself: icons made of dots alone (more-horizontal, grip), an
  ellipsis (message-square-more, circle-ellipsis, the dots badge), the named dot of a *-dot icon (circle-dot, arrow-up-from-dot,
  undo-dot, mail-dot), a die's pips, a target's center, cart wheels, scatter points.
- Never draw a filled version of a whole icon. The base object always stays a line.
- Play and stop marks inside another icon are always solid (circle-play, monitor-stop, circle-half-dashed-stop); so are
  sparkle marks (text-a-sparkle, square-dashed-sparkle). The plain play, stop and sparkles icons stay lines.
- A solid mark can keep a round hole: `knockout(outline, { cx, cy, r })` (views' eye and pupil, camera-frame's camera and
  lens). Other solid accents the designer asked for: contrast's lit half, image-scale and image-upscale's hill.
- Silhouette test for small marks (a corner badge, or a mark inside of about 5 units or less, like the play in
  cloud-play or the sparkle in eye-sparkle): a mark that still reads as a filled black shape with no inner lines is
  solid (`solid: true`, or `solid(shape)` from kit.ts): star, phone (its pads), bolt (two solid wedges whose outer edges just meet at the middle, the designer's drawing), sparkle,
  play, flag (its pole stays a line), user (head and closed shoulders), shield, leaf, pointer, message. A mark built
  from strokes or that needs inner detail stays a line: plus, minus, x, check, arrows, pen, search, clock, gear, globe,
  link, key, code, sync, music, users (the half figure behind can't close), pin (it needs its dot), bookmark (too big to
  read as a silhouette), cloud, document. Heart, padlock and fire stay lines too: filled they read as
  blobs (and fire as a drop). No filled crown on a person (user-crown is gone).
- Sparkle rule (the designer's): every icon with sparkles uses kit.ts's `sparkles`, the same shapes everywhere: a bare
  `fill: true` sparkle with sharp points (`sparkleFill`). The heavy one is never at the top, it reads heavy there: it
  sits at the bottom, where it cuts a notch out of its object (give the object `underSparkle(...)` so the notch keeps a
  detail's 0.75 gap); a medium one goes in one top corner and a dot (`sparkles.dot`) in the other. The cut it makes
  must leave the object readable (a bitten arm, a shortened leg); where it would cut a long gap or two notches (a 45°
  edge, pen-sparkle), the heavy sparkle stays just clear.
- Badge specifics: the clock badge is solid with its hands knocked out; the shield badge is an outline with its right
  half filled (a 3D hint); lock, heart and fire badges are lines.
- Faces (smile, worried) sit inside a folder, not in the corner.
- star-off: the slash cuts below itself and removes the star's lower-left arm instead of leaving a sliver.
- The tag family takes its badges top right (the tag's point owns the bottom right).
- Solid badges are 0.85 of a line badge's size, scaled around the same far corner (kit.ts's `solidBadge`): a filled
  shape looks bigger than a line one.
- `solid` fills inside the stroke, so the outer edge and the cut stay as they are. Only closed shapes can be solid:
  close an open one first (a user's shoulders).
- A filled part that meets a centre line or a point (a pie slice, a shield's lit half, contrast's half) is a bare
  `fill: true` path, no stroke: its edges end exactly on the centre and its inner corner is sharp. `solid` there
  would spill half a stroke past the centre and round the corner.
- Knocked-out lines in a solid mark (a clock badge's hands) are a full stroke wide (1.25), never thinner.
- A knocked-out hole (views' pupil, camera-frame's lens) is given by the radius that shows: `knockout` cuts it half a
  stroke wider, since the solid mark's stroke rings it.

## Layers and cuts

- A shape with `cut: "around"` cuts 1.5 out of every shape drawn before it. Use it for badges and stacked marks.
- Slashes ("off" icons) run bottom left to top right (⟋): kit.ts's `slash`, `line([2.75, 13.25], [13.25,
  2.75])` with `cut: "left"`, which cuts above the slash. Move it parallel with `slashAt(from, to)` if it would cross a
  dot, run along a detail or leave a mess (bell-off, star-off, server-off, bookmark-off, video-off).
- Only an object that itself lies along ⟋ takes the other direction, `slashAcross` (⟍), so the slash crosses it instead
  of running along it: pen-off, pencil-off, pin-off (the tilted pushpin), play-off (the triangle's lower edge).
- A slash runs fully through the object: both ends stick out past the outline. Where the standard one stops inside a
  rounded corner (camera-off, clipboard-off, bot-off, grid-3x3-off), lengthen it or shift it parallel. The side cut moves
  the drawn line 0.75 down right, so check the sheet. A dot or small detail it would graze goes under it (bot-off's left
  eye, server-off's lower light, image-off's sun).
- Inside or in the corner:
  - Objects (calendar, folder, file, user, mail, chat bubble, cloud, monitor, bell…) take every mark as a corner badge,
    state and content alike: `calendar-check`, `folder-music`, `user-heart`, `message-circle-plus`.
  - Frames (circle, square, shield, clipboard, badge, octagon, diamond, their dashed versions) exist to hold a mark: it
    goes inside (`circle-check`, `square-plus`, `shield-user`). A mark too detailed for the frame goes in the corner
    instead: a padlock, a gear, a key, a globe, a clock (shield-lock, shield-settings, shield-key, shield-globe).
  - Complex marks on objects are corner badges too, never squeezed inside: folder-play, folder-more, monitor-video.
  - One variant per concept: never the same mark both inside and in the corner. The one exception the designer asked
    for: a chat bubble's ! and i also come inside, named `<name>-inside` (message-circle-info-inside,
    message-circle-exclamation-point-inside).
- Cuts trim along the centerline and drop slivers on their own. Still, check the sheet. If a cut wrecks the base icon,
  move the slash, or open the base where the badge cuts it (arrows.ts's `mapOpen`, `globeOpen`).

## Badges

- `badges` in `kit.ts` is the only source for corner badges: plus, minus, x, check, alert, question, info, lock, clock,
  search, pen, settings, sparkle, heart, star, user, users, music, key, bookmark, link, cloud, sync, history, share,
  reply, ban, shield, code, up, down, left, right, switch, pointer, smile, play, flag, globe, pin, message, dots,
  bolt, clip, phone, paintbrush, document, fire, gavel, leaf, video, snooze. Spread one after the base:
  `[...folder, ...badges.plus]`. Never copy or redraw one in an icon file. A missing kind goes into the kit.
- The users badge is core's users at 0.6 (`usersOutline`), bigger than most badges: the figure behind keeps its head
  and shoulder, and two figures any smaller close up at 16px.
- Placement: bottom right is the default. Direction marks go where the motion is, with `badgeAt(badges.x, anchor)` (same
  shape and size, its place mirrored or moved):
  - `"top-center"`: an arrow into or out of a tray or container goes through its top edge (inbox-arrow-down,
    inbox-arrow-up).
  - `"top-right"`: "top" variants (rows-plus-top), and a detailed badge where bottom right would cut a part that names
    the base (monitor-video keeps the monitor's stand).
- Badges sit bottom right and run into the padding up to the canvas edge: the far centerline is on 15.25,
  so the stroke's edge touches 16 (15.875). Plus: `line([12.75, 10.25], [12.75, 15.25])`, `line([10.25, 12.75],
  [15.25, 12.75])`. Most fit the box 10.25 to 15.25; round and tall marks (clock, ban, globe, sparkle) reach
  further up and left. `scripts/icon-check.ts` allows badge shapes (`part: "badge"` or `cut: "around"`) up to the
  canvas edge; the base keeps to 1 to 15.
- Every badge of a kind is identical in size and place across the set. The settings gear has eight spokes, so it reads
  as a gear at 16px.
- Narrow marks (!, ?, i) sit toward the corner, x 13.5 to 13.75, so they don't float in the middle of the badge box.
- Round arrows (sync) end in a short straight run into the head, like core's refresh, so both arms of the head read.
- A snooze Z is a corner badge like any other (bell-snooze, clock-snooze), never a mark inside.
- Badge icons stay off center on purpose, so ignore that warning for them.
- Exceptions: marks inside a frame (`circle-check`, `square-plus`, `shield-user`) and marks inside a map pin aren't
  corner badges and keep their own drawing. Where the kit badge would cover a base detail that isn't cut (wifi's dot),
  scale it down around its far corner with `scaled(badges.sync, 0.8, [9.45, 9.45])` instead of moving it (bot-plus
  keeps clear of the eye, columns-plus of the column line, filter-plus at 0.75 of the short third line).
- A frame that a mark passes through (clipboard-copy's arrow) opens around it with plain line ends, like `mapOpen`,
  instead of a cut that leaves a corner stub.

## Families

- A variant keeps its base drawing exactly where the base icon has it (bell-dot, mic-off, timer-off, droplet-off).
  Never nudge a variant to center it: the badge or slash may sit off center, the base never moves.
- Variants reuse their base's shapes, never a copy of its coordinates: `base("bell")` in core.ts, kit.ts's
  `shapesOf(coreIcons, "bell")` in other files, or the base's own constant when base and variant sit in the same list.
  A derived version (smaller, opened for a mark, without a detail) is defined once next to the base, with a comment
  why (`clockOpen`, `archiveBox`, `cloudRaised`). `scripts/icon-check.ts` warns "doesn't reuse base" when a variant
  lacks any of its base's shapes; families that only share a name, and deliberate exceptions, are listed there.
- Shared parts come from one constant per family: digits, letters (A, N, T), the receipt edge, wheels, the file and
  folder outlines, kit.ts's badges. Fix the constant, not a copy.
- Clouds: every cloud comes from kit.ts's `cloudOutline`, its big lobe on the right where badges sit. `cloudRaised`
  (lifted 1.5, for an arrow or badge below: cloud-download, cloud-backup) and `cloudSmall` (0.8, high, for rain, snow
  or fog below) are derived from it, and so is the cloud badge. Never write cloud path data in an icon file.
- Lines that meet a shape join it cleanly: end exactly on its corner or edge, never overlapping it or stopping short
  by accident. A gap is a decision (0.75 for details), not a leftover.
- users: heads are smaller than user's (r 1.75), so two figures don't crowd. kit.ts's `usersOutline` is the drawing,
  for users, its variants and the users badge.
- Carets come as lines (caret-up) and filled (caret-up-filled: a small solid triangle like the kit's d-caret, for menus
  and toggles). Both round every corner alike, the tip included (see Stroke and shape).

## Data

```ts
import type { IconDraft } from "./engine.ts"
import { badges, dot, fileFold, fileOutline, gearPoints, line, nudge, ring, starPoints } from "./kit.ts"

export const arrowsIcons: IconDraft[] = [
  {
    name: "arrow-left",
    shapes: [line([13.25, 8], [2.75, 8]), { ...line([7, 3.75], [2.75, 8], [7, 12.25]), part: "head" }],
  },
]
```

- Shapes:
  - `{ type: "line", points, closed?, radius?, radii? }` is a polyline, with rounded corners when a radius is set
  - `{ type: "rect", x, y, w, h, r, fill? }`
  - `{ type: "circle", cx, cy, r, fill? }`
  - `{ type: "path", d }` is absolute SVG commands only: M L H V C A Z
- Helpers: `line(...points)` for an open line, `dot(cx, cy)`, `markDot(cx, cy)`, `ring` (the full circle),
  `fileOutline`, `fileFold`, `folderOutline`, `cloudOutline`, `cloudRaised`, `cloudSmall`, `octagonOutline`, `squareOutline`,
  `rectangleHorizontal`, `refreshArrow`, `usersOutline`, `shapesOf()`, `ellipse()`, `polygon()`, `gearPoints()`,
  `starPoints()`, `starTips()`, `sparkle()`, `solid()`, `knockout()`, `scaled()`, `nudge()`, `radiusFor()`,
  `radiusScaled()`, `slash`, `slashAt()`, `slashAcross`, `badges`, `badgeAt()`, and `badge()` to make other shapes cut
  like a badge (an arrow through a cloud).
- Any shape takes `solid: true`: filled inside its stroke, same outer edge (see Fill).
- Variants: `badges.plus` (and every other kit badge) goes after the base shapes, and `slash` goes last.
  `mirrorX`, `mirrorY` and `turn` reuse a drawing in other directions; arcs flip correctly.
- A cut trims only shapes drawn before it, so draw a badge's own details (a clock's hands) after it. Only pieces a cut
  creates are dropped as slivers.
- `part: "lid"` names a piece for animation (head, lid, slash, badge, hands, wave). Name the piece that would move.
- Names are lowercase words with hyphens and unique across the whole set. Name icons like Lucide where Lucide
  has the concept. If the concept already
  exists under another name (`close` for x, `settings` for cog, `sidebar` for panel-left, `success` for circle-check),
  skip it.
- Name what's drawn, not what the source called it: an arrow and an arc is arrow-up-from-arc, not tab-open; a loop is
  line-loop, not doodle; an alternate trash is trash-lines. A corner mark is named like the others (star-arrow-up, like
  database-arrow-up).
- Axis icons are named by the axis, like Lucide: a vertical line with marks left and right is `-vertical`
  (chevrons-from-axis-vertical, carets-to-axis-vertical).
- Every icon gets a group on the kitchen's icons page from `categories.ts` (a prefix rule, or an override by name);
  icon-check errors on one without.
- Object first, then modifiers: `file-plus`, `arrow-up-right`, `square-pen`, `user-settings`. `aliases` only lists
  other real Lucide names for the same drawing.

## Checking

- `node scripts/icon-check.ts --file <file>` must report 0 errors. Fix every off-center warning except badges.
- `mise run icon` writes the d-icon-* components; the kitchen's icons page shows every one. Look at every icon you
  touched. Redraw anything that's lopsided, cramped, unreadable at 16px, or that doesn't look like the
  others. Quality beats count. Leave out an icon you can't make good.
