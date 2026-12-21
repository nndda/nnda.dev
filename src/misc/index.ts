import { FS, Path } from "../../dev/util";

const
  headersRaw = FS.read.text(Path.abs("./src/misc/_headers"))
, staticsRe = /# STATICS START(.+)# STATICS END/gms
, staticsTemplate = headersRaw.match(staticsRe)![0]!
;

export default {

  "_headers": headersRaw.replace(
      staticsRe,
      (
        [
          "css",
          "js",
          "webp",
          "avif",
          "woff2",
        ]
        .map(ext => {
          return staticsTemplate.replaceAll("<ext>", ext);
        })
        .join("")
      ),
    ).replaceAll(/# STATICS (START|END)/gms, "")
  ,

  "robots.txt": FS.read.text(Path.abs("./src/misc/robots.txt")),
  "ai.txt": FS.read.text(Path.abs("./src/misc/ai.txt")),

} as Record<string, string>;
