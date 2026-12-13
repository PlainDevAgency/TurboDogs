import { RefObject, useEffect, useState } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';

const MASCOT_SRC =
  '/assets/aistudio/cartoon-hot-dog-character-retro-260nw-2717185165_e59e40b7.png';

function useCutoutMascotSrc(src: string): { resolvedSrc: string; isCutout: boolean } {
  const [resolvedSrc, setResolvedSrc] = useState<string>(src);
  const [isCutout, setIsCutout] = useState<boolean>(false);

  useEffect(() => {
    let cancelled = false;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        ctx.drawImage(img, 0, 0);
        const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const { data, width, height } = imgData;

        const isNearWhite = (idx: number) =>
          data[idx] > 236 && data[idx + 1] > 236 && data[idx + 2] > 236;

        const visited = new Uint8Array(width * height);
        const queue: number[] = [];

        const enqueueIfWhite = (x: number, y: number) => {
          if (x < 0 || x >= width || y < 0 || y >= height) return;
          const pos = y * width + x;
          if (visited[pos]) return;
          const idx = pos * 4;
          if (isNearWhite(idx)) {
            visited[pos] = 1;
            queue.push(pos);
          }
        };

        for (let x = 0; x < width; x++) {
          enqueueIfWhite(x, 0);
          enqueueIfWhite(x, height - 1);
        }
        for (let y = 0; y < height; y++) {
          enqueueIfWhite(0, y);
          enqueueIfWhite(width - 1, y);
        }

        let head = 0;
        while (head < queue.length) {
          const pos = queue[head++];
          const px = pos % width;
          const py = (pos - px) / width;
          const idx = pos * 4;
          data[idx + 3] = 0;

          enqueueIfWhite(px + 1, py);
          enqueueIfWhite(px - 1, py);
          enqueueIfWhite(px, py + 1);
          enqueueIfWhite(px, py - 1);
        }

        for (let y = 1; y < height - 1; y++) {
          for (let x = 1; x < width - 1; x++) {
            const pos = y * width + x;
            if (visited[pos]) continue;
            const hasClearedNeighbor =
              visited[pos - 1] ||
              visited[pos + 1] ||
              visited[pos - width] ||
              visited[pos + width];
            if (hasClearedNeighbor) {
              const idx = pos * 4;
              const brightness = (data[idx] + data[idx + 1] + data[idx + 2]) / 3;
              if (brightness > 215) {
                data[idx + 3] = Math.round(data[idx + 3] * 0.35);
              }
            }
          }
        }

        ctx.putImageData(imgData, 0, 0);
        const cutoutUrl = canvas.toDataURL('image/png');
        if (!cancelled) {
          setResolvedSrc(cutoutUrl);
          setIsCutout(true);
        }
      } catch {
        // Fallback to original PNG
      }
    };
    img.src = src;

    return () => {
      cancelled = true;
    };
  }, [src]);

  return { resolvedSrc, isCutout };
}

interface AnchorCoords {
  startX: number;
  startY: number;
  endX: number;
  endY: number;
  scrollDistance: number;
}

interface ScrollMascotProps {
  stageRef: RefObject<HTMLDivElement | null>;
  heroAnchorRef: RefObject<HTMLDivElement | null>;
  builderAnchorRef: RefObject<HTMLDivElement | null>;
}

