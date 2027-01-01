import { initAnim, initIcons } from "@runtime";
import icons from "@/scripts/build/icons/profile";

export default function (d: Document, section: HTMLElement) {
  const
    timezoneClock = d.getElementById("clock-timezone")!
  , timezoneOpt: Intl.DateTimeFormatOptions = {
      timeZone: timezoneClock.getAttribute("data-timezone")!,
      hour12: false,
    }
  ;

  initIcons(icons, section);

  function updateClock() {
    timezoneClock.textContent = new Date().toLocaleTimeString("en-US", timezoneOpt);
  }

  updateClock();
  setInterval(updateClock, 1e3);

  initAnim(
    section,
    window.matchMedia("media (width >= 700px) and (height >= 920px)").matches ? "-210px 0px" : "0px 0px",
  );
}
