import { readFileSync } from "fs";
import { join } from "path";
import { FS, Path } from "@dev/util";
import Handlebars from "handlebars";
import { imageSize } from "image-size";
import blogComponents from "@/blog/components";
import data from "@/data/site";

const { title: titleDefault } = await data();

export default {

  ...blogComponents,

  icon(name: string, width?: number, height?: number) {
    return new Handlebars.SafeString(`
      <svg
        data-i="${name}"
        ${ width
          ? ""
          : `width="${width}" height="${ height ? height : width }"`
        }
      ></svg>
    `);
  },

  meta(name: string, content: string) {
    return new Handlebars.SafeString(`
      <meta name="${name}" content="${content}">
    `);
  },

  preloadFont(file: string) {
    return new Handlebars.SafeString(`
      <link
        rel="preload"
        href="${file}"
        as="font"
        type="font/woff2"
        crossorigin="anonymous"
      >
    `);
  },

  stylesheet(file: string, media?: string) {
    return new Handlebars.SafeString(`
      <link
        rel="stylesheet"
        type="text/css"
        href="${file}"
        ${media ? `media="${media}"` : ``}
      >
    `);
  },

  script(file: string, defer?: boolean) {
    return new Handlebars.SafeString(`
      <script
        type="module"
        src="${file}"
        ${defer ? `defer=""` : ""}
      ></script>
    `);
  },

  title(title: string = titleDefault) {
    return new Handlebars.SafeString(`
      <title>${title}</title>
    `);
      // <meta property="og:title" content="${title}">
  },

  desc(desc: string) {
    return new Handlebars.SafeString(`
      <meta name="description" content="${desc}">
    `);
      // <meta property="og:description" content="${desc}">
  },

  imgSize(src: string) {
    const srcAbs: string = Path.abs(join("./src/", src));

    if (!FS.exists(srcAbs)) throw Error(`Image ${srcAbs} doesn't exists`);

    const { width, height } = imageSize(readFileSync(srcAbs));

    return new Handlebars.SafeString(`
      width="${width}" height="${height}"
    `)
  },

  img(src: string, alt: string = "") {
    const srcAbs: string = Path.abs(join("./src/pages/", src));

    if (!FS.exists(srcAbs)) throw Error(`Image ${srcAbs} doesn't exists`);

    const { width, height } = imageSize(readFileSync(srcAbs));

    return new Handlebars.SafeString(`
      <img src="${src}" width="${width}" height="${height}" loading="lazy" alt="${alt}">
    `);
  },

  // bruh
  lt(val: any, num: number) {
    return val < num;
  },
}
