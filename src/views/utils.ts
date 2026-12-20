import { basename, dirname, join, parse, relative, resolve, sep } from "path";
import { Glob, type GlobScanOptions } from "bun";
import { FS, root } from "@dev/util";

interface PagePath {
  href: string,
  display: string,
}

export const
  hbsGlob = new Glob("**/*.hbs")
, hbsGlobOpt: GlobScanOptions = {
    absolute: true,
    onlyFiles: true,
  }
, scriptDir = import.meta.dir

, pagesDir = resolve(root, "./src/pages/")
, partialsDir = resolve(root, "./src/sections/")
;

export function filename(path: string): string {
  return join(dirname(path), parse(path).name);
}

export function pathify(path: string) {
  const
    isIndex = path.endsWith("index")
  , htmlOrNah = isIndex ? "" : ".html"
  ;

  return (isIndex ? path.replace(/index$/, htmlOrNah) : path)
    .split("/")
    .filter(n => n)
    .map((pathPart, i, a) => {
      const
        pathRel = path
          .split(sep)
          .splice(0, i + 1)
          .join(sep)

      , present = ( a.length - 1 === i ) || FS.exists(resolve(
          pagesDir,
          pathRel + (
            isIndex
              ? sep + "index.html"
              : ".html"
          ),
        ))
      ;

      return {

        display: pathPart,

        ... ( present ? {
          href: "/" + pathRel + (
            isIndex
              ? "/"
              : ".html"
          )
        } : {} ),

      } as PagePath;
    });
  ;
}

export function getHandlebarsFiles(path: string) {
  return Array
    .from(hbsGlob.scanSync({
      ...hbsGlobOpt,
      cwd: path,
    }))
    .reduce((prev, filepath) => {
      const id = filename(relative(path, filepath));

      if (id === "blog/template") {
        return prev;
      }

      return {
        ...prev,
        [
          filename(relative(
            path,
            basename(filepath).endsWith("layout.hbs")
              ? dirname(filepath)
              : filepath
          ))
        ]: filepath,
      };
    }, {} as Record<string, string>)
  ;
}
