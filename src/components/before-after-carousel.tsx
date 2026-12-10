import { useCallback, useEffect, useRef, useState } from "react";
import { BeforeAfterSlider } from "./before-after";

export type BeforeAfterCase = {
  n: number;
  procedure: string;
};

const pad = (value: number) => String(value).padStart(2, "0");

function Chevron({ direction }: { direction: "left" | "right" }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {direction === "left" ? <path d="M15 6l-6 6 6 6" /> : <path d="M9 6l6 6-6 6" />}
    </svg>
  );
}

export function BeforeAfterCarousel({ cases }: { cases: BeforeAfterCase[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [perView, setPerView] = useState(1);
  const positions = Math.max(1, cases.length - perView + 1);

  const getStep = useCallback(() => {
    const track = trackRef.current;
    const first = track?.firstElementChild as HTMLElement | null;
    if (!track || !first) return 0;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    return first.offsetWidth + gap;
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const sync = () => {
      const step = getStep();
      if (!step) return;
      const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      const visible = Math.max(1, Math.round((track.clientWidth + gap) / step));
      setPerView(visible);
      const maxIndex = Math.max(0, cases.length - visible);
      setIndex(Math.min(maxIndex, Math.round(track.scrollLeft / step)));
    };

    sync();
    track.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    return () => {
      track.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
    };
  }, [cases.length, getStep]);

  const goTo = (target: number) => {
    const track = trackRef.current;
    if (!track) return;
    const clamped = Math.max(0, Math.min(positions - 1, target));
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollTo({ left: clamped * getStep(), behavior: reduceMotion ? "auto" : "smooth" });
  };

  const firstVisible = index + 1;
  const lastVisible = Math.min(cases.length, index + perView);

  return (
    <div
      className="ba-carousel"
      role="region"
      aria-roledescription="carrossel"
      aria-label="Casos de antes e depois"
    >
      <div
        ref={trackRef}
        className="ba-track flex snap-x snap-mandatory gap-6 overflow-x-auto"
      >
        {cases.map((item, i) => (
          <div
            key={item.n}
            className="ba-slide w-full shrink-0 snap-start md:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3rem)/3)]"
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} de ${cases.length}`}
          >
            <BeforeAfterSlider
              image={`/images/caso${item.n}.jpg`}
              beforeImage={`/images/antes-depois/caso${item.n}-antes.jpg`}
              afterImage={`/images/antes-depois/caso${item.n}-depois.jpg`}
              alt={`Depois do tratamento — ${item.procedure}, caso ${item.n} da Dra. Jéssica Soares`}
              caption={`Caso ${pad(item.n)} · ${item.procedure}`}
            />
          </div>
        ))}
      </div>

      <div className="mt-8 flex items-center justify-between gap-6">
        <div className="flex items-center gap-3 md:gap-5">
          <p className="whitespace-nowrap font-serif text-lg text-foreground tabular-nums" aria-live="polite">
            <span className="sr-only">Mostrando casos </span>
            {perView > 1 ? `${pad(firstVisible)}–${pad(lastVisible)}` : pad(firstVisible)}
            <span className="text-muted-foreground"> / {pad(cases.length)}</span>
          </p>
          <div className="flex items-center gap-2">
            {Array.from({ length: positions }, (_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Ir para o caso ${i + 1}`}
                aria-current={i === index ? "true" : undefined}
                className="group flex h-6 items-center"
              >
                <span
                  className={`block h-0.5 rounded-full transition-all duration-500 ${
                    i === index ? "w-8 bg-foreground" : "w-4 bg-line group-hover:bg-muted-foreground"
                  }`}
                />
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => goTo(index - 1)}
            disabled={index === 0}
            aria-label="Caso anterior"
            className="flex size-12 items-center justify-center rounded-full border border-line bg-card text-foreground transition-all duration-300 hover:border-foreground hover:bg-foreground hover:text-background disabled:pointer-events-none disabled:opacity-35"
          >
            <Chevron direction="left" />
          </button>
          <button
            type="button"
            onClick={() => goTo(index + 1)}
            disabled={index >= positions - 1}
            aria-label="Próximo caso"
            className="flex size-12 items-center justify-center rounded-full border border-line bg-card text-foreground transition-all duration-300 hover:border-foreground hover:bg-foreground hover:text-background disabled:pointer-events-none disabled:opacity-35"
          >
            <Chevron direction="right" />
          </button>
        </div>
      </div>
    </div>
  );
}
