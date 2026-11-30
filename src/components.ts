// Which kit component each icon becomes: chevrons are d-chevron-*, the filled carets d-caret-*, everything else
// d-icon-*, as a path like the layer's component folders (d-chevron/down). Plain Vue names every icon Icon<Name>.

export function iconComponent(name: string): string {
  if (name.startsWith("chevron-")) return `d-chevron/${name.slice("chevron-".length)}`
  const caret = name.match(/^caret-(up|down|left|right)-filled$/)
  if (caret) return `d-caret/${caret[1]}`
  return `d-icon/${name}`
}

/** The plain Vue export name: arrow-up-right is IconArrowUpRight */
export function vueName(name: string): string {
  return `Icon${name.replace(/(^|-)([a-z0-9])/g, (_, __, char: string) => char.toUpperCase())}`
}
