import { useEffect, useRef, useMemo } from 'react';
import coinImg from '../assets/coin.png';

/**
 * 3D Floating Coins — Performance-optimized.
 *
 * Architecture for ZERO React re-renders on mouse move:
 *   - Coins are rendered once via React (static DOM).
 *   - Mouse tracking + transform updates happen entirely via
 *     refs + requestAnimationFrame + direct style mutation.
 *   - Each coin has its own depth multiplier for true parallax.
 *   - CSS animations handle the floating bob (GPU-composited).
 */
export default function ParallaxCoins() {
  const sceneRef = useRef(null);
  const coinRefs = useRef([]);
  const mouseTarget = useRef({ x: 0, y: 0 });
  const mouseCurrent = useRef({ x: 0, y: 0 });
  const rafId = useRef(null);

  // Generate coin configs once — intentionally stable
  const coins = useMemo(() => {
    const list = [];
    const count = 12;
    for (let i = 0; i < count; i++) {
      const depth = 0.08 + Math.random() * 0.92; // 0.08 (very far) → 1.0 (very near)
      list.push({
        id: i,
        x: 3 + Math.random() * 94,       // position %
        y: 3 + Math.random() * 94,
        size: 40 + Math.random() * 80,     // bigger: 40–120px
        depth,
        rotX: -25 + Math.random() * 50,    // initial tilt
        rotY: -35 + Math.random() * 70,
        rotZ: -12 + Math.random() * 24,
        floatDur: 5 + Math.random() * 4,   // float cycle
        floatDelay: -(Math.random() * 8),
        opacity: 0.18 + depth * 0.38,      // far = faint (0.18), near = bold (0.56)
      });
    }
    return list;
  }, []);

  // Mouse listener + animation loop — pure DOM, zero React state
  useEffect(() => {
    const onMove = (e) => {
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      mouseTarget.current.x = (e.clientX - cx) / cx;
      mouseTarget.current.y = (e.clientY - cy) / cy;
    };

    const tick = () => {
      const cur = mouseCurrent.current;
      const tgt = mouseTarget.current;

      // Smooth lerp (0.07 = responsive but smooth)
      cur.x += (tgt.x - cur.x) * 0.07;
      cur.y += (tgt.y - cur.y) * 0.07;

      const mx = cur.x;
      const my = cur.y;

      // Update each coin's transform directly via DOM ref
      coins.forEach((coin, i) => {
        const el = coinRefs.current[i];
        if (!el) return;

        const d = coin.depth;

        // Depth-based parallax: near coins (d≈1) displace massively, far coins (d≈0.08) are nearly static
        const translateX = mx * 120 * d;
        const translateY = my * 90 * d;
        const rotY = coin.rotY + mx * 45 * d;
        const rotX = coin.rotX - my * 35 * d;

        el.style.transform =
          `translate(${translateX}px, ${translateY}px) ` +
          `rotateX(${rotX}deg) rotateY(${rotY}deg) rotateZ(${coin.rotZ}deg)`;
      });

      rafId.current = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    rafId.current = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(rafId.current);
    };
  }, [coins]);

  return (
    <div
      ref={sceneRef}
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
        zIndex: 0,
      }}
    >
      {coins.map((coin, i) => (
        <div
          key={coin.id}
          ref={el => (coinRefs.current[i] = el)}
          className={`coin-float-${coin.id % 3}`}
          style={{
            position: 'absolute',
            left: `${coin.x}%`,
            top: `${coin.y}%`,
            width: `${coin.size}px`,
            height: `${coin.size}px`,
            willChange: 'transform',
            animationDuration: `${coin.floatDur}s`,
            animationDelay: `${coin.floatDelay}s`,
          }}
        >
          {/* Single coin face — simplified DOM for performance */}
          <div style={{
            width: '100%',
            height: '100%',
            borderRadius: '50%',
            overflow: 'hidden',
            opacity: coin.opacity,
            boxShadow:
              'inset 0 3px 10px rgba(255,255,255,0.2), ' +
              'inset 0 -3px 8px rgba(0,0,0,0.12), ' +
              '0 4px 24px rgba(37,99,235,0.08)',
            position: 'relative',
          }}>
            <img
              src={coinImg}
              alt=""
              draggable={false}
              loading="lazy"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                borderRadius: '50%',
              }}
            />
            {/* Metallic sheen — single lightweight gradient, static position */}
            <div style={{
              position: 'absolute',
              inset: 0,
              borderRadius: '50%',
              background:
                'linear-gradient(145deg, rgba(255,255,255,0.28) 0%, transparent 45%, transparent 55%, rgba(255,255,255,0.12) 100%)',
              pointerEvents: 'none',
            }} />
            {/* Edge ring for coin depth feel */}
            <div style={{
              position: 'absolute',
              inset: 0,
              borderRadius: '50%',
              border: '1.5px solid rgba(255,255,255,0.18)',
              boxShadow: 'inset 0 0 8px rgba(255,255,255,0.08)',
              pointerEvents: 'none',
            }} />
          </div>
        </div>
      ))}

      {/* Lightweight float animations — pure CSS, GPU composited */}
      <style>{`
        .coin-float-0 {
          animation: cFloat0 ease-in-out infinite;
        }
        .coin-float-1 {
          animation: cFloat1 ease-in-out infinite;
        }
        .coin-float-2 {
          animation: cFloat2 ease-in-out infinite;
        }
        @keyframes cFloat0 {
          0%, 100% { margin-top: 0; }
          50% { margin-top: -14px; }
        }
        @keyframes cFloat1 {
          0%, 100% { margin-top: 0; margin-left: 0; }
          33% { margin-top: -10px; margin-left: 6px; }
          66% { margin-top: -16px; margin-left: -4px; }
        }
        @keyframes cFloat2 {
          0%, 100% { margin-top: 0; }
          50% { margin-top: -18px; }
        }
      `}</style>
    </div>
  );
}
