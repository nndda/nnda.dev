import type { Plugin } from "postcss";
import type { Config } from "postcss-load-config";
import autoprefixer from "autoprefixer";
import cssnano from "cssnano";
import cssnanoAdvanced from "cssnano/presets/advanced";
import selectorparser from "postcss-selector-parser";
import cssclasses from "./src/const/css/class.map.json";

console.log(".postcssrc.ts loaded for", process.env.NODE_ENV);

export default {
  plugins: [
    ... (process.env.NODE_ENV === "production" ? [

      await( async () => {

        return <Plugin>{
          postcssPlugin: "ident-mangler",

          Rule(rule, _helper) {
            rule.selector = selectorparser(root => {
              return root.walkClasses(cssclass => {
                cssclass.value = cssclasses[cssclass.value as keyof typeof cssclasses];
              });
            }, {
              lossless: false,
              updateSelector: true,
            }).processSync(rule.selector);
          },
        };

      })(),

      autoprefixer(),
      cssnano({preset: cssnanoAdvanced}),

    ] : [] ),
  ],
} satisfies Config;
