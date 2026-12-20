import { basename, dirname, join, relative, resolve } from "path";
import { FS, root } from "@dev/util";
import { pagesDir, pathify } from "@/views/utils";
import frontmatter from "./frontmatter";

interface RuntimeBlogData {
  title: string,
  desc: string,
  date: string,
  href: string,
  tags: string[],
}

const runtimeBlogData: RuntimeBlogData[] = [];

for (const path of
  Array.from((new Bun.Glob("blog/**/*/index.hbs")).scanSync(
    {
      cwd:resolve(root, "src/pages"),
      absolute: true,
      onlyFiles: true,
    },
  ))
) {
  const {
    title, desc, date, tags,
  } = frontmatter(FS.read.text(path)).data.blog as RuntimeBlogData;

  runtimeBlogData.push({
    title,
    desc,
    date: Intl.DateTimeFormat("en", { dateStyle: "medium", }).format(new Date(date)),
    tags: tags.slice(0, 2),
    href: pathify(relative(pagesDir, join(dirname(path), basename(path, ".hbs")))).pop()!.href,
  });
}

runtimeBlogData.sort((a: RuntimeBlogData, b: RuntimeBlogData): number => {
  return new Date(a.date).getTime() -
         new Date(b.date).getTime();
});

FS.write.text(
  resolve(import.meta.dir, "data.json"),
  JSON.stringify(runtimeBlogData),
);
