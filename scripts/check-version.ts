// Blocks any publish that isn't a plain 0.x.y version. The set stays on 0.x for good: a breaking change (renamed or
// removed icon) bumps the minor, everything else the patch. Runs as prepublishOnly and in the publish workflow.
//   node scripts/check-version.ts            checks package.json
//   node scripts/check-version.ts v0.3.2     also checks that the tag matches package.json
import { readFileSync } from "node:fs"

const { version } = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8")) as { version: string }
const tag = process.argv[2]

if (!/^0\.\d+\.\d+$/.test(version)) {
  console.error(`package.json version ${version} is not 0.x.y. Dokedu Icons never publishes 1.0 or above.`)
  process.exit(1)
}
if (tag !== undefined && tag !== `v${version}`) {
  console.error(`Tag ${tag} doesn't match package.json version ${version}.`)
  process.exit(1)
}
console.log(`Version ${version} OK`)
