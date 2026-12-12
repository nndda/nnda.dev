import { importLazySections, initIcons, loadCSS } from "@runtime";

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

import styleBlog from "@/sections/blog/index.lazy.scss?url";
import styleProjects from "@/sections/projects/index.lazy.scss?url";
import styleIllustrations from "@/sections/illustrations/index.lazy.scss?url";
import styleLinks from "@/sections/links/index.lazy.scss?url";
import styleFooter from "@/sections/footer/index.lazy.scss?url";

importLazySections({

  "blog": [
    () => import("@/sections/blog/"),
    styleBlog,
  ],

  "projects": [
    () => import("@/sections/projects/"),
    styleProjects,
  ],

  "illustrations": [
    () => import("@/sections/illustrations/"),
    styleIllustrations,
  ],

  "links": [
    () => import("@/sections/links/"),
    styleLinks,
  ],

  "footer": [
    () => import("@/sections/footer/"),
    styleFooter,
  ],

});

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
