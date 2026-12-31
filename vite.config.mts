import { join, relative, resolve } from 'path';
import type { UserConfig } from 'vite';

import tsconfig from "./tsconfig.json" with { type: "json" };
import miscFiles from "./src/misc/index";
import { enums } from "./src/const/index";
import cssclassesraw from "./src/const/css/class.map.json";

const aliasObj = [
  ... Object
    .entries(tsconfig.compilerOptions.paths)
    .reduce(
      ( prev, [ alias, pathArr ] ) => {
        if (alias === "@dev/util") {
          return prev;
        }

        function removeAst(str: string) {
          return str.replace(/\*/, "");
        }

        return [
          ...prev,

          (
            alias.endsWith("*") ?
            {
              find: new RegExp(removeAst(alias).replaceAll(/\//g, "\\/") + "(.+)"),
              replacement: removeAst(resolve(import.meta.dirname, pathArr[0])) + "$1",
            } :
            {
              find: alias,
              replacement: resolve(import.meta.dirname, pathArr[0]),
            }
          ),
        ];
      },
      [] as any[],
    )
];

function abs(path: string) {
  return resolve(import.meta.dirname, path);
}

const
  root = abs("./src/pages/")
, isprod = process.env.NODE_ENV === "production"

, cssclasses = isprod ? cssclassesraw : Object
  .keys(cssclassesraw)
  .reduce((prev, n) => {return {...prev, [n]: n}}, { } as Record<string, string>)

, hbsRe = /\.hbs$/
, blogPages: Record<string, string> = Array.from(
    ( new Bun.Glob("**/*/index.hbs") ).scanSync(
      resolve(root, "./blog/")
    )
  ).reduce((prev, path,) => {
    return {
      ...prev,
      [path.replace(hbsRe, "")]: join("./blog/", path.replace(hbsRe, ".html")),
    };
  }, {} as typeof blogPages )

, define = {
    ... enums,
    _CSS: cssclasses,
  }

;

console.log("Targetting", process.env.NODE_ENV);

export default {
  root,
  publicDir: abs("./src/public/"),

  input: {
    main: "./index.html",
    "404": "./404.html",

    ... blogPages,
  },

  build: {
    assetsInlineLimit: 0,

    emptyOutDir: true,
    outDir: relative(root, abs("./dist/")),

    minify: "terser",
    terserOptions: {
      compress: {
        passes: 3,
        hoist_props: true,
        // hoist_vars: true,
      },
    },

    // reportCompressedSize: false,

    rolldownOptions: {
      output: {
        strict: true,
        cleanDir: true,
        chunkFileNames: "[hash:6].js",
        entryFileNames: "[hash:6].js",

        assetFileNames(assets): string {
          // if (assets.originalFileNames.length > 0) {
          //   if (assets.originalFileNames[0].endsWith(".woff2")) {
          //     return "fonts/[hash:6][extname]";
          //   }
          // }

          return "[hash:6][extname]";
        },
      },
    },
  },

  appType: "mpa",

  resolve: {
    alias: aliasObj,
  },

  server: {
    port: 2604,
  },

  plugins: [
    {
      name: "output-misc",

      generateBundle() {
        for (const [ fileName, source ] of Object.entries(miscFiles)) {
          this.emitFile({
            type: "asset",
            fileName,
            source,
          });
        }
      },
    },
  ],

  define,

} satisfies UserConfig;
