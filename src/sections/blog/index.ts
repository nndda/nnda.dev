export default function (_d: Document, section: HTMLElement) {
  import("@/blog/data.json").then(({ default: blogs, }) => {
    for (const blogItem of section.querySelectorAll("li")) {
      const { title, desc, date, tags, href } = blogs.pop()!;

      blogItem.innerHTML = `${[
        ]}<h2><a href="${href}">${title}</a></h2>${[
        ]}<p>${desc}</p>${[
        ]}<ul class="${_CSS["tags"]}">${tags.map(tag => `<li class="${_CSS["label"]}">`+ tag + `</li>`).join("")}</ul>${[
        ]}<time>${date}</time>${[
      ]}`;
    }
  });
}
