import { buildSvg } from "@runtime";
import projectsData from "@/data/site-projects";
import textScrambler from "@/components/text-scrambler";

const icons = (await import("@/scripts/build/icons/projects")).default;

export interface ProjectItem {
  [__NAME__]: string,
  [__ID__]?: string,
  [__LOGO__]?: string,
  [__URL__]: string,
  [__DESCRIPTION__]: string,
  [__TAGS__]: string[],
  [__CATEGORY__]?: string,
  [__PLATFORM__]?: string,
  [__CLASSES__]?: string,
  [__XTRAHTML__]?: string,

  [__MENU__]?: (
    ProjectMenuItemLink |
    ProjectMenuWordCarousel
  )[],
}

export interface ProjectMenuItemLink {
  [__TYPE__]: "link",
  [__ICON__]: string,
  [__URL__]: string,
  [__TEXT__]: string,
}

export interface ProjectMenuWordCarousel {
  [__TYPE__]: "word-carousel",
  [__ITEMS__]: string[],
}

export default function (_d: Document, section: HTMLElement) {

  const
    projEls = section.querySelectorAll(_CSS[".project-items"] + ">li") as NodeListOf<HTMLLIElement>
  , headingIcon = buildSvg(icons["up-right-from-square"], 24, 24)
  ;

  for (let n = projectsData.length; 0 < n--;) {
    const
      data = projectsData[n]
    , el = projEls[n]
    , html = `${[
      ]}<h2 class="${_CSS["project-title"]}">${[

        ]}<a href="${data[__URL__]}" ${
          data[__URL__].startsWith("https://")
            ? `target="_blank"`
            : ""
        } rel="noopener noreferrer" referrerpolicy="origin">${
            (
              data[__LOGO__] ? `<img width="40" height="40" src="${data[__LOGO__]}">` : ""
            ) + data[__NAME__] + headingIcon
        }</a>${[

      ]}</h2>${[

        ]}<ul class="${_CSS["labels-container"]}">${
            data[__TAGS__].map((val: string) => {
              return `<li class="${_CSS["label"]} ${val}">${val}</li>`;
            }).join("")
        }</ul>${[

        ]}<p>${data[__DESCRIPTION__]}</p>` + (
        data[__MENU__] ? `<ul class="${_CSS["project-menu"]}">${
          data[__MENU__].map(item => {
            return "<li>" + (

                item[__TYPE__] === "link"
              ? (
                  `<a href=${item[__URL__]} target="_blank" rel="noopener noreferrer" referrerpolicy="origin" class="${item[__TEXT__] ? _CSS["icon-text"] : _CSS["icon-only"]}">` + buildSvg(icons[item[__ICON__]], 24, 24) + (item[__TEXT__] || "") + `</a>`
                )

              : item[__TYPE__] === "word-carousel"
              ? (
                  `<ul class="${_CSS["word-carousel"]}">` + item[__ITEMS__].map(n => {
                    return `<li class="${_CSS["icon-text"]}">` + n + "</li>";
                  }).join("") + "</ul>"
                )

              : ""

            ) + "</li>";
          }).join("")
        }</ul>` : ""
       )
      ;

    el.innerHTML = html;

  }

  for (const el of projEls) {
    setTimeout(() => {
      el.classList.add(_CSS["loaded"]);
    }, 150 + Math.random() * 320);
  }

  textScrambler(
    section.querySelector(_CSS[".jp"]) as HTMLElement,
    "プロジェクト",
    "PROJECTS",
  );
}
