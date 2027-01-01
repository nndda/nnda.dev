import { importLazySections, initIcons, loadCSS, type SectionData } from "@runtime";

const
  d = document
, home = d.getElementById("home")!
;

import styleBlog from "@/sections/blog/index.lazy.scss?url";
import styleProjects from "@/sections/projects/index.lazy.scss?url";
import styleIllustrations from "@/sections/illustrations/index.lazy.scss?url";
import styleLinks from "@/sections/links/index.lazy.scss?url";
import styleFooter from "@/sections/footer/index.lazy.scss?url";

const
  sections = {

    blog: [
      () => import("@/sections/blog/"),
      styleBlog,
    ],

    projects: [
      () => import("@/sections/projects/"),
      styleProjects,
    ],

    illustrations: [
      () => import("@/sections/illustrations/"),
      styleIllustrations,
    ],

    links: [
      () => import("@/sections/links/"),
      styleLinks,
    ],

    footer: [
      () => import("@/sections/footer/"),
      styleFooter,
    ],

  } as SectionData

, sectionTarget = document.location.hash.slice(1)
;

if (sectionTarget in sections) {
  const
    [ mod, cssURL ] = sections[sectionTarget]
  , section = d.getElementById(sectionTarget)!
  ;

  scrollTo({
    behavior: "smooth",
    top: section.offsetTop,
  });

  await loadCSS(cssURL);
  const { default: init } = await mod();
  init(d, section);

  delete sections[sectionTarget];

  // if (window.location.search === "?/") {
  //   for (const id in sections) {
  //     if (id !== "footer") {
  //       delete sections[id];
  //       d.getElementById(id)?.remove();
  //     }
  //   }
  // }
}

(await import("./main")).default(d);

import("./build/icons/home").then(({ default: i  }) => {
  initIcons(i, home);
});

import("@/sections/profile/").then(({ default: i }) => {
  i(d, d.getElementById("profile")!);
});

importLazySections(sections);

const
  illustContStyle = (home.querySelector(_CSS[".illust-cont"] + ">img") as HTMLElement).style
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

const
  sectionsScrollspy: Record<string, {
    el: HTMLElement,
    on: Function,
    off: Function,
  }> = {}

, navbarEl = d.getElementById("navbar")!
;

for (const id of [
  "projects",
  "illustrations",
  "links",
]) {
  const
    a = navbarEl.querySelector(`a[href="/#${id}"]`)!.classList
  ;

  sectionsScrollspy[id] = {
    el: d.getElementById(id)!,

    on() { a.add(_CSS["active"]) },
    off() { a.remove(_CSS["active"]) },
  };
}

const
  scrollspyObserver = new IntersectionObserver(entries => {
    for (const entry of entries) {
      const section = sectionsScrollspy[entry.target.id];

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

for (const id in sectionsScrollspy) {
  scrollspyObserver.observe(sectionsScrollspy[id].el);
}
