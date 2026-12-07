import { FS, Path } from "@dev/util";
import { cpSync } from "fs";
import { basename, resolve } from "path";

const
  publicPath = Path.abs("./src/public")

, headersRaw = FS.read.text(Path.abs("./src/misc/_headers"))
, staticsRe = /# STATICS START(.+)# STATICS END/gms
, staticsTemplate = headersRaw.match(staticsRe)![0]!
;

FS.write.text(
  resolve(publicPath, "./_headers"),
  headersRaw.replace(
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
  ).replaceAll(/# STATICS (START|END)/gms, ""),
);

for (const path of [
  "./src/misc/robots.txt",
  "./src/misc/ai.txt"
]) {
  cpSync(Path.abs(path), resolve(publicPath, basename(path)));
}
