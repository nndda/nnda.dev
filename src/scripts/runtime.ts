// Load and populate lazy-loaded icons
export function initIcons(
  iconSets: Record<string, string[]>,
  element: HTMLElement | Document = document,
) {
  for (const iconEl of element.querySelectorAll("svg[data-i]:not(" + _CSS[".loaded"] + ")")) {
    const
      iconId = iconEl.getAttribute("data-i")
    ;

    if (iconId && iconId in iconSets) {
      const
        [ viewBox, pathD ] = iconSets[iconId]
      ;

      iconEl.role = "img";
      iconEl.ariaHidden = "true";
      iconEl.setAttribute("focusable", "false");
      iconEl.setAttribute("xmlns", "http://www.w3.org/2000/svg");
      iconEl.setAttribute("viewBox", viewBox);
      iconEl.innerHTML = `<path fill="currentColor" d="` + pathD + `"></path>`;

      requestAnimationFrame(() => {
        iconEl.classList.add(_CSS["loaded"]);
      });
    }
  }
};


// Helper function to create intersection observer
export function observe(
    intersectionCb: (
      entry: IntersectionObserverEntry,
      observerObj: IntersectionObserver,
    ) => void,
    rootMargin?: string,
) {
  const
    observer = new IntersectionObserver((entries: IntersectionObserverEntry[]) => {
        for (const entry of entries) {
          intersectionCb(entry, observer);
        }
      },
      {
        root: null,
        threshold: 0,
        rootMargin: rootMargin,
      },
    )
  ;

  return observer.observe.bind(observer);
}

export type SectionInit = (
  d: Document,
  el: HTMLElement,
) => void;

export interface SectionData {
  [id: string]: [
    () => Promise<{ default: SectionInit }>,
    string,
  ],
}

export function importLazySections(sections: SectionData): void {

  const

    lazyObserver = new IntersectionObserver((entries, observer) => {

      if (entries.length === 0) {
        observer.disconnect();
      }

      for (const entry of entries) {
        if (entry.isIntersecting) {
          observer.unobserve(entry.target);

          const [ sectionInit, sectionStylesheetURL ] = sections[entry.target.id];

          // TODO: error handling
          loadCSS(sectionStylesheetURL);
          sectionInit().then(({ default: init }) => init(document, entry.target as HTMLElement));
        }
      }

    }, {
      root: document,
      threshold: 0,
      rootMargin: "200px",
    })
  ;

  for (const id in sections) {
    lazyObserver.observe(document.getElementById(id)!);
  }
}

export function initAnim(
  element: Element,
  rootMargin?: string,
  cb?: () => void,
) {
  const
    animEls = element.querySelectorAll(_CSS[".anim"] + ":not(" + _CSS[".on"] + ")")
  ;

  function animCb(): void {
    for (const animEl of animEls) {
      animEl.classList.add(_CSS["on"]);
    }
  }

  observe(
    (
      entry: IntersectionObserverEntry,
      observerObj: IntersectionObserver,
    ) => {
    if (entry.isIntersecting) {
      if (cb) cb();

      requestAnimationFrame(animCb);

      observerObj.disconnect();
    }
  }, rootMargin )(
    element
  );
};


export function loadCSS(
  url: string,
): Promise<void> {
  return new Promise((
    resolve: () => void,
    reject: () => void,
  ) => {
    const style = document.createElement("link");
    style.href = url;
    style.rel = "stylesheet";
    style.addEventListener("load", resolve);
    style.addEventListener("error", reject);

    document.head.appendChild(style);
  });
}


export function buildSvg(
  [ viewBox, pathD ]: string[],
  width: number,
  height: number,
  classes: string = "",
) {
  return `<svg role="img" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" width="${width}" height="${height}" class="${classes}"><path d="${pathD}"></path></svg>`;
}


export function hydrate(
  el: HTMLElement,
  HTMLContent: string,
) {
  requestAnimationFrame(() => {
    el.innerHTML = HTMLContent;
    el.classList.remove(_CSS["skeleton"]);
    el.classList.add(_CSS["postload-pop"]);

    setTimeout(() => {
      el.classList.remove(_CSS["postload-pop"]);
    }, 500);
  });
}
