// A group's anchor and data/svg/ module name: "Arrows & Navigation" → "arrows-navigation"
export function sectionAnchor(title: string) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
}
