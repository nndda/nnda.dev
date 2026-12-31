// god is dead
import { resolve } from "path";
import { FS, root } from "../../dev/util";

function str2arr(val: string) {
  return val
    .trim()
    .split("\n")
    .map(n => n.trim())
    .filter(Boolean)
  ;
}

const
  enumsArr = str2arr(`

    NAME
    TITLE
    ID
    TYPE
    ICON
    TEXT
    ITEMS
    LOGO
    LINKS
    URL
    USERNAME
    DESCRIPTION
    TAGS
    CATEGORY
    PLATFORM
    CLASSES
    XTRAHTML
    MENU
    GROUP
    MAIN
    INACTIVE
    CHR
    SRC
    W
    H
    LANDSCAPE
    PORTRAIT

  `)
  .map(n => `__${n}__`)

;

FS.write.text(
  resolve(root, "./src/const/enum.d.ts"),
  enumsArr.map((n, i) => `declare const ${n}: ${i};`).join(""),
);

FS.write.text(
  resolve(root, "./bunfig.toml"),
  FS.read.text(resolve(root, "./dev/config/bunfig.toml"))
    .replace(
      /^\[define\]/m,
      "[define]\n" + enumsArr.map((n, i) => `"${n}" = "${i}"`).join("\n"),
    ),
);

export const enums = enumsArr.reduce(
  (prev, n, i) => { return {... prev, [n]: i } },
  {} as Record<string, number>,
);
