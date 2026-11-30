import { coreIcons } from "./core.ts"
// Finance and shopping
import type { IconDraft, IconShape, Point } from "./engine.ts"
import { badges, markDot, line, nudge, ring, shapesOf } from "./kit.ts"
import { seal } from "./people.ts"
import { glyphN } from "./text.ts"

// Core's banknote exactly, so every banknote-* variant keeps the base where core has it; badges cut on top
const banknote: IconShape[] = shapesOf(coreIcons, "banknote")
// The torn edge, shared by every receipt-* icon: the same as core receipt's, two wide teeth 1.5 deep, so the tear
// reads at 16px
const receiptEdge: Point[] = [
  [12.5, 14.25],
  [10.25, 12.75],
  [8, 14.25],
  [5.75, 12.75],
  [3.5, 14.25],
]
const receipt: IconShape = {
  type: "line",
  points: [[3.5, 1.75], [12.5, 1.75], ...receiptEdge],
  closed: true,
  radius: 0.5,
  radii: [2, 2],
}

// Currency marks at full height, centered on 8, 8
const big = {
  dollar: [
    {
      type: "path",
      d: "M11 4.5 C10.4 3.55 9.3 3 8 3 C6.2 3 4.75 4 4.75 5.5 C4.75 7 6.2 8 8 8 C9.8 8 11.25 9 11.25 10.5 C11.25 12 9.8 13 8 13 C6.7 13 5.6 12.45 5 11.5",
    },
    line([8, 1.75], [8, 3]),
    line([8, 13], [8, 14.25]),
  ],
  euro: [
    { type: "path", d: "M12.5 3.75 A5.25 5.25 0 1 0 12.5 12.25" },
    line([2.75, 6.5], [9, 6.5]),
    line([2.75, 9.5], [9, 9.5]),
  ],
  pound: [
    { type: "path", d: "M10.75 4 A2.75 2.75 0 0 0 5.75 5.5 V10.5 C5.75 12 5.25 13 4.25 13.75 H11.75" },
    line([4.25, 8.75], [9, 8.75]),
  ],
  yen: [
    { ...line([4.25, 1.75], [8, 7.25], [11.75, 1.75]), radius: 0.5 },
    line([8, 7.25], [8, 14.25]),
    line([4.75, 8.75], [11.25, 8.75]),
    line([4.75, 11.75], [11.25, 11.75]),
  ],
  rupee: [
    line([4.25, 2.25], [11.75, 2.25]),
    line([4.25, 5.5], [11.75, 5.5]),
    { type: "path", d: "M4.25 8.75 H6.75 A3.25 3.25 0 0 0 6.75 2.25" },
    line([4.25, 8.75], [10.5, 14.25]),
  ],
  ruble: [
    { type: "path", d: "M5.25 14.25 V2.25 H8.75 A3.25 3.25 0 0 1 8.75 8.75 H3.25" },
    line([3.25, 11.5], [9.5, 11.5]),
  ],
  franc: [
    { type: "path", d: "M6.25 14.25 V2.25 H11.75" },
    line([6.25, 7.5], [11, 7.5]),
    line([3.75, 11.25], [9, 11.25]),
  ],
  lira: [
    { type: "path", d: "M6.75 1.75 V14.25 A6 6 0 0 0 12.75 8.25" },
    line([4, 7], [10.25, 4]),
    line([4, 10], [10.25, 7]),
  ],
  cent: [{ type: "path", d: "M11 5.25 A3.75 3.75 0 1 0 11 10.75" }, line([8.5, 2.25], [8.5, 13.75])],
} satisfies Record<string, IconShape[]>

