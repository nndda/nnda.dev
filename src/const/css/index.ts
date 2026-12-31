import { FS, Path } from "../../../dev/util";
import postcss from "postcss";
import postcssselector from "postcss-selector-parser";
import { compile, type Importer, type ImporterResult } from "sass-embedded";
import { compilerOptions } from "../../../tsconfig.json" with { type: "json" };

const
  classes = new Set<string>()
, aliasedVarStylesheetPath = Path.abs(compilerOptions.paths["@styles/variables"]![0])
, classFreq: Record<string, number> = {}
, additionalClasses: string[] = [
    ".links",
    ".header-collapse",
  ]
;

function num2alph(
  num: number,
): string {

  num++;

  let output = "";

  while (num > 0) {
    output = String.fromCharCode(97 + (--num % 26)) + output;
    num = Math.floor(num / 26);
  }

  if (output === "ad") {
    output = num2alph(++num);
  }

  return output;
};

// TODO: account for classes inside .hbs/.html files
for await (const scss of new Bun.Glob("**/*.scss").scan(Path.abs("./src/"))) {
  postcss.parse(
    compile(Path.abs("./src/", scss), {
      importers: [
        <Importer<"sync">>{
          canonicalize(url) {

            // what the fuck man
            if (url.startsWith("file:///")) {
              url = new URL(url).pathname;
            }

            if (url === "@styles/variables" || url.endsWith("@styles/variables")) {

              url = aliasedVarStylesheetPath;

            } else if (url.startsWith("@/")) {

              url = Path.abs(
                "./src/", url.slice(2), (
                  url.endsWith(".scss")
                    ? ""
                    : "index.scss"
                ),
              );

            }

            return Bun.pathToFileURL(url);
          },

          load(canonicalUrl) {
            return <ImporterResult>{
              contents: FS.read.text(canonicalUrl.pathname),
              syntax: "scss",
              sourceMapUrl: canonicalUrl,
            };
          },
        },
      ],
    }).css,
    {
      from: undefined,
    },
  ).walkRules(rule => {
    postcssselector(root => {
      root.walkClasses(cssclass => {
        const
          ident = cssclass.toString().trim()
        , freq = classFreq[ident] ?? 0
        ;

        classFreq[ident] = freq + 1;
        classes.add(ident);
      });
    }).processSync(rule.selector);
  });
}

for (const cssclass of additionalClasses) {
  classFreq[cssclass] = 1;
  classes.add(cssclass);
}

const byFreqSorted = Object
  .entries(classFreq)
  .toSorted((a, b) => b[1] - a[1])
  .reduce((prev, [ classname, freq ], i) => {
    return {
      ... prev,
      [classname]: {
        ident: num2alph(i),
        freq,
      },
    };
  }, { } as Record< string, {
    ident: string,
    freq: number,
  }>)
;

console.table(byFreqSorted);

const
  formatted = Object
    .entries(byFreqSorted)
    .reduce((prev, [classname, { ident }]) => {
      return {
        ... prev,

        [classname]: "." + ident,
        [classname.slice(1)]: ident,
      };
    }, { } as Record<string, string>)
;


const
  stringified = JSON.stringify(formatted)
;

// console.table(mapped);

FS.write.text(
  Path.abs("./src/const/css/class.map.json"),
  stringified,
);

FS.write.text(
  Path.abs("./src/const/css/map.d.ts"),
  `declare const _CSS: ` + stringified,
);
