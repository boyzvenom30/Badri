import React, { useEffect, useRef } from 'react';

interface BeatRipple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
  color: string;
}

interface EcgTrack {
  yRatio: number;
  speed: number;
  beatFreq: number;
  baseAmp: number;
  color: string;
  phaseOffset: number;
  sweepX: number;
}

/**
 * Computes realistic P-Q-R-S-T electrocardiogram morphology for phase u in [0, 1).
 */
function ecgMorphology(u: number): number {
  const phase = ((u % 1) + 1) % 1;
  // P wave (atrial depolarization)
  const p = 0.14 * Math.exp(-Math.pow((phase - 0.18) / 0.032, 2));
  // Q dip
  const q = -0.16 * Math.exp(-Math.pow((phase - 0.34) / 0.012, 2));
  // R spike (sharp ventricular peak)
  const r = 1.0 * Math.exp(-Math.pow((phase - 0.37) / 0.013, 2));
  // S dip
  const s = -0.32 * Math.exp(-Math.pow((phase - 0.405) / 0.014, 2));
  // T wave (ventricular repolarization)
  const t = 0.24 * Math.exp(-Math.pow((phase - 0.62) / 0.048, 2));

  return p + q + r + s + t;
}

interface ReactiveMedicalCanvasProps {
  theme?: 'light' | 'dark';
}

