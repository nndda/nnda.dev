import { basename, resolve } from "path";
import { unlink, watch, WatchOptionsWithStringEncoding } from "fs";
import Handlebars from "handlebars";
import { minify, type Options } from "@swc/html";
import { pathify, filename, pagesDir, partialsDir, getHandlebarsFiles, scriptDir } from "./utils"
import { FS, root } from "@dev/util";
import frontmatter from "@/blog/frontmatter";
import cssclasses from "@/const/css/class.map.json";

const isprod = process.argv.includes("--production");

console.log(
  "Compiling Handlebars templates for",
  isprod
    ? "production"
    : "development"
  ,
);

const
  hb = Handlebars.create()
, swcOpt: Options = {
    collapseBooleanAttributes: true,
    collapseWhitespaces: "conservative",
    minifyCss: true,
    minifyJs: true,
    minifyJson: true,
    quotes: false,
    removeComments: true,
    removeRedundantAttributes: "all",
  }
, pagesTracked = getHandlebarsFiles(pagesDir)
;

let data = await (await import("../data/site")).default();

function getBlogTemplateStr() {
  return FS.read.text(resolve(pagesDir, "./blog/template.hbs"));
}

async function compile(
  src: string,
  dataExt: any = {},
): Promise<string | void> {

  if (src) {
    const
      fmData = frontmatter(src)
    , isBlog = fmData?.data && "blog" in fmData.data
    ;

    if (isBlog) {
      hb.registerPartial("blogcontent", fmData.content);
    }

    Object.assign(dataExt, fmData.data ?? {});

    const
      compiled = hb.compile(isBlog ? getBlogTemplateStr() : fmData.content)({
        ...data,
        ...dataExt,
      })
    ;

    const
      minified = await minify(
        isprod
          ? new HTMLRewriter()
            .on("[class]", {
              element(el) {
                el.setAttribute("class",
                  el.getAttribute("class")!
                    .split(" ")
                    .map(n => cssclasses[n])
                    .join(" ")
                  ,
                );
              },
            }).transform(compiled)

          : compiled
        ,
        swcOpt,
      )
    ;

    if (isBlog) {
      hb.unregisterPartial("blogcontent");
    }

    return minified.code;
  }
}

async function compileAll() {
  await import("@/blog/");

  for (const page in pagesTracked) {
    const compiled = await compile(
      FS.read.text(pagesTracked[page]),
      {
        currentPath: pathify(page),
      },
    );
    if (compiled) {
      FS.write.text(
        resolve(root, "./src/pages/", page) + ".html",
        compiled,
      );
    }
  }
}

async function registerHelpers() {
  hb.registerHelper((await import("./helpers")).default);
}

import { enums } from "../const/";

function registerPartials() {
  const partials = getHandlebarsFiles(partialsDir);

  for (const partial in partials) {
    // heavens forgive me
    let src = FS.read.text(partials[partial]);

    for (const n in enums) {
      src = src.replaceAll(n, `${enums[n]}`);
    }

    hb.registerPartial(partial, src);
  }
}

await registerHelpers();
registerPartials();

console.log(
  "Pages:\n",
    getHandlebarsFiles(pagesDir),
  "\nPartials:\n",
    getHandlebarsFiles(partialsDir),
);

if (process.argv.includes("--watch")) {
  const
    logPre = "[handlebars] "
  , watcherOpt: WatchOptionsWithStringEncoding = {
      recursive: true,

      ignore: (filepath) => {
        if (!filepath.endsWith(".hbs"))
          return true;

        return filepath.startsWith("blog/template");
      },

      encoding: "utf8",
    }
  ;


  const watcherPages = watch(pagesDir, watcherOpt);
  watcherPages.addListener("change", async (_, filepath: string) => {
    const
      file = resolve(pagesDir, filepath)
    , fileOutput = filename(file) + ".html"
    , id = filename(filepath)
    ;

    if (FS.exists(file)) {
      console.log(logPre + filepath + " changed, compiling...");

      const compiled = await compile(
        FS.read.text(file),
        {
          currentPath: pathify(filename(filepath)),
        }
      );

      if (compiled) {
        FS.write.text(
          fileOutput,
          compiled,
        );

        pagesTracked[id] = file;

      } else {
        console.log(logPre + `compiling ${filepath} failed, for some reason :/`);
      }

    } else {

      unlink(fileOutput, (err) => {
        if (err) {
          console.log(logPre + "error removing " + filepath + ": \n", err);
        } else {
          console.log(logPre + "removed " + filepath);
          delete pagesTracked[id];
        }
      });

    }
  });


  const watcherPartials = watch(partialsDir, watcherOpt);
  watcherPartials.addListener("change", async (_, filepath: string) => {
    console.log(logPre + `partial ${filepath} changed, recompiling...`);

    if (FS.exists(filepath)) {
      hb.unregisterPartial(basename(filepath, ".hbs"));
    }

    registerPartials();
    await compileAll();
  });


  const watcherHelper = watch(resolve(scriptDir, "helpers.ts"), {
    ...watcherOpt,
    ignore: undefined,
  });
  watcherHelper.addListener("change", async () => {
    console.log(logPre + `helpers changed, recompiling...`);

    await registerHelpers();
  });

  const watcherData = watch(resolve(root, "src/data/"), {
    ...watcherOpt,
    ignore: (filepath) => {
      return !/\.(ts|js|json)/m.test(filepath);
    },
  });
  watcherData.addListener("change", async (_, filepath) => {
    console.log(logPre + `data changed on ${filepath}, recompiling...`);

    data = await (await import("../data/site")).default();
    await registerHelpers();
    registerPartials();
    await compileAll();
  });
}

compileAll();
