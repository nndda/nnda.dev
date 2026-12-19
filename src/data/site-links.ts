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

, inactive = true
, main = true
;

// duplicates
const

  patreon: LinkGroupItem = {
    name: "Patreon",
    url: "patreon.com/nnda",
    icon: "patreon",
    username: nnda,
    main,
  }

, github: LinkGroupItem = {
    name: "GitHub",
    url: "github.com/nndda",
    icon: "github",
    username: nndda,
  }
;

export default [
  { // ------------------------------------------------------------------------
    group: "MY MAIN WORKS",
    desc: "Everything I do.",
    links: [
      {
        ... github,
        main,
      },
      {
        name: "itch.io",
        url: "nnda.itch.io",
        icon: "itchdotio",
        username: nnda,
        main,
      },
      patreon,
      // {
      //   name: "TikTok",
      //   url: "tiktok.com/@nnda.dev",
      //   icon: "tiktok",
      //   username: at_nnda_dot_dev,
      //   inactive,
      // },
      // {
      //   name: "YouTube",
      //   url: "youtube.com/@nnda_dev",
      //   icon: "youtube",
      //   username: at_nnda_dev,
      //   inactive,
      // },
    ],
  },
  { // ------------------------------------------------------------------------
    group: "SOCIALS",
    desc: "Places to yell at me.",
    links: [
      {
        name: "Bluesky",
        url: "bsky.app/profile/nnda.dev",
        icon: "bluesky",
        username: at_nnda_dot_dev,
        main,
      },
      {
        name: "Mastodon",
        url: "mastodon.art/@nnda",
        icon: "mastodon",
        username: at_nnda,
        // inactive,
      },
      {
        name: "Twitter",
        url: "twitter.com/@nnda_dev",
        icon: "twitter",
        username: at_nnda_dev,
        inactive,
      },
    ],
  },
  { // ------------------------------------------------------------------------
    group: "ARTWORKS & ILLUSTRATIONS",
    desc: "Anime girls, cats, and anime catgirls drawing.",
    links: [
      {
        name: "ArtStation",
        url: "artstation.com/nnda",
        icon: "artstation",
        username: nnda,
        main,
      },
      {
        name: "VGen",
        url: "vgen.co/nnda",
        icon: "./icons/vgen.avif",
        username: at_nnda,
        main,
        // inactive,
      },
      {
        name: "cara.app",
        url: "cara.app/nnda",
        username: nnda,
        inactive,
      },
    ],
  },
  {
    group: "GAMING",
    desc: "Occasional & recreational drum smashing.",
    links: [
      {
        name: "OSU!",
        url: "osu.ppy.sh/users/10614731",
        icon: "./icons/osu.avif",
        username: nnda,
        inactive,
        main,
      },
    ],
  },
  { // ------------------------------------------------------------------------
    group: "MIRRORS",
    desc: "Mirrors, backups, and archives of my projects.",
    links: [
      github,
      // TODO: usernames
      {
        name: "Tangled",
        url: "tangled.org",
        username: at_nnda_dot_dev,
        icon: "tangled",
      },
      {
        name: "Codeberg",
        url: "codeberg.org",
        username: at_nnda_dot_dev,
        icon: "codeberg",
      },
      {
        name: "GitLab",
        url: "gitlab.org",
        username: at_nnda_dot_dev,
        icon: "gitlab",
      },
    ],
  },
  { // ------------------------------------------------------------------------
    group: "SUPPORT",
    desc: "Gimme mone plzzz.",
    icon: "heart",
    links: [
      patreon,
      {
        name: "Ko-fi",
        url: "ko-fi.com/nnda",
        icon: "./icons/ko-fi.avif",
        username: nnda,
        main,
      },
      // {
      //   name: "Liberapay",
      //   url: "liberapay.com/nnda",
      //   icon: "liberapay",
      //   username: nnda,
      // },
      // {
      //   name: "GitHub Sponsors",
      //   url: "github.com/sponsors/nndda?frequency=patreon",
      //   icon: "githubsponsors",
      //   username: nndda,
      // },
    ],
  },
] as LinkGroup[];