export const ReactiveMedicalCanvas: React.FC<ReactiveMedicalCanvasProps> = ({ theme = 'light' }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const themeRef = useRef<'light' | 'dark'>(theme);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let animId = 0;

    const pointer = {
      x: width * 0.56,
      y: height * 0.38,
      targetX: width * 0.56,
      targetY: height * 0.38,
      speed: 0,
      active: false,
    };

    const ripples: BeatRipple[] = [];

    const tracks: EcgTrack[] = [
      {
        yRatio: 0.50,
        speed: 170,
        beatFreq: 0.0044,
        baseAmp: 34,
        color: '109, 147, 162', // Dusty Slate Blue #6D93A2
        phaseOffset: 0.35,
        sweepX: width * 0.55,
      },
    ];

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    let lastMoveRipple = 0;

    const onPointerMove = (e: PointerEvent) => {
      const dx = e.clientX - pointer.targetX;
      const dy = e.clientY - pointer.targetY;
      pointer.speed = Math.min(50, Math.hypot(dx, dy));
      pointer.targetX = e.clientX;
      pointer.targetY = e.clientY;
      pointer.active = true;

      document.documentElement.style.setProperty('--cursor-x', `${e.clientX}px`);
      document.documentElement.style.setProperty('--cursor-y', `${e.clientY}px`);

      const now = performance.now();
      if (!prefersReducedMotion && pointer.speed > 18 && now - lastMoveRipple > 280) {
        lastMoveRipple = now;
        ripples.push({
          x: e.clientX,
          y: e.clientY,
          radius: 10,
          maxRadius: 155,
          alpha: 0.24,
          color: '109, 147, 162',
        });
        if (ripples.length > 10) ripples.shift();
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      if (prefersReducedMotion) return;
      ripples.push({
        x: e.clientX,
        y: e.clientY,
        radius: 8,
        maxRadius: 230,
        alpha: 0.34,
        color: '196, 155, 146',
      });
      if (ripples.length > 12) ripples.shift();
    };

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });

    let lastTime = performance.now();
    let elapsed = 0;

    const drawSubtleChartGrid = (px: number, py: number) => {
      // Subtle ECG calibration grid visible primarily near the cursor field
      const gridStep = 32;
      const maxRadius = 320;
      const startX = Math.max(0, Math.floor((px - maxRadius) / gridStep) * gridStep);
      const endX = Math.min(width, Math.ceil((px + maxRadius) / gridStep) * gridStep);
      const startY = Math.max(0, Math.floor((py - maxRadius) / gridStep) * gridStep);
      const endY = Math.min(height, Math.ceil((py + maxRadius) / gridStep) * gridStep);

      ctx.save();
      ctx.beginPath();
      ctx.arc(px, py, maxRadius, 0, Math.PI * 2);
      ctx.clip();

      for (let x = startX; x <= endX; x += gridStep) {
        const isMajor = (x / gridStep) % 5 === 0;
        ctx.beginPath();
        ctx.moveTo(x, startY);
        ctx.lineTo(x, endY);
        ctx.strokeStyle = isMajor
          ? 'rgba(109, 147, 162, 0.14)'
          : 'rgba(109, 147, 162, 0.065)';
        ctx.lineWidth = isMajor ? 1 : 0.7;
        ctx.stroke();
      }

      for (let y = startY; y <= endY; y += gridStep) {
        const isMajor = (y / gridStep) % 5 === 0;
        ctx.beginPath();
        ctx.moveTo(startX, y);
        ctx.lineTo(endX, y);
        ctx.strokeStyle = isMajor
          ? 'rgba(196, 155, 146, 0.13)'
          : 'rgba(196, 155, 146, 0.06)';
        ctx.lineWidth = isMajor ? 1 : 0.7;
        ctx.stroke();
      }

      ctx.restore();
    };

    const render = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      elapsed += dt;

      const lerp = prefersReducedMotion ? 1 : 0.1;
      pointer.x += (pointer.targetX - pointer.x) * lerp;
      pointer.y += (pointer.targetY - pointer.y) * lerp;
      pointer.speed *= 0.92;

      const px = pointer.x;
      const py = pointer.y;

      ctx.clearRect(0, 0, width, height);

      // Soft warm palette diffusion following mouse
      const isDark = themeRef.current === 'dark';
      const wash = ctx.createRadialGradient(px, py, 0, px, py, 340);
      wash.addColorStop(0, isDark ? 'rgba(143, 180, 194, 0.14)' : 'rgba(109, 147, 162, 0.13)');
      wash.addColorStop(0.5, isDark ? 'rgba(212, 171, 162, 0.08)' : 'rgba(196, 155, 146, 0.08)');
      wash.addColorStop(1, isDark ? 'rgba(27, 32, 27, 0)' : 'rgba(246, 242, 237, 0)');
      ctx.fillStyle = wash;
      ctx.fillRect(0, 0, width, height);

      // Reveal delicate clinical ECG chart paper grid under cursor
      drawSubtleChartGrid(px, py);

      // Running ECG traces that react directly to mouse proximity & vertical position
      for (let ti = 0; ti < tracks.length; ti++) {
        const track = tracks[ti];
        const activeColor = isDark ? '143, 180, 194' : track.color;
        const baseLineY = height * track.yRatio;

        // Running sweep head advances left -> right continuously
        if (!prefersReducedMotion) {
          const distToTrack = Math.abs(py - baseLineY);
          const speedBoost = distToTrack < 180 ? 1 + (1 - distToTrack / 180) * 0.45 : 1;
          track.sweepX = (track.sweepX + track.speed * speedBoost * dt) % (width + 60);
        }

        const stepX = 3;
        let sweepDotY = baseLineY;

        // Draw trace in small segments so trail opacity & cursor boost stay buttery smooth
        ctx.lineWidth = 1.65;
        ctx.lineJoin = 'round';
        ctx.lineCap = 'round';

        const pointsX: number[] = [];
        const pointsY: number[] = [];

        for (let x = 0; x <= width; x += stepX) {
          const distCursorX = Math.abs(x - px);
          const distCursorY = Math.abs(baseLineY - py);
          const cursorDist = Math.hypot(distCursorX, distCursorY);
          const cursorProximity = Math.max(0, 1 - cursorDist / 260);

          // Cursor subtly pulls the nearest ECG baseline and amplifies QRS waveform height
          const pullY = (py - baseLineY) * cursorProximity * 0.16;
          const amp = track.baseAmp * (1 + cursorProximity * 1.15);

          // Running phase moves continuously over time; nearby cursor increases beat density slightly
          const localFreq = track.beatFreq * (1 + cursorProximity * 0.25);
          const u = x * localFreq - elapsed * (0.48 + ti * 0.08) + track.phaseOffset;
          const sig = ecgMorphology(u);

          const y = baseLineY + pullY - sig * amp;
          pointsX.push(x);
          pointsY.push(y);

          if (Math.abs(x - track.sweepX) <= stepX) {
            sweepDotY = y;
          }
        }

        // Base ambient trace across whole viewport
        ctx.beginPath();
        for (let i = 0; i < pointsX.length; i++) {
          if (i === 0) ctx.moveTo(pointsX[i], pointsY[i]);
          else ctx.lineTo(pointsX[i], pointsY[i]);
        }
        ctx.strokeStyle = `rgba(${activeColor}, ${isDark ? 0.28 : 0.22})`;
        ctx.stroke();

        // Highlighted active sweep segment + cursor-reactive illuminated segment
        const trailLen = 280;
        const sweepStart = track.sweepX - trailLen;

        ctx.beginPath();
        let startedSweep = false;
        for (let i = 0; i < pointsX.length; i++) {
          const x = pointsX[i];
          const inSweep =
            sweepStart >= 0
              ? x >= sweepStart && x <= track.sweepX
              : x <= track.sweepX || x >= width + sweepStart;
          if (inSweep) {
            if (!startedSweep) {
              ctx.moveTo(x, pointsY[i]);
              startedSweep = true;
            } else {
              ctx.lineTo(x, pointsY[i]);
            }
          } else {
            startedSweep = false;
          }
        }
        ctx.strokeStyle = `rgba(${activeColor}, ${isDark ? 0.65 : 0.56})`;
        ctx.lineWidth = 2.0;
        ctx.stroke();

        // Cursor-proximity illuminated ECG segment
        ctx.beginPath();
        let startedCursor = false;
        for (let i = 0; i < pointsX.length; i++) {
          const x = pointsX[i];
          const y = pointsY[i];
          if (Math.hypot(x - px, y - py) < 220) {
            if (!startedCursor) {
              ctx.moveTo(x, y);
              startedCursor = true;
            } else {
              ctx.lineTo(x, y);
            }
          } else {
            startedCursor = false;
          }
        }
        ctx.strokeStyle = `rgba(${activeColor}, ${isDark ? 0.8 : 0.68})`;
        ctx.lineWidth = 2.1;
        ctx.stroke();

        // Active sweep head dot
        if (!prefersReducedMotion && track.sweepX <= width) {
          ctx.beginPath();
          ctx.arc(track.sweepX, sweepDotY, 7, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${activeColor}, 0.22)`;
          ctx.fill();

          ctx.beginPath();
          ctx.arc(track.sweepX, sweepDotY, 3.1, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${activeColor}, 0.92)`;
          ctx.fill();
        }
      }

      // Expanding heartbeat ripples on fast mouse motion or clicks
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rip = ripples[i];
        rip.radius += 2.2;
        rip.alpha *= 0.962;
        if (rip.radius >= rip.maxRadius || rip.alpha < 0.01) {
          ripples.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(rip.x, rip.y, rip.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${rip.color}, ${rip.alpha.toFixed(3)})`;
        ctx.lineWidth = 1.25;
        ctx.stroke();
      }

      animId = window.requestAnimationFrame(render);
    };

    animId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className="reactive-medical-canvas" />;
};
