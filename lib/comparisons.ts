import type { ComparisonSliderProps } from "@/components/ComparisonSlider";

// Official NVIDIA press pairs, shared by the game guides and /dlss-5-comparison.
const NVIDIA_HOGWARTS_LAUNCH =
  "https://www.nvidia.com/en-us/geforce/news/hogwarts-legacy-war-thunder-dlss-5-3d-guided-neural-rendering/";

export const HOGWARTS_COMPARISONS: ComparisonSliderProps[] = [
  {
    beforeSrc: "/images/comparisons/hogwarts-legacy/scene1-off.webp",
    afterSrc: "/images/comparisons/hogwarts-legacy/scene1-on.webp",
    beforeAlt:
      "Hogwarts Legacy Hogsmeade village square outside Steepley and Sons tea shop with DLSS 5 Off",
    afterAlt:
      "Hogwarts Legacy Hogsmeade village square outside Steepley and Sons tea shop with DLSS 5 On",
    width: 1440,
    height: 810,
    caption:
      "Hogsmeade village square outside Steepley & Sons tea shop: compare cobblestone highlights, warm string-light bounce on stonework, and shadow depth under the tree and statue.",
    attribution: {
      capturedBy: "NVIDIA GeForce News",
      sourceLabel: "NVIDIA GeForce News (official press comparison)",
      sourceHref: NVIDIA_HOGWARTS_LAUNCH,
      date: "November 5, 2026",
      gpu: "GeForce RTX 50 Series",
      copyrightNotice:
        "© 2026 NVIDIA Corporation and Warner Bros. Games / Avalanche Software. Official press comparison shown unmodified for editorial reference. NVIDIA, GeForce, and RTX are trademarks of NVIDIA Corporation.",
    },
  },
  {
    beforeSrc: "/images/comparisons/hogwarts-legacy/scene2-off.webp",
    afterSrc: "/images/comparisons/hogwarts-legacy/scene2-on.webp",
    beforeAlt:
      "Hogwarts Legacy broomstick flight overlooking Hogwarts Castle towers and lakeside cliffs with DLSS 5 Off",
    afterAlt:
      "Hogwarts Legacy broomstick flight overlooking Hogwarts Castle towers and lakeside cliffs with DLSS 5 On",
    width: 1440,
    height: 810,
    caption:
      "Broomstick flight overlooking Hogwarts Castle: compare weathered stone detail across the spires, cloak fabric shading, and reflections across the shadowed lake surface below.",
    attribution: {
      capturedBy: "NVIDIA GeForce News",
      sourceLabel: "NVIDIA GeForce News (official press comparison)",
      sourceHref: NVIDIA_HOGWARTS_LAUNCH,
      date: "November 5, 2026",
      gpu: "GeForce RTX 50 Series",
      copyrightNotice:
        "© 2026 NVIDIA Corporation and Warner Bros. Games / Avalanche Software. Official press comparison shown unmodified for editorial reference. NVIDIA, GeForce, and RTX are trademarks of NVIDIA Corporation.",
    },
  },
];

