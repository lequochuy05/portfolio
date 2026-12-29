import { useEffect, useRef } from 'react';

const GOLDEN_ANGLE = 2.39996;
const COLOR_BUCKETS = ['#4DF3FF', '#7B5CFF', '#FF4D9D'];

const buildShapes = (count) => {
  const shapes = [[], [], [], []];

  for (let i = 0; i < count; i += 1) {
    const k = i / count;
    const y = 1 - 2 * k;
    const q = Math.sqrt(Math.max(0, 1 - y * y));
    const a = i * GOLDEN_ANGLE;

    // 0: Fibonacci Sphere
    shapes[0].push([Math.cos(a) * q, y, Math.sin(a) * q]);

    // 1: Torus
    const u = k * Math.PI * 2;
    const v = i * GOLDEN_ANGLE;
    shapes[1].push([
      (1 + 0.35 * Math.cos(v)) * Math.cos(u),
      0.35 * Math.sin(v),
      (1 + 0.35 * Math.cos(v)) * Math.sin(u),
    ]);

    // 2: 3-tier Database cylinders
    const tier = i % 3;
    const radius = i % 2 ? 0.85 : 0.85 * Math.sqrt(k);
    shapes[2].push([
      Math.cos(a) * radius,
      (tier - 1) * 0.65 + (i % 5) * 0.05,
      Math.sin(a) * radius,
    ]);
  }

  // 3: Offscreen sampled "HELLO" wordmark
  const off = document.createElement('canvas');
  off.width = 400;
  off.height = 120;
  const ctx = off.getContext('2d');
  const pts = [];

  if (ctx) {
    ctx.font = '800 100px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#ffffff';
    ctx.fillText('HELLO', 200, 60);

    const { data } = ctx.getImageData(0, 0, 400, 120);
    for (let py = 0; py < 120; py += 2) {
      for (let px = 0; px < 400; px += 2) {
        if (data[(py * 400 + px) * 4 + 3] > 128) {
          pts.push([(px - 200) / 170, (py - 60) / 170, 0]);
        }
      }
    }
  }

  for (let i = 0; i < count; i += 1) {
    const sample = pts[Math.floor((i * pts.length) / count)] || [0, 0, 0];
    shapes[3].push(sample);
  }

  return shapes;
};

const buildIntroMeta = (count) => {
  let coreCount = 0;
  for (let i = 0; i < count; i += 1) {
    if (i % 5 !== 0 && i % 5 !== 3) coreCount += 1;
  }

  const meta = new Array(count);
  let coreIdx = 0;
  let ambIdx = 0;

  for (let i = 0; i < count; i += 1) {
    const isCore = i % 5 !== 0 && i % 5 !== 3;

    if (isCore) {
      const k = (coreIdx + 0.5) / coreCount;
      const y = 1 - 2 * k;
      const q = Math.sqrt(Math.max(0, 1 - y * y));
      const a = coreIdx * GOLDEN_ANGLE;

      meta[i] = {
        isCore: true,
        ox: Math.cos(a) * q,
        oy: y,
        oz: Math.sin(a) * q,
        delay: 0.04 + ((coreIdx * 0.6180339887) % 1) * 0.24,
        burstAngle: i * GOLDEN_ANGLE * 1.7,
        burstFactor: 0.2 + ((i * 0.381966) % 1) * 0.22,
      };
      coreIdx += 1;
    } else {
      const ax = (((ambIdx * 0.7548776662) % 1) - 0.5) * 1.04;
      let ay = ((ambIdx * 0.5698402909) % 1) - 0.5;

      // Gently clear space around the WucHuy brand mark so typography stays crisp
      if (Math.abs(ax) < 0.2 && ay > 0.02 && ay < 0.18) {
        ay = ay < 0.1 ? 0.02 - (0.1 - ay) * 0.8 : 0.18 + (ay - 0.1) * 0.8;
      }

      meta[i] = {
        isCore: false,
        ax,
        ay,
        driftPhase: ambIdx * 1.37,
        driftSpeed: 0.65 + ((ambIdx * 0.414213) % 1) * 0.7,
        depth: 0.7 + ((ambIdx * 0.618033) % 1) * 0.6,
        delay: ((ambIdx * 0.6180339887) % 1) * 0.22,
        burstAngle: Math.atan2(ay, ax) + 0.85,
        burstFactor: 0.08 + ((ambIdx * 0.292893) % 1) * 0.14,
      };
      ambIdx += 1;
    }
  }

  return meta;
};

