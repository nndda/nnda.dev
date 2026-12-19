import { importLazySections, initIcons } from "./runtime";

// const d = document;

(await import("./main")).default(document);

import styleFooter from "@/sections/footer/index.lazy.scss?url";

importLazySections({

  "footer": [
    () => import("@/sections/footer/"),
    styleFooter,
  ],

});

if (window.location.pathname.startsWith("/blog/")) {
  initIcons(
    (await import("./build/icons/global-links")).default,
  );
}
