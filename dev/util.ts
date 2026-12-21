import { resolve, basename, dirname } from "path";
import fs from "fs";

export const
  root = resolve(dirname(import.meta.file))
, rootSrc = resolve(root, "./src/")

, Path = {

    abs( ...paths: string[] ) {
      return resolve(root, ...paths);
    },

    createRelative(base: string) {
      return function (path: string) {
        return resolve(base, path);
      };
    }

  },

  FS = {

    mkdir(path: string) {
      fs.mkdirSync(path, {recursive: true});
    },

    exists(path: string) {
      return fs.existsSync(path);
    },

    rm(path: string) {
      if (FS.exists(path)) {
        fs.rmSync(path);
      }
    },

    ls(path: string) {
      return fs.readdirSync(path);
    },

    mv(from: string, to: string) {
      if (fs.lstatSync(from).isDirectory()) {
        const pathTarget = resolve(to, basename(from));

        fs.readdirSync(from).forEach(srcPath => {
          FS.mv(resolve(from, srcPath), pathTarget);
        });

      } else {
        fs.renameSync(from, resolve(to, basename(from)));
      }
    },

    read: {
      text(path: string) {
        return fs.readFileSync(path, "utf8");
      },

      buffer(path: string) {
        return fs.readFileSync(path)
      }
    },

    write: {
      text(path: string, data: string) {
        if (!fs.existsSync(dirname(path))) {
          fs.mkdirSync(dirname(path), {recursive: true});
        }
        return fs.writeFileSync(path, data, "utf8");
      }
    },

  }

;