export function ScrollMascot({
  stageRef,
  heroAnchorRef,
  builderAnchorRef,
}: ScrollMascotProps) {
  const prefersReducedMotion = useReducedMotion();
  const { resolvedSrc, isCutout } = useCutoutMascotSrc(MASCOT_SRC);
  const { scrollY } = useScroll();

  const [coords, setCoords] = useState<AnchorCoords>({
    startX: 760,
    startY: 160,
    endX: 120,
    endY: 640,
    scrollDistance: 460,
  });

  useEffect(() => {
    const measure = () => {
      const stage = stageRef.current;
      const heroEl = heroAnchorRef.current;
      const builderEl = builderAnchorRef.current;
      if (!stage || !heroEl || !builderEl) return;

      const stageRect = stage.getBoundingClientRect();
      const heroRect = heroEl.getBoundingClientRect();
      const builderRect = builderEl.getBoundingClientRect();

      const startX = heroRect.left - stageRect.left + heroRect.width / 2;
      const startY = heroRect.top - stageRect.top + heroRect.height / 2;
      const endX = builderRect.left - stageRect.left + builderRect.width / 2;
      const endY = builderRect.top - stageRect.top + builderRect.height / 2;
      const scrollDistance = Math.max(260, endY - startY + 60);

      setCoords({ startX, startY, endX, endY, scrollDistance });
    };

    measure();
    const ro = new ResizeObserver(measure);
    if (stageRef.current) ro.observe(stageRef.current);
    if (heroAnchorRef.current) ro.observe(heroAnchorRef.current);
    if (builderAnchorRef.current) ro.observe(builderAnchorRef.current);
    window.addEventListener('resize', measure);

    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [stageRef, heroAnchorRef, builderAnchorRef]);

  const smoothScroll = useSpring(scrollY, {
    stiffness: 130,
    damping: 24,
    mass: 0.4,
  });

  // Walk smoothly from Hero right anchor down to Builder left anchor
  const x = useTransform(smoothScroll, (yVal) => {
    if (prefersReducedMotion) return coords.startX;
    const progress = Math.min(Math.max(yVal / coords.scrollDistance, 0), 1);
    return coords.startX + (coords.endX - coords.startX) * progress;
  });

  const y = useTransform(smoothScroll, (yVal) => {
    if (prefersReducedMotion) return coords.startY;
    const progress = Math.min(Math.max(yVal / coords.scrollDistance, 0), 1);
    const bounce = Math.abs(Math.sin(progress * Math.PI * 5)) * -22;
    return coords.startY + (coords.endY - coords.startY) * progress + bounce;
  });

  const rotate = useTransform(smoothScroll, (yVal) => {
    if (prefersReducedMotion) return 0;
    const progress = Math.min(Math.max(yVal / coords.scrollDistance, 0), 1);
    if (progress <= 0.01 || progress >= 0.99) return 0;
    return Math.sin(progress * Math.PI * 5) * 9;
  });

  const scale = useTransform(smoothScroll, (yVal) => {
    if (prefersReducedMotion) return 1;
    const progress = Math.min(Math.max(yVal / coords.scrollDistance, 0), 1);
    // Slightly larger in Hero, settles neatly into Builder landing spot
    return 1 - progress * 0.18;
  });

  const shadowScale = useTransform(smoothScroll, (yVal) => {
    if (prefersReducedMotion) return 1;
    const progress = Math.min(Math.max(yVal / coords.scrollDistance, 0), 1);
    const bounce = Math.abs(Math.sin(progress * Math.PI * 5));
    return 1 - bounce * 0.28;
  });

  return (
    <motion.div
      style={{
        left: 0,
        top: 0,
        x,
        y,
        rotate,
        scale,
        translateX: '-50%',
        translateY: '-50%',
      }}
      className="absolute z-30 flex flex-col items-center justify-center select-none pointer-events-none will-change-transform"
    >
      <div
        className={`relative ${
          prefersReducedMotion ? '' : 'animate-mascot-idle'
        }`}
      >
        <div
          aria-hidden="true"
          className="absolute inset-4 rounded-full bg-[#62FF00]/25 blur-2xl"
        />
        <img
          src={resolvedSrc}
          alt="Turbo Dogs walking cartoon hot dog mascot"
          referrerPolicy="no-referrer"
          className={`relative w-52 sm:w-60 md:w-68 lg:w-72 h-auto object-contain drop-shadow-[0_18px_28px_rgba(15,23,42,0.4)] ${
            isCutout
              ? ''
              : 'rounded-full bg-white p-3 border-4 border-[#62FF00]'
          }`}
        />
      </div>

      <motion.div
        aria-hidden="true"
        style={{ scaleX: shadowScale, scaleY: shadowScale }}
        className="w-32 h-3.5 -mt-3 rounded-full bg-slate-950/30 blur-[3px]"
      />
    </motion.div>
  );
}
