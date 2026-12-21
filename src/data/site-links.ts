import type {
  LinkGroup,
  LinkGroupItem,
} from "@/sections/links";

const
  // Common usernames
  nnda = "nnda"
, nndda = "nndda"
, at_nnda = "@nnda"
, at_nnda_dev = "@nnda_dev"
, at_nnda_dot_dev = "@nnda.dev"
;

// duplicates
const

  patreon: LinkGroupItem = {
    [__NAME__]: "Patreon",
    [__URL__]: "patreon.com/nnda",
    [__ICON__]: "patreon",
    [__USERNAME__]: nnda,
    [__MAIN__]:  true,
  }

, github: LinkGroupItem = {
    [__NAME__]: "GitHub",
    [__URL__]: "github.com/nndda",
    [__ICON__]: "github",
    [__USERNAME__]: nndda,
  }
;

export default [
  { // ------------------------------------------------------------------------
    [__GROUP__]: "MY MAIN WORKS",
    [__DESCRIPTION__]: "Everything I do.",
    [__LINKS__]:  [
      {
        ... github,
        [__MAIN__]:  true,
      },
      {
        [__NAME__]: "itch.io",
        [__URL__]: "nnda.itch.io",
        [__ICON__]: "itchdotio",
        [__USERNAME__]: nnda,
        [__MAIN__]:  true,
      },
      patreon,
      // {
      //   [__NAME__]: "TikTok",
      //   [__URL__]: "tiktok.com/@nnda.dev",
      //   [__ICON__]: "tiktok",
      //   [__USERNAME__]: at_nnda_dot_dev,
      //   [__INACTIVE__]:  true,
      // },
      // {
      //   [__NAME__]: "YouTube",
      //   [__URL__]: "youtube.com/@nnda_dev",
      //   [__ICON__]: "youtube",
      //   [__USERNAME__]: at_nnda_dev,
      //   [__INACTIVE__]:  true,
      // },
    ],
  },
  { // ------------------------------------------------------------------------
    [__GROUP__]: "SOCIALS",
    [__DESCRIPTION__]: "Places to yell at me.",
    [__LINKS__]:  [
      {
        [__NAME__]: "Bluesky",
        [__URL__]: "bsky.app/profile/nnda.dev",
        [__ICON__]: "bluesky",
        [__USERNAME__]: at_nnda_dot_dev,
        [__MAIN__]:  true,
      },
      {
        [__NAME__]: "Mastodon",
        [__URL__]: "mastodon.art/@nnda",
        [__ICON__]: "mastodon",
        [__USERNAME__]: at_nnda,
        // [__INACTIVE__]:  true,
      },
      {
        [__NAME__]: "Twitter",
        [__URL__]: "twitter.com/@nnda_dev",
        [__ICON__]: "twitter",
        [__USERNAME__]: at_nnda_dev,
        [__INACTIVE__]:  true,
      },
    ],
  },
  { // ------------------------------------------------------------------------
    [__GROUP__]: "ARTWORKS & ILLUSTRATIONS",
    [__DESCRIPTION__]: "Anime girls, cats, and anime catgirls drawing.",
    [__LINKS__]:  [
      {
        [__NAME__]: "ArtStation",
        [__URL__]: "artstation.com/nnda",
        [__ICON__]: "artstation",
        [__USERNAME__]: nnda,
        [__MAIN__]:  true,
      },
      {
        [__NAME__]: "VGen",
        [__URL__]: "vgen.co/nnda",
        [__ICON__]: "./icons/vgen.avif",
        [__USERNAME__]: at_nnda,
        [__MAIN__]:  true,
        // [__INACTIVE__]:  true,
      },
      {
        [__NAME__]: "cara.app",
        [__URL__]: "cara.app/nnda",
        [__USERNAME__]: nnda,
        [__INACTIVE__]:  true,
      },
    ],
  },
  {
    [__GROUP__]: "GAMING",
    [__DESCRIPTION__]: "Occasional & recreational drum smashing.",
    [__LINKS__]:  [
      {
        [__NAME__]: "OSU!",
        [__URL__]: "osu.ppy.sh/users/10614731",
        [__ICON__]: "./icons/osu.avif",
        [__USERNAME__]: nnda,
        [__INACTIVE__]:  true,
        [__MAIN__]:  true,
      },
    ],
  },
  { // ------------------------------------------------------------------------
    [__GROUP__]: "MIRRORS",
    [__DESCRIPTION__]: "Mirrors, backups, and archives of my projects.",
    [__LINKS__]:  [
      github,
      // TODO: usernames
      {
        [__NAME__]: "Tangled",
        [__URL__]: "tangled.org",
        [__USERNAME__]: at_nnda_dot_dev,
        [__ICON__]: "tangled",
      },
      {
        [__NAME__]: "Codeberg",
        [__URL__]: "codeberg.org",
        [__USERNAME__]: at_nnda_dot_dev,
        [__ICON__]: "codeberg",
      },
      {
        [__NAME__]: "GitLab",
        [__URL__]: "gitlab.org",
        [__USERNAME__]: at_nnda_dot_dev,
        [__ICON__]: "gitlab",
      },
    ],
  },
  { // ------------------------------------------------------------------------
    [__GROUP__]: "SUPPORT",
    [__DESCRIPTION__]: "Gimme mone plzzz.",
    [__ICON__]: "heart",
    [__LINKS__]:  [
      patreon,
      {
        [__NAME__]: "Ko-fi",
        [__URL__]: "ko-fi.com/nnda",
        [__ICON__]: "./icons/ko-fi.avif",
        [__USERNAME__]: nnda,
        [__MAIN__]:  true,
      },
      // {
      //   [__NAME__]: "Liberapay",
      //   [__URL__]: "liberapay.com/nnda",
      //   [__ICON__]: "liberapay",
      //   [__USERNAME__]: nnda,
      // },
      // {
      //   [__NAME__]: "GitHub Sponsors",
      //   [__URL__]: "github.com/sponsors/nndda?frequency=patreon",
      //   [__ICON__]: "githubsponsors",
      //   [__USERNAME__]: nndda,
      // },
    ],
  },
] as LinkGroup[];