// The same marks at about half height, to sit inside a ring, a seal or a receipt
const small = {
  dollar: [
    {
      type: "path",
      d: "M10 6.25 C9.75 5.5 9 5 8 5 C6.9 5 6 5.6 6 6.5 C6 7.4 6.9 8 8 8 C9.1 8 10 8.6 10 9.5 C10 10.4 9.1 11 8 11 C7 11 6.25 10.5 6 9.75",
    },
    line([8, 3.75], [8, 5]),
    line([8, 11], [8, 12.25]),
  ],
  // A rounder C, its bars 2.5 apart: close enough to read as one euro sign, still apart at 16px
  euro: [
    { type: "path", d: "M11.22 5.53 A3.5 3.5 0 1 0 11.22 10.47" },
    line([4.5, 6.75], [8.5, 6.75]),
    line([4.5, 9.25], [8.5, 9.25]),
  ],
  pound: [
    { type: "path", d: "M10 5.75 A1.75 1.75 0 0 0 6.75 6.5 V9.5 C6.75 10.25 6.25 10.75 5.5 11.25 H10.5" },
    line([5.5, 8.25], [8.75, 8.25]),
  ],
  yen: [
    { ...line([5.5, 4.25], [8, 7.25], [10.5, 4.25]), radius: 0.25 },
    line([8, 7.25], [8, 11.75]),
    line([5.75, 8.75], [10.25, 8.75]),
    line([5.75, 11.25], [10.25, 11.25]),
  ],
  rupee: [
    line([5.75, 4.75], [10.25, 4.75]),
    line([5.75, 7], [10.25, 7]),
    { type: "path", d: "M5.75 9.25 H7 A2.25 2.25 0 0 0 7 4.75" },
    line([5.75, 9.25], [9.25, 11.75]),
  ],
  // Stems 7 tall, so they keep clear of a receipt's top and its torn edge
  ruble: [{ type: "path", d: "M7 11.5 V4.5 H8.75 A1.875 1.875 0 0 1 8.75 8.25 H5.75" }, line([5.75, 10], [9, 10])],
  franc: [{ type: "path", d: "M7 11.5 V4.5 H10.25" }, line([7, 7.5], [9.75, 7.5]), line([5.5, 9.75], [8.75, 9.75])],
  lira: [
    { type: "path", d: "M7.25 4.5 V11.5 A3.25 3.25 0 0 0 10.5 8.25" },
    line([5.5, 7.75], [9, 6.25]),
    line([5.5, 10], [9, 8.5]),
  ],
  cent: [{ type: "path", d: "M10 6.25 A2.5 2.5 0 1 0 10 9.75" }, line([8.25, 4.5], [8.25, 11.5])],
  percent: [line([10, 6], [6, 10]), markDot(6.25, 6.25), markDot(9.75, 9.75)],
} satisfies Record<string, IconShape[]>

// The seal's valleys sit closer than the ring, so these two get shorter stubs and a narrower foot
const sealDollar: IconShape[] = [small.dollar[0]!, line([8, 4.25], [8, 5]), line([8, 11], [8, 11.75])]
// Marks centered in the paper above the tear
const onReceipt = (mark: IconShape[]): IconShape[] => [receipt, ...nudge(mark, 0, -0.5)]

// --- Round 2 shared parts
const coreCard: IconShape[] = coreIcons.find((icon) => icon.name === "credit-card")!.shapes

// core scan without its beam, for scan-* marks
const scanCorners = shapesOf(coreIcons, "scan").slice(0, 4)

