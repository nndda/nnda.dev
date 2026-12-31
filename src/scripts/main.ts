import { initIcons, observe } from "@runtime";

export default function (d: Document) {

  // --------------------------------------------------------------------------

  const
    headerEl = d.getElementById("header")
  ;

  if (headerEl) {
    let backTopNotLoaded = true;

    const
      headerClasses = headerEl.classList
    , headerCollapseEl = d.querySelector(_CSS[".header-collapse"])
    ;

    if (headerCollapseEl) {
      observe(entry => {

        const active = entry.intersectionRatio <= 0;

        headerClasses.toggle(_CSS["active"], active);

        if (backTopNotLoaded) {
          import("./components/back-to-top")
            .then(({ default: init }) => {
              init(d, headerEl);
            })
          ;

          backTopNotLoaded = false;
        }

      })(headerCollapseEl);
    }

    // --------------------------------------------------------------------------

    const resizeObserver = new ResizeObserver(entries => {
      for (const entry of entries) {
        if (entry.contentRect.width <= 700) {

          import("./components/mobile-navbar")
            .then(({ default: init }) => {
              init(d, headerEl);
            })
          ;

          resizeObserver.disconnect();
        };
      }
    });

    resizeObserver.observe(headerEl);
  }

  // --------------------------------------------------------------------------

  import("./build/icons/global")
    .then(({ default: icons }) => initIcons(icons))
  ;

  if (d.querySelector("input")) {
    import("./input")
      .then(({ default: initInput }) => {
        initInput(d);
      })
    ;
  }

  // --------------------------------------------------------------------------

  const passiveOnce = {
    once: true,
    passive: true,
  };

  for (const img of d.querySelectorAll("img" + _CSS[".not-loaded"]) as NodeListOf<HTMLImageElement>) {

    function loadClass() {
      img.classList.remove(_CSS[".not-loaded"]);
    }

    if (img.complete) {

      loadClass();

    } else {

      img.addEventListener("load", loadClass, passiveOnce);

    }
  }

}