const getActiveShape = (viewportHeight) => {
  const sections = document.querySelectorAll('[data-shape]');
  let active = 0;
  const threshold = viewportHeight * 0.5;

  sections.forEach((section) => {
    const top = section.getBoundingClientRect().top;
    if (top < threshold) {
      const value = Number(section.getAttribute('data-shape'));
      if (!Number.isNaN(value)) active = value;
    }
  });

  return Math.max(0, Math.min(3, active));
};

const ParticleBackground = () => {
  const wrapperRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const canvas = canvasRef.current;
    if (!wrapper || !canvas) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const finePointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');

    const getIntroReveal = () => {
      if (still) return 1;
      const track = document.querySelector('[data-intro-track]');
      if (!track) return 1;
      const rect = track.getBoundingClientRect();
      const travel = rect.height - window.innerHeight;
      if (travel <= 1) return 1;
      return Math.max(0, Math.min(1, -rect.top / travel));
    };

    let still = reducedMotionQuery.matches;
    let canHover = finePointerQuery.matches;
    let isMobile = window.innerWidth < 768;
    let particleCount = isMobile ? 500 : 1500;

    let shapes = buildShapes(particleCount);
    let introMeta = buildIntroMeta(particleCount);
    let particles = shapes[0].map((point) => [point[0], point[1], point[2], 0, 0]);

    let width = 0;
    let height = 0;
    let orbCx = 0;
    let orbCy = 0;
    let orbRadius = 0;
    let activeShape = 0;
    let targetReveal = getIntroReveal();
    let smoothReveal = targetReveal;
    let isElevated = false;
    let centerX = window.innerWidth > 800 ? 0.76 : 0.5;
    let flat = 0;
    let time = 0;
    let wave = null;
    let mouseX = -9999;
    let mouseY = -9999;
    let rafId = null;
    let scrollRafId = null;
    let isPaused = document.hidden;

    const measureOrbAnchor = () => {
      const anchor = document.querySelector('[data-intro-orb-anchor]');
      if (anchor) {
        const rect = anchor.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
          orbCx = rect.left + rect.width * 0.5;
          orbCy = rect.top + rect.height * 0.5;
          orbRadius = rect.width * 0.48;
          return;
        }
      }
      orbCx = width * 0.5;
      orbCy = height * 0.36;
      orbRadius = Math.min(width, height) * 0.085;
    };

    const syncElevation = () => {
      const shouldElevate = !still && smoothReveal < 0.62;
      if (shouldElevate !== isElevated) {
        isElevated = shouldElevate;
        wrapper.style.zIndex = shouldElevate ? '25' : '0';
      }
    };

    const resize = () => {
      const nextWidth = canvas.clientWidth || window.innerWidth;
      const nextHeight = canvas.clientHeight || window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      width = nextWidth;
      height = nextHeight;
      canvas.width = Math.max(1, Math.floor(nextWidth * dpr));
      canvas.height = Math.max(1, Math.floor(nextHeight * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const nextIsMobile = window.innerWidth < 768;
      if (nextIsMobile !== isMobile) {
        isMobile = nextIsMobile;
        particleCount = isMobile ? 500 : 1500;
        shapes = buildShapes(particleCount);
        introMeta = buildIntroMeta(particleCount);
        const target = shapes[activeShape];
        particles = target.map((point) => [point[0], point[1], point[2], 0, 0]);
      }

      measureOrbAnchor();
      targetReveal = getIntroReveal();
      if (still) smoothReveal = 1;
      syncElevation();
      activeShape = getActiveShape(height);
      if (still) drawFrame();
    };

    const drawFrame = () => {
      if (!width || !height) return;

      const wide = width > 800;
      const targetCx = wide && activeShape === 0 ? 0.76 : 0.5;

      if (still) {
        smoothReveal = 1;
        targetReveal = 1;
        centerX = targetCx;
        flat = activeShape === 3 ? 1 : 0;
      } else {
        smoothReveal += (targetReveal - smoothReveal) * 0.14;
        if (Math.abs(targetReveal - smoothReveal) < 0.0015) {
          smoothReveal = targetReveal;
        }
        time += 0.004;
      }

      syncElevation();

      const radius = Math.min(width, height) * (wide ? 0.31 : 0.34);
      const wordWidth = Math.min(width * 0.44, 520);
      const ca = Math.cos(time);
      const sa = Math.sin(time);

      if (wave) {
        wave.r += 16;
        if (wave.r > 900) wave = null;
      }

      ctx.clearRect(0, 0, width, height);

      const bucketX = [[], [], []];
      const bucketY = [[], [], []];
      const bucketSize = [[], [], []];
      const near = [];
      const useMouse = canHover && mouseX > -1000 && mouseY > -1000 && !still;

      if (!still && smoothReveal < 0.999) {
        // Keep exact Hero anchor coordinates during intro flight for seamless handoff
        centerX = wide ? 0.76 : 0.5;
        flat = 0;

        if (orbRadius <= 0) measureOrbAnchor();

        // Soft glowing core aura behind the orb particles, fading out as it bursts open
        const haloAlpha = Math.max(0, 1 - smoothReveal * 1.85);
        if (haloAlpha > 0.01) {
          ctx.globalCompositeOperation = 'screen';
          ctx.globalAlpha = 1;
          const haloRadius = orbRadius * 1.95;
          const grad = ctx.createRadialGradient(
            orbCx,
            orbCy,
            orbRadius * 0.12,
            orbCx,
            orbCy,
            haloRadius,
          );
          grad.addColorStop(0, `rgba(77, 243, 255, ${(0.55 * haloAlpha).toFixed(3)})`);
          grad.addColorStop(0.32, `rgba(123, 92, 255, ${(0.38 * haloAlpha).toFixed(3)})`);
          grad.addColorStop(0.65, `rgba(123, 92, 255, ${(0.12 * haloAlpha).toFixed(3)})`);
          grad.addColorStop(1, 'rgba(5, 6, 15, 0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(orbCx, orbCy, haloRadius, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.globalCompositeOperation = 'lighter';
        if (wide) {
          ctx.globalAlpha = 1;
        } else {
          const mobileBlend = Math.max(0, Math.min(1, (smoothReveal - 0.45) / 0.4));
          ctx.globalAlpha = 0.92 + (0.22 - 0.92) * mobileBlend;
        }

        const orbAngle = time * 1.45;
        const oca = Math.cos(orbAngle);
        const osa = Math.sin(orbAngle);
        const minDim = Math.min(width, height);
        const sphereTarget = shapes[0];

        for (let i = 0; i < particleCount; i += 1) {
          const p = particles[i];
          const to = sphereTarget[i];
          const m = introMeta[i];

          // Sync base coordinates to exact Fibonacci sphere target for seamless handoff
          p[0] = to[0];
          p[1] = to[1];
          p[2] = to[2];

          // Hero sphere target position
          const hrx = p[0] * ca - p[2] * sa;
          const hrz = p[0] * sa + p[2] * ca;
          const hry = p[1] * 0.92 - hrz * 0.39;
          const hzz = p[1] * 0.39 + hrz * 0.92;
          const heroPersp = 3 / (3 + hzz);
          const heroX = width * centerX + hrx * radius * heroPersp;
          const heroY = height * 0.5 + hry * radius * heroPersp;
          const heroSize = (isMobile ? 2.2 : 2.6) * heroPersp;

          // Intro origin position (core orb or ambient curtain dust)
          let introX;
          let introY;
          let introSize;

          if (m.isCore) {
            const orx = m.ox * oca - m.oz * osa;
            const orz = m.ox * osa + m.oz * oca;
            const ory = m.oy * 0.9 - orz * 0.43;
            const ozz = m.oy * 0.43 + orz * 0.9;
            const orbPersp = 3 / (3 + ozz);
            introX = orbCx + orx * orbRadius * orbPersp;
            introY = orbCy + ory * orbRadius * orbPersp;
            introSize = (isMobile ? 2.0 : 2.35) * orbPersp;
          } else {
            introX =
              width * (0.5 + m.ax) + Math.cos(time * 1.6 * m.driftSpeed + m.driftPhase) * 14;
            introY =
              height * (0.5 + m.ay) + Math.sin(time * 1.4 * m.driftSpeed + m.driftPhase) * 12;
            introSize = (isMobile ? 1.5 : 1.85) * m.depth;
          }

          // Per-particle eased swirl flight
          const span = Math.max(0.05, 0.96 - m.delay);
          const localT = Math.max(0, Math.min(1, (smoothReveal - m.delay) / span));
          const eased =
            localT < 0.5
              ? 4 * localT * localT * localT
              : 1 - Math.pow(-2 * localT + 2, 3) / 2;
          const arc = Math.sin(localT * Math.PI);
          const theta = m.burstAngle + localT * 2.15;
          const swirlR = m.burstFactor * minDim * arc;

          const screenX = introX + (heroX - introX) * eased + Math.cos(theta) * swirlR;
          const screenY = introY + (heroY - introY) * eased + Math.sin(theta) * swirlR;
          const dotSize = (introSize + (heroSize - introSize) * eased) * (1 + 0.25 * arc);

          if (wave) {
            const ax = screenX - wave.x;
            const ay = screenY - wave.y;
            const dist = Math.hypot(ax, ay) || 1;
            if (Math.abs(dist - wave.r) < 40) {
              p[3] += (ax / dist) * 9;
              p[4] += (ay / dist) * 9;
            }
          }

          if (useMouse) {
            const px = screenX + p[3];
            const py = screenY + p[4];
            const dx = px - mouseX;
            const dy = py - mouseY;
            const dist = Math.hypot(dx, dy) || 1;

            if (dist < 120 && near.length < 45) {
              near.push([px, py]);
            }
            if (dist < 130) {
              const push = ((130 - dist) / 130) * 7;
              p[3] += (dx / dist) * push;
              p[4] += (dy / dist) * push;
            }
          }

          p[3] *= 0.92;
          p[4] *= 0.92;

          const bucket = i % 3;
          bucketX[bucket].push(screenX + p[3]);
          bucketY[bucket].push(screenY + p[4]);
          bucketSize[bucket].push(dotSize);
        }
      } else {
        if (!still) {
          centerX += (targetCx - centerX) * 0.05;
          flat += ((activeShape === 3 ? 1 : 0) - flat) * 0.05;
        }

        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha =
          activeShape === 0 ? (wide ? 1 : 0.22) : activeShape === 3 ? 0.95 : 0.36;

        const targetShape = shapes[activeShape];

        for (let i = 0; i < particleCount; i += 1) {
          const p = particles[i];
          const to = targetShape[i];

          if (still) {
            p[0] = to[0];
            p[1] = to[1];
            p[2] = to[2];
            p[3] = 0;
            p[4] = 0;
          } else {
            p[0] += (to[0] - p[0]) * 0.045;
            p[1] += (to[1] - p[1]) * 0.045;
            p[2] += (to[2] - p[2]) * 0.045;
          }

          const rx = p[0] * ca - p[2] * sa;
          const rz = p[0] * sa + p[2] * ca;
          const ry = p[1] * 0.92 - rz * 0.39;
          const zz = p[1] * 0.39 + rz * 0.92;
          const perspective = 3 / (3 + zz);

          let screenX = width * centerX + rx * radius * perspective;
          let screenY = height * 0.5 + ry * radius * perspective;

          screenX += (width * 0.5 + p[0] * wordWidth - screenX) * flat;
          screenY += (height * 0.26 + p[1] * wordWidth - screenY) * flat;

          if (!still) {
            if (wave) {
              const ax = screenX - wave.x;
              const ay = screenY - wave.y;
              const dist = Math.hypot(ax, ay) || 1;
              if (Math.abs(dist - wave.r) < 40) {
                p[3] += (ax / dist) * 9;
                p[4] += (ay / dist) * 9;
              }
            }

            if (useMouse) {
              const px = screenX + p[3];
              const py = screenY + p[4];
              const dx = px - mouseX;
              const dy = py - mouseY;
              const dist = Math.hypot(dx, dy) || 1;

              if (dist < 120 && near.length < 45) {
                near.push([px, py]);
              }
              if (dist < 130) {
                const push = ((130 - dist) / 130) * 7;
                p[3] += (dx / dist) * push;
                p[4] += (dy / dist) * push;
              }
            }

            p[3] *= 0.92;
            p[4] *= 0.92;
          }

          const bucket = i % 3;
          bucketX[bucket].push(screenX + p[3]);
          bucketY[bucket].push(screenY + p[4]);
          bucketSize[bucket].push((isMobile ? 2.2 : 2.6) * perspective);
        }
      }

      // Draw particles grouped by color bucket (3 fillStyle calls per frame)
      for (let b = 0; b < 3; b += 1) {
        ctx.fillStyle = COLOR_BUCKETS[b];
        const xs = bucketX[b];
        const ys = bucketY[b];
        const ss = bucketSize[b];
        for (let i = 0; i < xs.length; i += 1) {
          ctx.fillRect(xs[i], ys[i], ss[i], ss[i]);
        }
      }

      // Cursor tether lines
      if (near.length > 0) {
        ctx.strokeStyle = 'rgba(77, 243, 255, 0.35)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (let i = 0; i < near.length; i += 1) {
          ctx.moveTo(mouseX, mouseY);
          ctx.lineTo(near[i][0], near[i][1]);
        }
        ctx.stroke();
      }
    };

    const tick = () => {
      rafId = null;
      if (still || isPaused) return;
      drawFrame();
      rafId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (still || isPaused || rafId !== null) return;
      rafId = window.requestAnimationFrame(tick);
    };

    const stopLoop = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const syncActiveShape = () => {
      scrollRafId = null;
      targetReveal = getIntroReveal();
      const next = getActiveShape(height || window.innerHeight);
      if (next !== activeShape) {
        activeShape = next;
      }
      if (still) {
        smoothReveal = 1;
        syncElevation();
        drawFrame();
      }
    };

    const handleScroll = () => {
      if (scrollRafId !== null) return;
      scrollRafId = window.requestAnimationFrame(syncActiveShape);
    };

    const handlePointerMove = (event) => {
      if (!canHover || event.pointerType !== 'mouse') return;
      mouseX = event.clientX;
      mouseY = event.clientY;
    };

    const handlePointerLeave = () => {
      mouseX = -9999;
      mouseY = -9999;
    };

    const handlePointerDown = (event) => {
      if (still) return;
      wave = { x: event.clientX, y: event.clientY, r: 0 };
      startLoop();
    };

    const handleVisibilityChange = () => {
      isPaused = document.hidden;
      if (isPaused) {
        stopLoop();
      } else if (!still) {
        startLoop();
      }
    };

    const handleReducedMotionChange = (event) => {
      still = event.matches;
      if (still) {
        stopLoop();
        wave = null;
        smoothReveal = 1;
        targetReveal = 1;
        syncElevation();
        drawFrame();
      } else {
        targetReveal = getIntroReveal();
        smoothReveal = targetReveal;
        measureOrbAnchor();
        syncElevation();
        startLoop();
      }
    };

    const handlePointerCapabilityChange = (event) => {
      canHover = event.matches;
      if (!canHover) handlePointerLeave();
    };

    resize();
    if (still) {
      drawFrame();
    } else {
      startLoop();
    }

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('pointerleave', handlePointerLeave);
    window.addEventListener('blur', handlePointerLeave);
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    document.addEventListener('visibilitychange', handleVisibilityChange);
    reducedMotionQuery.addEventListener('change', handleReducedMotionChange);
    finePointerQuery.addEventListener('change', handlePointerCapabilityChange);

    return () => {
      stopLoop();
      if (scrollRafId !== null) window.cancelAnimationFrame(scrollRafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('pointerleave', handlePointerLeave);
      window.removeEventListener('blur', handlePointerLeave);
      window.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      reducedMotionQuery.removeEventListener('change', handleReducedMotionChange);
      finePointerQuery.removeEventListener('change', handlePointerCapabilityChange);
    };
  }, []);

  return (
    <div
      ref={wrapperRef}
      className="pointer-events-none fixed inset-0 overflow-hidden"
      style={{ zIndex: 0 }}
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
};

export default ParticleBackground;
