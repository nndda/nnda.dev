import { buildSvg, hydrate } from "@runtime";
import textScrambler from "@/components/text-scrambler";

import linksData from "@/data/site-links";
import icons from "@/scripts/build/icons/links";

// TODO: some of these are redundant, unused data at runtime :/
export interface LinkGroup {
  [__GROUP__]:string,
  [__DESCRIPTION__]:string,
  [__LINKS__]:LinkGroupItem[],
  [__ICON__]?:string,
}

export interface LinkGroupItem {
  [__NAME__]:string,
  [__URL__]:string,
  [__USERNAME__]:string,
  [__ICON__]?:keyof typeof icons,
  [__MAIN__]?:true,
  [__INACTIVE__]?:true,
}

export default function (_d: Document, section: HTMLElement) {

  const
    linkItems = section.querySelectorAll(_CSS[".link-item"]) as NodeListOf<HTMLElement>
  , linksHTMLStr: string[] = []
  , iconSkull = buildSvg(icons["skull"], 24, 24, _CSS["inactive"])
  , iconLinks = buildSvg(icons["links"], 19, 19, _CSS["links"])
  ;

  let n = 0;

  // is it really is more performant???????????
  linksHTMLStr.length = linkItems.length;

  for (const data of linksData) {
    const links = data[__LINKS__];

    for (const link of links) {

      linkItems[n].setAttribute("data-link-name", link[__NAME__]);

      linksHTMLStr[n++] = `${[

        ]}<a href="https://${ link[__URL__] }" target="_blank" rel="me nofollow noopener noreferrer" referrerpolicy="no-referrer">${
            link[__ICON__]
              ? link[__ICON__] in icons
                ? buildSvg(icons[link[__ICON__]], 19, 19, _CSS["links"])
                : `<img src="${link[__ICON__]}" alt="" width="19" height="19">`
              : iconLinks
          }${[

          ]}<b>${[

            ]}${ link[__NAME__] }<br>${[

            ]}<code>${[
              ]}${ link[__USERNAME__] }${[
            ]}</code>${[

          ]}</b>${[

          ]}${ link[__INACTIVE__] ? iconSkull : "" }${[

        ]}</a>${[

      ]}`;
    }
  }

  setTimeout(() => {
    for (let i = 0; i < linkItems.length; i++) {
      setTimeout(() => {
        hydrate(linkItems[i], linksHTMLStr[i]);
      }, Math.random() * 450);
    }
  }, 500);

  textScrambler(
    section.querySelector(_CSS[".jp"]) as HTMLElement,
    "リンクス",
    "LINKS",
  );
}
