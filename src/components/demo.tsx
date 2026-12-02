"use client";

import { useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";

/** While the recording is between `from` and `to` seconds, the camera moves in on the point (x, y). */
export type Cue = { from: number; to: number; x: number; y: number; z: number };
/** From `t` seconds on, the bar under the recording says what is happening. */
export type Step = { t: number; text: string };

/**
 * A real recording of the product in a thin window frame. It plays while it is
 * on screen, moves in on the part being used, and says what each step is.
 */
export function Demo({
  name,
  label,
  url,
  cues = [],
  steps = [],
  rate = 1.4,
  className,
}: {
  name: string;
  label: string;
  url: string;
  cues?: Cue[];
  steps?: Step[];
  /** Playback speed. Recordings are made at a human pace and shown a little faster. */
  rate?: number;
  className?: string;
}) {
  const reduced = useReducedMotion();
  const video = useRef<HTMLVideoElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const [cue, setCue] = useState(-1);
  const [step, setStep] = useState(0);
  // The last place the camera looked, so it pulls back from there and not from the middle.
  const [origin, setOrigin] = useState({ x: 0.5, y: 0.5 });

  useEffect(() => {
    const v = video.current;
    if (!v || reduced) return;
    v.defaultPlaybackRate = rate;
    v.playbackRate = rate;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.15 },
    );
    // Watch the frame, not the video: the video grows past its frame when the camera moves in.
    if (frame.current) io.observe(frame.current);
    let raf = 0;
    let last = -1;
    const tick = () => {
      const t = v.currentTime;
      const c = cues.findIndex((q) => t >= q.from && t < q.to);
      if (c !== last) {
        last = c;
        setCue(c);
        if (c >= 0) setOrigin({ x: cues[c].x, y: cues[c].y });
      }
      let s = 0;
      steps.forEach((q, i) => {
        if (t >= q.t) s = i;
      });
      setStep(s);
      if (bar.current && v.duration) bar.current.style.transform = `scaleX(${t / v.duration})`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [cues, steps, rate, reduced]);

  const z = cue >= 0 ? cues[cue].z : 1;
  return (
    <figure className={`relative m-0 ${className ?? ""}`}>
      <div className="overflow-hidden rounded-[10px] border border-night-line bg-night-2 shadow-[0_40px_120px_-20px_rgba(0,0,0,0.65)] sm:rounded-[14px]">
        <div className="flex h-8 items-center gap-3 border-b border-night-line px-3 sm:h-9 sm:px-4">
          <span aria-hidden="true" className="flex gap-1.5">
            <i className="block h-2.5 w-2.5 rounded-full bg-[#2c2c33]" />
            <i className="block h-2.5 w-2.5 rounded-full bg-[#2c2c33]" />
            <i className="block h-2.5 w-2.5 rounded-full bg-[#2c2c33]" />
          </span>
          <span className="min-w-0 truncate font-mono text-[11px] text-snow-2 sm:text-[12px]">{url}</span>
        </div>
        <div ref={frame} className="relative aspect-[16/10] overflow-hidden">
          <video
            ref={video}
            src={`/demos/${name}.mp4`}
            poster={`/demos/${name}.jpg`}
            aria-label={label}
            muted
            loop
            playsInline
            controls={reduced ?? false}
            preload="auto"
            className="block h-full w-full transition-transform duration-[600ms] ease-[cubic-bezier(0.65,0,0.35,1)]"
            style={{ transform: `scale(${z})`, transformOrigin: `${origin.x * 100}% ${origin.y * 100}%` }}
          />
        </div>
        {steps.length > 0 && (
          <div className="relative border-t border-night-line">
            <span ref={bar} aria-hidden="true" className="absolute inset-x-0 top-[-1px] block h-px origin-left scale-x-0 bg-indigo-light" />
            <p aria-hidden="true" className="flex min-h-11 items-center gap-3 px-3 py-2.5 font-mono text-[12px] text-snow-2 sm:px-4 sm:text-[13px]">
              <span className="text-indigo-light">
                {step + 1}/{steps.length}
              </span>
              <span key={step} className="step text-snow">
                {steps[step].text}
              </span>
            </p>
          </div>
        )}
      </div>
    </figure>
  );
}
