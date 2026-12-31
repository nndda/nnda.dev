import textScrambler from "@/components/text-scrambler";
import illustrationsHomeData from "@/data/illustrations/out/home";

export interface IllustrationItem {
  [__TITLE__]: string,
  [__CHR__]: string[],
  [__SRC__]: string,
  [__W__]: number,
  [__H__]: number,
}

export interface IllustrationGallery {
  [__TYPE__]:
    typeof __LANDSCAPE__
  | typeof __PORTRAIT__
  ,
  [__ITEMS__]: IllustrationItem[],
}

export default function (_d: Document, section: HTMLElement) {

  const
    imgEls = section.querySelectorAll("figure img") as NodeListOf<HTMLImageElement>
  ;

  for (let n = imgEls.length; 0 < n--;) {
    imgEls[n].addEventListener("load", () => {
      imgEls[n].classList.add(_CSS["loaded"]);
    }, {
      once: true,
      passive: true,
    });

    setTimeout(() => {
      requestAnimationFrame(() => {
        imgEls[n].src = illustrationsHomeData[n];
      });
    }, Math.random() * 560);
  }

  textScrambler(
    section.querySelector(_CSS[".jp"]) as HTMLElement,
    "イラスト",
    "ILLUSTRATIONS",
  );
}
