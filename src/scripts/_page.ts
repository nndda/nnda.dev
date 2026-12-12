import { importLazySections, initIcons, loadCSS } from "./runtime";

// const d = document;

(await import("./main")).default(document);
// import init from "./main";
// init(d);

import styleFooter from "@/sections/footer/index.lazy.scss?url";

importLazySections({

  "footer": [
    () => import("@/sections/footer/"),
    styleFooter,
  ],

});

if (window.location.pathname.startsWith("/blog/")) {
  initIcons(
    "global-links",
    (await import("./build/icons/global-links")).default,
  );
}
