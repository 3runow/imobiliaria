import { useCallback, useEffect, useRef, useState } from 'react';
import { depoimentos } from '../data/content';

function getPerView(): number {
  if (typeof window === 'undefined') return 3;
  return window.innerWidth <= 768 ? 1 : window.innerWidth <= 1024 ? 2 : 3;
}

export default function Depoimentos() {
  const [current, setCurrent] = useState(0);
  const [perView, setPerView] = useState(getPerView());
  const trackRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const touchStart = useRef(0);

  const maxSlide = Math.max(0, depoimentos.length - perView);

  const goTo = useCallback(
    (n: number) => {
      const idx = Math.max(0, Math.min(n, maxSlide));
      setCurrent(idx);
    },
    [maxSlide]
  );

  const next = useCallback(() => goTo(current >= maxSlide ? 0 : current + 1), [current, goTo, maxSlide]);

  const startAuto = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(next, 4500);
  }, [next]);

  useEffect(() => {
    startAuto();
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [startAuto]);

  useEffect(() => {
    const handleResize = () => {
      setPerView(getPerView());
      setCurrent(0);
    };
    window.addEventListener('resize', handleResize, { passive: true });
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Calculate translation
  useEffect(() => {
    if (!trackRef.current) return;
    const card = trackRef.current.children[0] as HTMLElement | undefined;
    if (!card) return;
    const offset = current * (card.offsetWidth + 24);
    trackRef.current.style.transform = `translateX(-${offset}px)`;
  }, [current, perView]);

  return (
    <section id="depoimentos" className="section depoimentos">
      <div className="container">
        <div className="section-header fade-in">
          <span className="section-tag">Clientes felizes</span>
          <h2>O que dizem sobre nós</h2>
          <p>A satisfação de quem confiou na Home My Life.</p>
        </div>

        <div
          className="depo-slider"
          onMouseEnter={() => { if (timerRef.current) clearInterval(timerRef.current); }}
          onMouseLeave={startAuto}
          onTouchStart={(e) => { touchStart.current = e.touches[0].clientX; }}
          onTouchEnd={(e) => {
            const diff = touchStart.current - e.changedTouches[0].clientX;
            if (Math.abs(diff) > 50) diff > 0 ? next() : goTo(current - 1);
            startAuto();
          }}
        >
          <div className="depo-track" ref={trackRef}>
            {depoimentos.map((dep) => (
              <div className="depo-card" key={dep.id}>
                <div className="depo-stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <i key={i} className="fa-solid fa-star" />
                  ))}
                </div>
                <p>"{dep.texto}"</p>
                <div className="depo-author">
                  <div className="depo-avatar">{dep.iniciais}</div>
                  <div>
                    <strong>{dep.autor}</strong>
                    <span>{dep.descricao}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="depo-dots">
          {Array.from({ length: maxSlide + 1 }).map((_, i) => (
            <button
              key={i}
              className={`depo-dot${i === current ? ' active' : ''}`}
              aria-label={`Depoimento ${i + 1}`}
              onClick={() => { goTo(i); startAuto(); }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
