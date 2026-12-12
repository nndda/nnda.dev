import { importLazy, initIcons, loadCSS } from "@runtime";

const d = document;

(await import("./main")).default(d);
// import init from "./main";
// init(d);

import icons from "./build/icons/home";
initIcons("home", icons);

const
  illustContStyle = (d.querySelector(".illust-cont > img") as HTMLElement).style
, passiveEvOpt: AddEventListenerOptions = { passive: true, }
;

let scrollRatio = 0
,   windowHeight = 0
;

function scrollTransform() {
  illustContStyle.translate = `0 -${scrollRatio * 230}px`;
}

function resizeEv() {
  windowHeight = innerHeight;
}

function scrollEv() {
  scrollRatio = scrollY / windowHeight;

  if (scrollRatio <= 1) {
    requestAnimationFrame(scrollTransform);
  }
}

resizeEv();
scrollEv();

addEventListener("resize", resizeEv, passiveEvOpt);
addEventListener("scroll", scrollEv, passiveEvOpt);

// import styleOverview from "../styles/sections/_overview.lazy.scss?url";
//
// importLazy(
//   d.getElementById("overview")!,
//   "25px",
//   () => import("./sections/overview"),
//   () => loadCSS(styleOverview),
// );


import styleBlog from "@/sections/blog/index.lazy.scss?url";

importLazy(
  d.getElementById("blog")!,
  "200px",
  () => import("@/sections/blog/"),
  () => loadCSS(styleBlog),
);


import styleProjects from "@/sections/projects/index.lazy.scss?url";

importLazy(
  d.getElementById("projects")!,
  "180px",
  () => import("@/sections/projects/"),
  () => loadCSS(styleProjects),
);


import styleIllustrations from "@/sections/illustrations/index.lazy.scss?url";

importLazy(
  d.getElementById("illustrations")!,
  "200px",
  () => import("@/sections/illustrations/"),
  () => loadCSS(styleIllustrations),
);


import styleLinks from "@/sections/links/index.lazy.scss?url";

importLazy(
  d.getElementById("links")!,
  "200px",
  () => import("@/sections/links/"),
  () => loadCSS(styleLinks),
);


const
  sections: Record<string, {
    el: HTMLElement,
    on: Function,
    off: Function,
  }> = {}

, active = "active"
, navbarEl = d.getElementById("navbar")!
;

for (const id of [
  "projects",
  "illustrations",
  "links",
]) {
  const
    a = navbarEl.querySelector(`a[href="/#${id}"]`)!.classList
  , el = d.getElementById(id)!
  ;

  sections[id] = {
    el,

    on: () => a.add(active),
    off: () => a.remove(active),
  };
}

const
  scrollspyObserver = new IntersectionObserver(entries => {
    for (const entry of entries) {
      const section = sections[entry.target.id];

      if (entry.isIntersecting) {
        section.on();
      } else {
        section.off();
      }
    }
  }, {
    rootMargin: "-40% 0% -60% 0%",
  })
;

for (const id in sections) {
  scrollspyObserver.observe(sections[id].el);
}
