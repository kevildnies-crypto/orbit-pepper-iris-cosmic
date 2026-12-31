import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";

export const Route = createFileRoute("/")({ component: Home });

const WISHES = [
  "This year, good things find you even when you’re not looking.",
  "A quiet win is already on its way to you.",
  "Someone is about to be glad they met you.",
  "The year opens more doors than it closes.",
  "May luck arrive softly, and stay.",
];

function Home() {
  const [open, setOpen] = useState(false);
  const [wishIndex, setWishIndex] = useState(0);
  const stars = useMemo(
    () =>
      Array.from({ length: 48 }, (_, i) => ({
        id: i,
        left: `${(i * 37) % 100}%`,
        top: `${(i * 19) % 70}%`,
        delay: `${(i % 9) * 0.35}s`,
        size: i % 5 === 0 ? 3 : 2,
      })),
    [],
  );
  const bursts = useMemo(
    () => [
      { left: "12%", top: "18%", color: "#f4d27a", delay: "0s" },
      { left: "78%", top: "14%", color: "#ff8b7a", delay: "1.1s" },
      { left: "22%", top: "38%", color: "#fff4d2", delay: "2.2s" },
      { left: "84%", top: "36%", color: "#f4d27a", delay: "0.6s" },
      { left: "50%", top: "10%", color: "#ffb4a2", delay: "1.8s" },
    ],
    [],
  );

  function openGift() {
    setOpen(true);
  }

  function anotherWish() {
    setWishIndex((n) => (n + 1) % WISHES.length);
  }

  function sealAgain() {
    setOpen(false);
  }

  return (
    <main className="relative min-h-dvh overflow-hidden bg-[#070b1a]">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 110%, rgba(212,160,64,0.22), transparent 48%), radial-gradient(ellipse at 50% 0%, rgba(40,60,120,0.45), transparent 55%)",
        }}
      />

      {stars.map((star) => (
        <span
          key={star.id}
          className="pointer-events-none absolute rounded-full bg-[#fff6df]"
          style={{
            left: star.left,
            top: star.top,
            width: star.size,
            height: star.size,
            animation: `twinkle 2.8s ease-in-out ${star.delay} infinite`,
          }}
        />
      ))}

      {bursts.map((burst) => (
        <span
          key={`${burst.left}-${burst.top}`}
          className="pointer-events-none absolute h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            left: burst.left,
            top: burst.top,
            background: `radial-gradient(circle, ${burst.color} 0 2px, transparent 3px), radial-gradient(circle, transparent 30%, ${burst.color} 31% 32%, transparent 33%)`,
            animation: `burst 2.8s ease-out ${burst.delay} infinite`,
          }}
        />
      ))}

      <section className="relative z-10 mx-auto flex min-h-dvh max-w-lg flex-col items-center justify-center px-6 py-12 text-center">
        <p className="text-xs tracking-[0.35em] text-[#e8c98a] uppercase">
          Happy New Year 2027
        </p>
        <h1 className="mt-3 text-4xl leading-tight text-[#fff8ea] sm:text-5xl">
          Your good-luck charm
        </h1>
        <p className="mt-3 max-w-sm text-base text-[#d9cbb3]">
          A golden envelope, sealed for the year ahead. Open it when you want
          the wish.
        </p>

        <button
          type="button"
          onClick={open ? sealAgain : openGift}
          aria-expanded={open}
          className="relative mt-10 h-56 w-72 border-0 bg-transparent p-0"
          style={{ animation: "rise 5.5s ease-in-out infinite" }}
        >
          <span className="absolute inset-x-6 bottom-2 h-40 rounded-b-2xl bg-gradient-to-b from-[#c9a24a] to-[#8a6420] shadow-[0_20px_50px_rgba(244,210,122,0.35)]" />
          <span
            className="absolute inset-x-6 top-6 origin-top rounded-t-2xl bg-gradient-to-b from-[#f6e3a4] to-[#d4a040] transition-transform duration-700"
            style={{
              height: "7.5rem",
              transform: open ? "rotateX(170deg)" : "rotateX(0deg)",
              clipPath: "polygon(0 0, 100% 0, 50% 100%)",
            }}
          />
          <span className="absolute top-28 left-1/2 grid h-14 w-14 -translate-x-1/2 place-items-center rounded-full border border-[#fff1c2] bg-[#b4232a] text-lg text-[#fff4d2] shadow-lg">
            福
          </span>
        </button>

        <div
          className={`mt-2 w-full max-w-sm overflow-hidden rounded-2xl border border-[#e8c98a]/40 bg-[#12182c]/90 px-5 py-4 text-left shadow-xl backdrop-blur transition-all duration-500 ${
            open ? "max-h-64 opacity-100" : "max-h-0 border-transparent py-0 opacity-0"
          }`}
        >
          <p className="text-[11px] tracking-[0.28em] text-[#e8c98a] uppercase">
            Inside the envelope
          </p>
          <p className="mt-2 text-lg leading-snug text-[#fff8ea]">
            {WISHES[wishIndex]}
          </p>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          {!open ? (
            <button
              type="button"
              onClick={openGift}
              className="rounded-full bg-[#f4d27a] px-5 py-3 text-sm font-medium text-[#1a1204]"
            >
              Open the envelope
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={anotherWish}
                className="rounded-full bg-[#f4d27a] px-5 py-3 text-sm font-medium text-[#1a1204]"
              >
                Another wish
              </button>
              <button
                type="button"
                onClick={sealAgain}
                className="rounded-full border border-[#e8c98a]/50 bg-transparent px-5 py-3 text-sm text-[#f7efe0]"
              >
                Seal it again
              </button>
            </>
          )}
        </div>
      </section>
    </main>
  );
}
