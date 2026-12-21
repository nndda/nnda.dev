import { buildSvg } from "@runtime";
const
  iconsRaw = (await import("@/scripts/build/icons/projects")).default
, icons = {} as PrecompiledIcons
;

type PrecompiledIcons = Record<keyof typeof iconsRaw, string>;

for (const icon in iconsRaw) {
  icons[icon] = buildSvg(iconsRaw[icon], 16, 16);
}

import type { ProjectItem } from "@/sections/projects";

export default [
  {
    [__NAME__]: "Theatre",
    [__LOGO__]: "logo-theatre.svg",
    [__URL__]: "https://github.com/nndda/Theatre",
    [__TAGS__]: [
      "Godot",
      "Plugin",
    ],
    [__CATEGORY__]: "Game Development",
    [__PLATFORM__]: "N/A",
    [__DESCRIPTION__]: "A simple, readable, and extensible (linear) text-based dialogue runtime for" + icons["godot"] + "Godot Engine.",
    [__MENU__]: [
      {
        [__TYPE__]: "link",
        [__ICON__]: "book-bookmark",
        [__URL__]: "https://theatre.nnda.dev/",
        [__TEXT__]: "Documentation",
      },
      {
        [__TYPE__]: "word-carousel",
        [__ITEMS__]: [
          icons["tag"] + "v0.13 <small>(latest)</small>",
          "<b>100% GDScript</b>",
          icons["godot"] + "Godot 4.6 or above",
        ],
      },
    ],
  } as ProjectItem,
  {
    [__NAME__]: "Pitch",
    [__LOGO__]: "logo-pitch.svg",
    [__URL__]: "https://nnda.itch.io/pitch",
    [__TAGS__]: [
      "Web",
      "Front-end",
    ],
    [__CATEGORY__]: "Web Project",
    [__PLATFORM__]: "Web",
    [__DESCRIPTION__]: "Catalogue of <b>CSS UI components,</b> tweaks, and resources tailored specifically for" + icons["itch"] + "itch.io pages.",
    [__MENU__]: [
      {
        [__TYPE__]: "link",
        [__ICON__]: "up-right-from-square",
        [__URL__]: "https://nnda.dev/",
      },
      {
        [__TYPE__]: "word-carousel",
        [__ITEMS__]: [
          icons["tag"] + "v3.0.0 <small>(latest)</small>",
          ">40 UI components ",
        ],
      },
    ],
  },
  {
    [__NAME__]: "Obscura",
    [__URL__]: "https://nnda.itch.io/obscura",
    [__TAGS__]: [
      "Web",
      "Library",
    ],
    [__CATEGORY__]: "Web Project",
    [__PLATFORM__]: "Web",
    [__DESCRIPTION__]: "Image obfuscation library for the web."
  },
  {
    [__NAME__]: "<code>nnda.itch.io</code>",
    [__ID__]: "nnda-itch-io",
    [__URL__]: "https://github.com/nndda/itchio-profile",
    [__TAGS__]: [
      "Front-end",
    ],
    [__CATEGORY__]: "Web Project",
    [__PLATFORM__]: "Web",
    [__DESCRIPTION__]: "HTML & CSS source code and build pipelines for my itch.io profile page's content."
  },
  {
    [__NAME__]: "With ♥︎, by human",
    [__ID__]: "by-human",
    [__URL__]: "https://nnda.itch.io/by-human",
    [__PLATFORM__]: "Web",
    [__DESCRIPTION__]: "Animated CC0 badges for games, arts, and other works made with ♥︎, by human :)",
    [__TAGS__]: [
      "Assets",
    ],
  },
  {
    [__NAME__]: "<code>nnda.dev</code>",
    [__ID__]: "nndadev",
    [__URL__]: "/",
    [__TAGS__]: [
      "Web",
    ],
    [__CATEGORY__]: "Web Project",
    [__PLATFORM__]: "Web",
    [__DESCRIPTION__]: "This website that you're looking at"
  },
  {
    [__NAME__]: "...and more!",
    [__ID__]: "more",
    [__URL__]: "https://nnda.itch.io/",
    [__TAGS__]: [],
    [__DESCRIPTION__]: "Find more of my projects here:",
    [__MENU__]: [
      {
        [__TYPE__]: "link",
        [__ICON__]: "itch",
        [__URL__]: "https://nnda.dev/",
        [__TEXT__]: "itch.io",
      },
      {
        [__TYPE__]: "link",
        [__ICON__]: "github",
        [__URL__]: "https://nnda.dev/",
        [__TEXT__]: "GitHub",
      },
    ],
  },
] as ProjectItem[];