export const commerceIcons: IconDraft[] = [
  // Currency marks
  { name: "dollar-sign", shapes: big.dollar },
  { name: "euro", shapes: nudge(big.euro, 0.25, 0) },
  { name: "pound-sterling", shapes: big.pound },
  { name: "japanese-yen", shapes: big.yen },
  { name: "indian-rupee", shapes: big.rupee },
  { name: "russian-ruble", shapes: nudge(big.ruble, 0.5, -0.25) },
  { name: "swiss-franc", shapes: big.franc },
  { name: "turkish-lira", shapes: nudge(big.lira, -0.5, 0) },
  {
    name: "kazakh-tenge",
    shapes: nudge(
      [line([3.75, 2.75], [12.25, 2.75]), line([3.75, 5.75], [12.25, 5.75]), line([8, 5.75], [8, 14.25])],
      0,
      -0.5,
    ),
  },
  {
    name: "nigerian-naira",
    shapes: [glyphN(4.5, 11.5, 1.75, 14.25), line([2.75, 6.25], [13.25, 6.25]), line([2.75, 9.25], [13.25, 9.25])],
  },
  {
    name: "bitcoin",
    shapes: nudge(
      [
        {
          type: "path",
          d: "M9 7.75 H5.25 V3.25 H9 A2.25 2.25 0 0 1 9 7.75 H9.75 A2.5 2.5 0 0 1 9.75 12.75 H5.25 V7.75",
        },
        line([6.25, 1.75], [6.25, 3.25]),
        line([9.25, 1.75], [9.25, 3.25]),
        line([6.25, 12.75], [6.25, 14.25]),
        line([9.25, 12.75], [9.25, 14.25]),
      ],
      -0.75,
      0,
    ),
  },
  {
    name: "currency",
    shapes: [
      { type: "circle", cx: 8, cy: 8, r: 3.5 },
      line([2.75, 2.75], [5.25, 5.25]),
      line([13.25, 2.75], [10.75, 5.25]),
      line([2.75, 13.25], [5.25, 10.75]),
      line([13.25, 13.25], [10.75, 10.75]),
    ],
  },

  // In a ring
  { name: "circle-dollar-sign", shapes: [ring, ...small.dollar] },
  { name: "circle-euro", shapes: [ring, ...small.euro] },
  // The wide foot weighs the mark down and right, so it sits a little up from its box's middle to look centered
  { name: "circle-pound-sterling", shapes: [ring, ...nudge(small.pound, 0, -0.5)] },

  // On a seal
  { name: "badge-dollar-sign", shapes: [seal, ...sealDollar] },
  { name: "badge-percent", shapes: [seal, ...small.percent] },

  // On a receipt
  { name: "receipt-cent", shapes: onReceipt(small.cent) },
  { name: "receipt-pound-sterling", shapes: onReceipt(small.pound) },
  { name: "receipt-russian-ruble", shapes: onReceipt(small.ruble) },
  { name: "receipt-swiss-franc", shapes: onReceipt(small.franc) },
  { name: "receipt-turkish-lira", shapes: onReceipt(small.lira) },
  // The seal's shorter dollar, so its stubs keep clear of the receipt's top

  // Banknotes
  { name: "banknote-arrow-down", shapes: [...banknote, ...badges.down] },
  { name: "banknote-arrow-up", shapes: [...banknote, ...badges.up] },
  { name: "banknote-check", shapes: [...banknote, ...badges.check] },
  { name: "banknote-x", shapes: [...banknote, ...badges.x] },

  // Shopping
  {
    name: "barcode",
    shapes: [
      line([2.25, 3.25], [2.25, 12.75]),
      line([5.25, 3.25], [5.25, 12.75]),
      line([8, 3.25], [8, 12.75]),
      line([10.75, 3.25], [10.75, 12.75]),
      line([13.75, 3.25], [13.75, 12.75]),
    ],
  },
  {
    name: "scan-barcode",
    shapes: [
      ...scanCorners,
      line([5.25, 5.25], [5.25, 10.75]),
      line([8, 5.25], [8, 10.75]),
      line([10.75, 5.25], [10.75, 10.75]),
    ],
  },
  // A wide handle that grows out of the top edge, and a body that barely tapers, so it can't pass for a weight
  {
    name: "handbag",
    shapes: [
      {
        ...line([2.75, 6.25], [13.25, 6.25], [14.25, 13.75], [1.75, 13.75]),
        closed: true,
        radius: 1.5,
      },
      { type: "path", d: "M4.75 6.25 C4.75 3.5 6 2.25 8 2.25 C10 2.25 11.25 3.5 11.25 6.25", part: "handle" },
    ],
  },
  // Sharp roof corners, so the roof is as wide as the floor line under it
  {
    name: "landmark",
    aliases: ["university"],
    shapes: [
      { ...line([1.75, 5.75], [8, 1.75], [14.25, 5.75]), closed: true, radius: 0.25 },
      line([4, 8.75], [4, 11.25]),
      line([8, 8.75], [8, 11.25]),
      line([12, 8.75], [12, 11.25]),
      line([1.75, 14.25], [14.25, 14.25]),
    ],
  },
  // Four concentric waves, like the contactless mark
  {
    name: "nfc",
    shapes: [
      { type: "path", d: "M3.28 6.25 A3.5 3.5 0 0 1 3.28 9.75", part: "wave" },
      { type: "path", d: "M5.88 4.75 A6.5 6.5 0 0 1 5.88 11.25", part: "wave" },
      { type: "path", d: "M8.48 3.25 A9.5 9.5 0 0 1 8.48 12.75", part: "wave" },
      { type: "path", d: "M11.08 1.75 A12.5 12.5 0 0 1 11.08 14.25", part: "wave" },
    ],
  },
  {
    name: "shirt",
    shapes: [
      {
        ...line(
          [10.5, 2.25],
          [14.25, 4.25],
          [13.25, 7.75],
          [11.75, 7.25],
          [11.75, 13.75],
          [4.25, 13.75],
          [4.25, 7.25],
          [2.75, 7.75],
          [1.75, 4.25],
          [5.5, 2.25],
        ),
        radius: 0.75,
      },
      { type: "path", d: "M5.5 2.25 C6 3.5 10 3.5 10.5 2.25" },
    ],
  },
  {
    name: "shopping-basket",
    shapes: nudge(
      [
        { ...line([2.25, 7.25], [13.75, 7.25], [12.5, 14.25], [3.5, 14.25]), closed: true, radius: 1 },
        // Short handles, their tops 3.5 apart
        line([4.5, 7.25], [6.25, 3.25]),
        line([11.5, 7.25], [9.75, 3.25]),
        line([6.5, 9.75], [6.5, 11.75]),
        line([9.5, 9.75], [9.5, 11.75]),
      ],
      0,
      -0.75,
    ),
  },

  // --- Round 2
  {
    name: "coin",
    shapes: [
      { type: "path", d: "M6.75 1.75 A3.75 6.25 0 1 0 6.75 14.25 A3.75 6.25 0 1 0 6.75 1.75 Z" },
      { type: "path", d: "M6.75 1.75 H9.25 A3.75 6.25 0 0 1 9.25 14.25 H6.75" },
      line([6.75, 5.75], [6.75, 10.25]),
    ],
  },
  {
    name: "credit-card-contactless",
    shapes: [
      ...coreCard,
      { type: "path", d: "M11.3 11.04 A1.25 1.25 0 0 1 11.3 12.96", part: "badge", cut: "around" },
      { type: "path", d: "M13.18 9.75 A3.5 3.5 0 0 1 13.18 14.25", part: "badge", cut: "around" },
    ],
  },
  {
    name: "credit-cards",
    shapes: [
      { type: "rect", x: 4.75, y: 5.75, w: 9.5, h: 7.5, r: 2 },
      line([4.75, 8.5], [14.25, 8.5]),
      line([7.25, 11], [9, 11]),
      // The card behind stops short of the front one, its line ending where its own corners would start (like calendars)
      { ...line([1.75, 10.25], [1.75, 2.75], [11.25, 2.75]), radius: 2 },
    ],
  },
  {
    name: "gift-card",
    shapes: [
      { type: "rect", x: 1.75, y: 3.25, w: 12.5, h: 9.5, r: 2 },
      line([5.75, 3.25], [5.75, 12.75]),
      line([1.75, 8], [14.25, 8]),
      { ...line([3.75, 6], [5.75, 8], [8.25, 5.75]), part: "bow" },
    ],
  },
  {
    name: "sack-coins",
    shapes: [
      {
        type: "path",
        d: "M6.25 5 C3.75 6.75 2 9.25 2 11.25 C2 13.1 3.4 14.25 5.25 14.25 H10.75 C12.6 14.25 14 13.1 14 11.25 C14 9.25 12.25 6.75 9.75 5",
      },
      { type: "path", d: "M6.25 5 L5.25 2.5 C6.75 1.75 9.25 1.75 10.75 2.5 L9.75 5 Z" },
      { type: "circle", cx: 11.75, cy: 11.75, r: 2.5, part: "badge", cut: "around" },
      line([11.75, 10.75], [11.75, 12.75]),
    ],
  },
  {
    name: "scale-unbalanced",
    note: "life.ts's scale with its beam tipped, the pans hanging from the new ends",
    shapes: [
      line([8, 2.25], [8, 14.25]),
      line([3.5, 5.25], [12.5, 3.25]),
      line([5, 14.25], [11, 14.25]),
      { type: "path", d: "M1.75 10.25 L3.5 5.25 L5.25 10.25 A1.75 1.75 0 0 1 1.75 10.25 Z", part: "pan" },
      { type: "path", d: "M10.75 8.25 L12.5 3.25 L14.25 8.25 A1.75 1.75 0 0 1 10.75 8.25 Z", part: "pan" },
    ],
  },
]
