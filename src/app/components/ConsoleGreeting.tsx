'use client';

import { useEffect } from 'react';

// A little hello for anyone who opens the browser's developer console.
// Type ete.help() in the console to see the "hidden" commands.

const GOLD = '#c9a96e';
const SOFT = '#8f8a85'; // mid grey: readable in light and dark DevTools themes
const MONO = 'font-family: ui-monospace, SFMono-Regular, Menlo, monospace;';

const runOfShow = [
  ['3:00', 'Getting ready'],
  ['5:00', 'Ceremony'],
  ['5:45', 'Cocktail hour'],
  ['7:00', 'Dinner & toasts'],
  ['8:30', 'Dance floor'],
  ['11:00', 'Grand exit'],
];

declare global {
  interface Window {
    ete?: Record<string, () => void>;
    __eteGreeted?: boolean;
  }
}

export function ConsoleGreeting() {
  useEffect(() => {
    // Strict Mode runs effects twice in development; greet only once.
    if (window.__eteGreeted) return;
    window.__eteGreeted = true;

    const timeline = runOfShow
      .map(([time, item]) => `${time.padStart(5)}  ${item.padEnd(20, '.')} ✓`)
      .join('\n');

    console.log(
      '%cElizabeth Treimanis Events',
      `color:${GOLD};font-size:22px;font-weight:300;letter-spacing:0.08em;font-family:Raleway,system-ui,sans-serif;padding:8px 0 2px;`
    );
    console.log(
      '%cPeeking behind the scenes? Very wedding-planner of you.',
      `font-size:13px;font-style:italic;`
    );
    console.log(
      `%cToday's run of show\n%c${timeline}\n${'  now'.padStart(5)}  ${'Inspecting the code'.padEnd(20, '.')} ← you are here`,
      `color:${SOFT};font-size:11px;text-transform:uppercase;letter-spacing:0.12em;`,
      `font-size:12px;line-height:1.6;${MONO}`
    );
    console.log(
      '%cPlanning a wedding? hello@elizabethtreimanisevents.com\n%cPsst: type ete.help() for the coordinator’s secret stash.',
      `font-size:12px;`,
      `color:${GOLD};font-size:12px;`
    );

    window.ete = {
      help() {
        console.log(
          '%cete.emergencyKit()  %cwhat we never leave home without\n%cete.toast()         %craise a glass\n%cete.planMyWedding() %cskip to the good part',
          `color:${GOLD};${MONO}`, `color:${SOFT};`,
          `color:${GOLD};${MONO}`, `color:${SOFT};`,
          `color:${GOLD};${MONO}`, `color:${SOFT};`
        );
      },
      emergencyKit() {
        const kit = [
          'Safety pins (many)',
          'Stain remover pen',
          'Fashion tape',
          'Needle & thread in white, ivory and black',
          'Mints',
          'Phone charger',
          'Bobby pins',
          'Blister bandages',
          'Tissues for the vows',
          'A very calm voice',
        ];
        console.log(
          `%cDay-of emergency kit\n%c${kit.map((item) => `  ✦ ${item}`).join('\n')}`,
          `color:${GOLD};font-size:13px;letter-spacing:0.06em;`,
          `line-height:1.6;`
        );
      },
      toast() {
        console.log(
          '%c🥂  To love, laughter, and a timeline that runs five minutes early.',
          `font-size:14px;`
        );
      },
      planMyWedding() {
        console.log('%cRight this way…', `color:${GOLD};font-size:13px;`);
        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
        document.getElementById('name')?.focus({ preventScroll: true });
      },
    };
  }, []);

  return null;
}
