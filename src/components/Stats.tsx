import { useEffect, useRef, useState } from 'react';
import { stats } from '../data/content';
import type { StatItem } from '../types';

function Counter({ item }: { item: StatItem }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 2000;
          const step = Math.ceil(item.valor / (duration / 16));
          let current = 0;
          const timer = setInterval(() => {
            current += step;
            if (current >= item.valor) {
              current = item.valor;
              clearInterval(timer);
            }
            setCount(current);
          }, 16);
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [item.valor]);

  return (
    <div className="stat-item" ref={ref}>
      <strong className="counter">{count}</strong>
      <span>{item.sufixo}</span>
      <p>{item.label}</p>
    </div>
  );
}

export default function Stats() {
  return (
    <section className="stats">
      <div className="container stats-grid">
        {stats.map((s) => (
          <Counter key={s.id} item={s} />
        ))}
      </div>
    </section>
  );
}
