'use client';

import {
  useEffect,
  useRef,
  useState,
} from 'react';
import { toast } from 'sonner';

// Easter egg: click the hero title three times in a row for a grand exit of
// ribbons and petals, like the ribbon wands in the hero photo.
// Animations use the Web Animations API (element.animate) rather than CSS
// keyframes so they behave the same in Safari, Chrome and Firefox.

const CLICK_GAP_MS = 600; // max time between clicks to count as "in a row"
const PIECE_COUNT = 60;
const COLORS =
  [
    '#c9a96e',
    '#e8d5b0',
    '#ffffff',
    '#f4d6d6',
    '#e9b8b8',
    '#faf7f0',
  ];

type Piece =
  {
    id: number;
    kind:
      | 'petal'
      | 'ribbon';
    left: number; // % across the hero
    size: number; // px
    color: string;
    delay: number; // ms
    duration: number; // ms
    drift: number; // px sideways over the fall
    spin: number; // deg
    sway: number; // ms per sway
  };

function makeShower(): Piece[] {
  return Array.from(
    {
      length:
        PIECE_COUNT,
    },
    (
      _,
      id
    ) => {
      const kind =
        Math.random() <
        0.55
          ? 'petal'
          : 'ribbon';
      return {
        id,
        kind,
        left:
          Math.random() *
          100,
        size:
          kind ===
          'petal'
            ? 11 +
              Math.random() *
                8
            : 24 +
              Math.random() *
                18,
        color:
          COLORS[
            Math.floor(
              Math.random() *
                COLORS.length
            )
          ],
        delay:
          Math.random() *
          1400,
        duration:
          3200 +
          Math.random() *
            2000,
        drift:
          (Math.random() -
            0.5) *
          220,
        spin:
          (Math.random() <
          0.5
            ? -1
            : 1) *
          (180 +
            Math.random() *
              540),
        sway:
          900 +
          Math.random() *
            900,
      };
    }
  );
}

export function HeroTitle() {
  const clicks =
    useRef<
      number[]
    >([]);
  const titleRef =
    useRef<HTMLHeadingElement>(
      null
    );
  const layerRef =
    useRef<HTMLDivElement>(
      null
    );
  const [
    pieces,
    setPieces,
  ] =
    useState<
      Piece[]
    >([]);

  // Start the animations once the pieces are on screen; clear them when done.
  useEffect(() => {
    const layer =
      layerRef.current;
    if (
      !layer ||
      pieces.length ===
        0
    )
      return;

    const fallDistance =
      layer.clientHeight +
      80;
    const animations =
      pieces.flatMap(
        (
          p,
          i
        ) => {
          const faller =
            layer
              .children[
              i
            ] as
              | HTMLElement
              | undefined;
          const shape =
            faller?.firstElementChild as
              | HTMLElement
              | null
              | undefined;
          if (
            !faller ||
            !shape
          )
            return [];
          return [
            faller.animate(
              [
                {
                  transform:
                    'translate3d(0, -40px, 0) rotate(0deg)',
                  opacity: 0,
                },
                {
                  opacity: 1,
                  offset: 0.08,
                },
                {
                  transform: `translate3d(${p.drift}px, ${fallDistance}px, 0) rotate(${p.spin}deg)`,
                  opacity: 0.9,
                },
              ],
              {
                duration:
                  p.duration,
                delay:
                  p.delay,
                easing:
                  'cubic-bezier(0.3, 0.2, 0.6, 1)',
                fill: 'both',
              }
            ),
            shape.animate(
              [
                {
                  transform:
                    'translateX(-14px) rotate(-14deg)',
                },
                {
                  transform:
                    'translateX(14px) rotate(14deg)',
                },
              ],
              {
                duration:
                  p.sway,
                iterations:
                  Infinity,
                direction:
                  'alternate',
                easing:
                  'ease-in-out',
              }
            ),
          ];
        }
      );

    const longest =
      Math.max(
        ...pieces.map(
          (
            p
          ) =>
            p.delay +
            p.duration
        )
      );
    const done =
      setTimeout(
        () =>
          setPieces(
            []
          ),
        longest +
          100
      );
    return () => {
      clearTimeout(
        done
      );
      animations.forEach(
        (
          a
        ) =>
          a.cancel()
      );
    };
  }, [
    pieces,
  ]);

  function handleClick() {
    const now =
      Date.now();
    const last =
      clicks
        .current[
        clicks
          .current
          .length -
          1
      ];
    clicks.current =
      last !==
        undefined &&
      now -
        last <=
        CLICK_GAP_MS
        ? [
            ...clicks.current,
            now,
          ]
        : [
            now,
          ];
    if (
      clicks
        .current
        .length <
      3
    )
      return;
    clicks.current =
      [];

    toast(
      'Ribbon wands up! 🎉',
      {
        description:
          'Every grand exit deserves a little confetti.',
      }
    );

    const reduceMotion =
      window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;
    if (
      reduceMotion
    )
      return;

    titleRef.current?.animate(
      [
        {
          textShadow:
            '0 0 0 rgba(201, 169, 110, 0)',
        },
        {
          textShadow:
            '0 0 18px rgba(201, 169, 110, 0.95), 0 0 2px rgba(255, 255, 255, 0.9)',
        },
        {
          textShadow:
            '0 0 0 rgba(201, 169, 110, 0)',
        },
      ],
      {
        duration: 1200,
        iterations: 3,
        easing:
          'ease-in-out',
      }
    );
    setPieces(
      makeShower()
    );
  }

  return (
    <>
      <h1
        ref={
          titleRef
        }
        onClick={
          handleClick
        }
        className="text-4xl md:text-6xl font-normal mb-3 select-none"
      >
        Elizabeth
        Treimanis
        Events
      </h1>
      {pieces.length >
        0 && (
        <div
          ref={
            layerRef
          }
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          {pieces.map(
            (
              p
            ) => (
              <span
                key={
                  p.id
                }
                className="absolute top-0 block"
                style={{
                  left: `${p.left}%`,
                  opacity: 0,
                  willChange:
                    'transform',
                }}
              >
                <span
                  className="block"
                  style={{
                    width:
                      p.kind ===
                      'petal'
                        ? p.size
                        : 4,
                    height:
                      p.kind ===
                      'petal'
                        ? p.size *
                          1.25
                        : p.size,
                    background:
                      p.color,
                    borderRadius:
                      p.kind ===
                      'petal'
                        ? '80% 0 80% 0'
                        : 2,
                    boxShadow:
                      '0 1px 2px rgba(0, 0, 0, 0.2)',
                  }}
                />
              </span>
            )
          )}
        </div>
      )}
    </>
  );
}
