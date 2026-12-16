import { initAnim, initIcons } from "@runtime";

const
  section = document.getElementById("profile")!
, timezoneClock = document.getElementById("clock-timezone")!
, timezoneOpt: Intl.DateTimeFormatOptions = {
    timeZone: timezoneClock.getAttribute("data-timezone")!,
    hour12: false,
  }
;

import icons from "@/scripts/build/icons/profile";
initIcons(icons, section);

function updateClock() {
  timezoneClock.textContent = new Date().toLocaleTimeString("en-US", timezoneOpt);
}

updateClock();
setInterval(updateClock, 1e3);

initAnim(
  document.getElementById("profile")!,
  window.matchMedia("media (width >= 700px) and (height >= 920px)").matches ? "-210px 0px" : "0px 0px",
);
