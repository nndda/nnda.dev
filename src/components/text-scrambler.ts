/*

  Copyright (c) 2026 by nnda

  Fork of an original work Text Scramble Effect (https://codepen.io/soulwire/pen/mEMPrK):

  Copyright (c) 2026 by Justin Windle

  Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

  The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

  THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

*/

import { observe } from "@/scripts/runtime";

const
  chars = "■□◆◇●○▲△▶▷▼▽◀◁" as const
;

export default function (
  el: HTMLElement,
  ...phrases: string[]
) {

  let resolve: (() => void) = () => {}
  ,   counter = 0
  ,   frame = 0
  ,   frameRequest = 0
  ,   complete = 0
  ,   timer: any
  ,   paused: boolean = false
  ;

  const

    queue: [
      from: string,
      to: string,
      start: number,
      end: number,

      char?: string,
    ][] = []

  , output: string[] = []

  ;

  function update(): void {

    if (!paused) {

      complete = 0;
      output.length = queue.length;

      for (
        let i = 0;
        i < output.length;
        i++
      ) {

        const [ from, to, start, end, char ] = queue[i];

        if (frame >= end) {

          complete++;
          output[i] = to;

        } else if (frame >= start) {

          output[i] = "<b>" + (
            (!char || Math.random() < 0.26)
              ? chars[
                  Math.floor( Math.random() * chars.length)
                ]
              : char
          ) + "</b>";

        } else {

          output[i] = from;

        }
      }

      setTimeout(() => {

      el.innerHTML = output.join("");

      if (complete === queue.length) {

        resolve();

      } else {

        frameRequest = requestAnimationFrame(update);
        frame++;

      }

    }, Math.random() * 90 + 50 );

    }
  }

  function setText(newText: string): Promise<void> {

    const
      oldText = el.innerText
    ;

    queue.length = Math.max( oldText.length, newText.length );

    for (
      let i = 0;
      i < queue.length;
      i++
    ) {

      const
        start = Math.floor( Math.random() * 5 )
      ;

      queue[i] = [
        oldText[i] || "",
        newText[i] || "",
        start,
        start + Math.floor( Math.random() * 12 ),
      ];
    }

    cancelAnimationFrame(frameRequest);

    frame = 0;

    update();

    return new Promise<void>(resolveFn => resolve = resolveFn);
  }

  function run(): void {
    setText(phrases[counter]).then(() => {
      timer = setTimeout(run, Math.random() * 1500 + 1600);
    });

    counter = (counter + 1) % phrases.length;
  }

  observe(entry => {

    paused = !entry.isIntersecting;
    // el.setAttribute("data-paused", `${paused}`);

    if (paused) {

      clearTimeout(timer);

    } else {

      run();

    }

  })(el);

  run();
}
