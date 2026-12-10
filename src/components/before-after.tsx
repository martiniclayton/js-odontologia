import { useCallback, useRef, useState } from "react";
import beforeAfterCSS from "./before-after.css?raw";

// Comparador deslizante de antes/depois (modelo do minhaestetica).
// Dois modos:
// - Fotos reais: passe beforeImage e afterImage (fotos reais, com
//   autorização) e o "antes" aparece sem filtro.
// - Simulação (legado do modelo): só `image` — o "antes" usa a mesma foto
//   com um filtro suave, apenas para demonstrar o recurso.
export function BeforeAfterSlider({
  image,
  alt,
  caption,
  beforeImage,
  afterImage,
}: {
  image: string;
  alt: string;
  caption: string;
  beforeImage?: string;
  afterImage?: string;
}) {
  const real = Boolean(beforeImage && afterImage);
  const afterSrc = real ? (afterImage as string) : image;
  const beforeSrc = real ? (beforeImage as string) : image;
  const [position, setPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  // O arraste só começa depois de confirmar que o gesto é horizontal.
  // Gesto vertical solta o controle e deixa o navegador rolar a página.
  const dragStateRef = useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    active: boolean;
  } | null>(null);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(96, Math.max(4, pct)));
  }, []);

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      setPosition((p) => Math.max(4, p - 5));
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      setPosition((p) => Math.min(96, p + 5));
    } else if (event.key === "Home") {
      event.preventDefault();
      setPosition(4);
    } else if (event.key === "End") {
      event.preventDefault();
      setPosition(96);
    }
  };

  return (
    <>
      <style>{beforeAfterCSS}</style>
      <figure className={real ? "ba-figure ba-real" : "ba-figure"}>
        <div
          ref={containerRef}
          className="ba-slider"
          style={{ "--pos": `${position}%` } as React.CSSProperties}
          role="slider"
          aria-label={`Comparador de antes e depois: ${caption}`}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(position)}
          aria-valuetext={`${Math.round(position)} por cento`}
          tabIndex={0}
          onKeyDown={onKeyDown}
          onPointerDown={(event) => {
            dragStateRef.current = {
              pointerId: event.pointerId,
              startX: event.clientX,
              startY: event.clientY,
              active: false,
            };
            event.currentTarget.setPointerCapture(event.pointerId);
          }}
          onPointerMove={(event) => {
            const drag = dragStateRef.current;
            if (!drag || drag.pointerId !== event.pointerId) return;
            const dx = event.clientX - drag.startX;
            const dy = event.clientY - drag.startY;
            if (!drag.active) {
              if (Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy)) {
                drag.active = true;
              } else if (Math.abs(dy) > 10) {
                // Gesto vertical: devolve o controle para o navegador rolar.
                dragStateRef.current = null;
                try {
                  event.currentTarget.releasePointerCapture(event.pointerId);
                } catch {
                  // Sem captura ativa: nada a soltar.
                }
                return;
              } else {
                return;
              }
            }
            updateFromClientX(event.clientX);
          }}
          onPointerUp={() => {
            dragStateRef.current = null;
          }}
          onPointerCancel={() => {
            dragStateRef.current = null;
          }}
        >
          <div className="ba-layer ba-after">
            <img src={afterSrc} alt={alt} loading="lazy" />
          </div>
          <div className="ba-layer ba-before" aria-hidden="true">
            <img src={beforeSrc} alt="" loading="lazy" />
          </div>
          <span className="ba-label ba-label-before">Antes</span>
          <span className="ba-label ba-label-after">Depois</span>
          <span className="ba-line" aria-hidden="true" />
          <span className="ba-handle" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m9 6-4 6 4 6" />
              <path d="m15 6 4 6-4 6" />
            </svg>
          </span>
        </div>
        <figcaption className="ba-caption">{caption}</figcaption>
      </figure>
    </>
  );
}
