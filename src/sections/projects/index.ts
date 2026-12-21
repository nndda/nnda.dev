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
    projEls = section.querySelectorAll(".project-items > li") as NodeListOf<HTMLLIElement>
  , headingIcon = buildSvg(icons["up-right-from-square"], 24, 24)
  ;

  for (let n = projectsData.length; 0 < n--;) {
    const
      data = projectsData[n]
    , el = projEls[n]
    , html = `${[
      ]}<h2 class="project-title">${[

        ]}<a href="${data[__URL__]}" ${data[__URL__].startsWith("https://") ? `target="_blank"` : ""} rel="noopener noreferrer" referrerpolicy="origin">${
            (
              data[__LOGO__] ? `<img width="40" height="40" src="${data[__LOGO__]}">` : ""
            ) + data[__NAME__] + headingIcon
        }</a>${[

      ]}</h2>${[

        ]}<ul class="labels-container nostyle">${
            data[__TAGS__].map((val: string) => {
              return `<li class="label ${val}">${val}</li>`;
            }).join("")
        }</ul>${[

        ]}<p>${data[__DESCRIPTION__]}</p>` + (
        data[__MENU__] ? `<ul class="project-menu nostyle">${
          data[__MENU__].map(item => {
            return "<li>" + (

                item[__TYPE__] === "link"
              ? (
                  `<a href=${item[__URL__]} target="_blank" rel="noopener noreferrer" referrerpolicy="origin" class="${item[__TEXT__] ? "icon-text" : "icon-only"}">` + buildSvg(icons[item[__ICON__]], 24, 24) + (item[__TEXT__] || "") + `</a>`
                )

              : item[__TYPE__] === "word-carousel"
              ? (
                  `<ul class="word-carousel nostyle">` + item[__ITEMS__].map(n => {
                    return `<li class="icon-text">` + n + "</li>";
                  }).join("") + "</ul>"
                )

              : ""
            ) + "</li>";
          }).join("")
        }</ul>` : ""
       )
      ;

    el.setAttribute("data-name", data[__ID__] ?? data[__NAME__]);
    el.innerHTML = html;

  }

  for (const el of projEls) {
    setTimeout(() => {
      el.classList.add("loaded");
    }, 150 + Math.random() * 320);
  }

  textScrambler(
    section.querySelector(".jp") as HTMLElement,
    "プロジェクト",
    "PROJECTS",
  );
}
