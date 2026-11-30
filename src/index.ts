// The whole set: the core icons first, then one file per topic, each tagged with its source file and its group on the
// kitchen's icons page (categories.ts)
import { arrowsIcons } from "./arrows.ts"
import { iconCategory } from "./categories.ts"
import { commerceIcons } from "./commerce.ts"
import { coreExtraIcons } from "./core-extra.ts"
import { copyDashed, coreIcons } from "./core.ts"
import { designIcons } from "./design.ts"
import { developmentIcons } from "./development.ts"
import { devicesIcons } from "./devices.ts"
import type { IconDraft } from "./engine.ts"
import { filesIcons } from "./files.ts"
import { layoutIcons } from "./layout.ts"
import { lifeIcons } from "./life.ts"
import { mediaIcons } from "./media.ts"
import { natureIcons } from "./nature.ts"
import { peopleIcons } from "./people.ts"
import { placesIcons } from "./places.ts"
import { textIcons } from "./text.ts"
import { timeIcons } from "./time.ts"

const group = (file: string, icons: IconDraft[]) =>
  icons.map((icon) => ({ ...icon, file, category: iconCategory(icon.name, file) }))

const drafts: IconDraft[] = [
  ...group("core", coreIcons),
  ...group("core-extra", coreExtraIcons),
  ...group("arrows", arrowsIcons),
  ...group("text", textIcons),
  ...group("files", filesIcons),
  ...group("devices", devicesIcons),
  ...group("layout", layoutIcons),
  ...group("people", peopleIcons),
  ...group("development", developmentIcons),
  ...group("design", designIcons),
  ...group("media", mediaIcons),
  ...group("time", timeIcons),
  ...group("nature", natureIcons),
  ...group("commerce", commerceIcons),
  ...group("places", placesIcons),
  ...group("life", lifeIcons),
]

// Every copy icon also comes dashed: the same front sheet and mark, with copy-dashed's back sheet in three pieces.
// Built here, once all files are in, so a new copy-* icon gets its dashed twin without a second definition.
const copyBack = JSON.stringify(drafts.find((icon) => icon.name === "copy")!.shapes[1])
const dashedCopies = drafts
  .filter((icon) => /^copy(-|$)/.test(icon.name) && !icon.name.endsWith("-dashed"))
  .filter((icon) => JSON.stringify(icon.shapes[1]) === copyBack)
  .filter((icon) => icon.name !== "copy")
  .map((icon) => ({
    ...icon,
    name: `${icon.name}-dashed`,
    aliases: undefined,
    note: undefined,
    shapes: [icon.shapes[0]!, ...copyDashed, ...icon.shapes.slice(2)],
  }))

export const iconSet: IconDraft[] = [...drafts, ...dashedCopies]
