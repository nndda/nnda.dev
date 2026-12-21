// god is dead
import { dirname, resolve } from "path";
import { FS, root } from "../../dev/util";

const enumsArr = `

  NAME
  ID
  TYPE
  ICON
  TEXT
  ITEMS
  LOGO
  URL
  DESCRIPTION
  TAGS
  CATEGORY
  PLATFORM
  CLASSES
  XTRAHTML
  MENU

  `
  .trim()
  .split("\n")
  .map(n => `__${n.trim()}__`)
  .filter(Boolean)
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