export const WHERE_WINDS_MEET_COMPARISONS: ComparisonSliderProps[] = [
  {
    beforeSrc: "/images/comparisons/where-winds-meet/courtyard-off.webp",
    afterSrc: "/images/comparisons/where-winds-meet/courtyard-on.webp",
    beforeAlt:
      "Where Winds Meet temple courtyard with autumn maple leaves, lit candles, and hanging red wooden plaques with DLSS 5 Off",
    afterAlt:
      "Where Winds Meet temple courtyard with autumn maple leaves, lit candles, and hanging red wooden plaques with DLSS 5 On",
    width: 1440,
    height: 810,
    caption:
      "Temple courtyard with autumn maple leaves and lit candles: compare warm candlelight falloff on the wooden stand, sunlit stone paths, hanging red plaques, and shadow contrast under the tiled eaves.",
    attribution: {
      capturedBy: "NVIDIA GeForce News",
      sourceLabel: "NVIDIA GeForce News (official press comparison)",
      sourceHref: NVIDIA_HOGWARTS_LAUNCH,
      date: "November 5, 2026",
      gpu: "GeForce RTX 50 Series",
      copyrightNotice:
        "© 2026 NVIDIA Corporation and Everstone Studio / NetEase Games. Official press comparison shown unmodified for editorial reference. NVIDIA, GeForce, and RTX are trademarks of NVIDIA Corporation.",
    },
  },
  {
    beforeSrc: "/images/comparisons/where-winds-meet/forest-off.webp",
    afterSrc: "/images/comparisons/where-winds-meet/forest-on.webp",
    beforeAlt:
      "Where Winds Meet sunlit bamboo forest with mossy carved stone shrines and boulders with DLSS 5 Off",
    afterAlt:
      "Where Winds Meet sunlit bamboo forest with mossy carved stone shrines and boulders with DLSS 5 On",
    width: 1440,
    height: 810,
    caption:
      "Sunlit bamboo forest and mossy carved stone shrines: compare dappled light through the canopy, damp rock surface detail, and layered foliage depth across the clearing.",
    attribution: {
      capturedBy: "NVIDIA GeForce News",
      sourceLabel: "NVIDIA GeForce News (official press comparison)",
      sourceHref: NVIDIA_HOGWARTS_LAUNCH,
      date: "November 5, 2026",
      gpu: "GeForce RTX 50 Series",
      copyrightNotice:
        "© 2026 NVIDIA Corporation and Everstone Studio / NetEase Games. Official press comparison shown unmodified for editorial reference. NVIDIA, GeForce, and RTX are trademarks of NVIDIA Corporation.",
    },
  },
];

export const WAR_THUNDER_COMPARISONS: ComparisonSliderProps[] = [
  {
    beforeSrc: "/images/comparisons/war-thunder/scene1-off.webp",
    afterSrc: "/images/comparisons/war-thunder/scene1-on.webp",
    beforeAlt: "War Thunder tank under a camouflage net on a muddy road in overcast weather with DLSS 5 Off",
    afterAlt: "War Thunder tank under a camouflage net on a muddy road in overcast weather with DLSS 5 On",
    width: 1440,
    height: 810,
    caption: "Tank on a muddy road: compare the wet ruts in the mud, the shadow under the hull and the depth in the camouflage net.",
    attribution: {
      capturedBy: "NVIDIA GeForce News",
      sourceLabel: "NVIDIA GeForce News (official press comparison)",
      sourceHref: NVIDIA_HOGWARTS_LAUNCH,
      date: "November 5, 2026",
      gpu: "GeForce RTX 50 Series",
      copyrightNotice:
        "© 2026 NVIDIA Corporation and Gaijin Entertainment. Official press comparison shown unmodified for editorial reference. NVIDIA, GeForce, and RTX are trademarks of NVIDIA Corporation.",
    },
  },
  {
    beforeSrc: "/images/comparisons/war-thunder/scene2-off.webp",
    afterSrc: "/images/comparisons/war-thunder/scene2-on.webp",
    beforeAlt: "War Thunder destroyer firing at dusk on a dark sea with DLSS 5 Off",
    afterAlt: "War Thunder destroyer firing at dusk on a dark sea with DLSS 5 On",
    width: 1440,
    height: 810,
    caption: "Destroyer at sea: compare the hull's reflection in the water, the light on the waves and the shading around the deck guns. The change is smaller here.",
    attribution: {
      capturedBy: "NVIDIA GeForce News",
      sourceLabel: "NVIDIA GeForce News (official press comparison)",
      sourceHref: NVIDIA_HOGWARTS_LAUNCH,
      date: "November 5, 2026",
      gpu: "GeForce RTX 50 Series",
      copyrightNotice:
        "© 2026 NVIDIA Corporation and Gaijin Entertainment. Official press comparison shown unmodified for editorial reference. NVIDIA, GeForce, and RTX are trademarks of NVIDIA Corporation.",
    },
  },
];
