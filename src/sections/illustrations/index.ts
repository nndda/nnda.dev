import textScrambler from "@/components/text-scrambler";
import illustrationsHomeData from "@/data/illustrations/out/home";

export interface IllustrationItem {
  title: string,
  chr: string[],
  src: string,
  w: number,
  h: number,
}

export interface IllustrationGallery {
  type: "landscape" | "portrait",
  items: IllustrationItem[],
}

export default function (_d: Document, section: HTMLElement) {

  const
    imgEls = section.querySelectorAll("figure img") as NodeListOf<HTMLImageElement>
  ;

  for (let n = imgEls.length; 0 < n--;) {
    imgEls[n].addEventListener("load", () => {
      imgEls[n].classList.add("loaded");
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
    section.querySelector(".jp") as HTMLElement,
    "イラスト",
    "ILLUSTRATIONS",
  );
}
