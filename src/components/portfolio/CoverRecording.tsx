import { useEffect, useRef, useState, type RefObject } from 'react';
import type { ScreenRecording } from '@/data/projects';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { cn } from '@/lib/cn';

/** Crossfade between the poster and the recording. Keep in step with duration-500 below. */
const FADE_MS = 500;
/** How long a cover has to rest in the middle of a touch screen before its recording loads. */
const DWELL_MS = 350;

/** Android's Data Saver. The property is missing from lib.dom, and from Safari and Firefox. */
function wantsLessData(): boolean {
  return (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true;
}

/** True once the element has rested in the middle band of the viewport for DWELL_MS. */
function useCentred(ref: RefObject<Element>, enabled: boolean): boolean {
  const [centred, setCentred] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!enabled || !node) return;

    let timer = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        window.clearTimeout(timer);
        if (entry?.isIntersecting) timer = window.setTimeout(() => setCentred(true), DWELL_MS);
        else setCentred(false);
      },
      { rootMargin: '-40% 0px -40% 0px' },
    );
    observer.observe(node);

    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
      setCentred(false);
    };
  }, [ref, enabled]);

  return centred;
}

/**
 * A project's screen recording over its poster. The page only loads the poster; the <video> is
 * created, and its file fetched, the first time it is needed: under the mouse on desktop, while the
 * cover rests in the middle of the screen on touch devices. Reduced motion keeps the poster, and so
 * does Data Saver on touch.
 */
export function CoverRecording({
  recording,
  hovered,
  onPosterError,
}: {
  recording: ScreenRecording;
  hovered: boolean;
  onPosterError: () => void;
}) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [video, setVideo] = useState<HTMLVideoElement | null>(null);
  const [armed, setArmed] = useState(false);
  const [playing, setPlaying] = useState(false);
  const coarse = useMediaQuery('(pointer: coarse)');
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)');
  const centred = useCentred(boxRef, coarse && !reduced && !wantsLessData());
  const active = !reduced && (coarse ? centred : hovered);

  useEffect(() => {
    if (active) setArmed(true);
  }, [active]);

  useEffect(() => {
    if (!video) return;
    if (active) {
      // A refused play() (iOS Low Power Mode) just leaves the poster up.
      video.play().catch(() => {});
      return;
    }
    // Let the fade back to the poster finish, then rewind for the next visit.
    const timer = window.setTimeout(() => {
      video.pause();
      video.currentTime = 0;
    }, FADE_MS);
    return () => window.clearTimeout(timer);
  }, [active, video]);

  return (
    // 16:10, the shape of the 1280×800 recording.
    <div ref={boxRef} className="relative aspect-[16/10]">
      <img
        src={recording.poster}
        alt=""
        loading="lazy"
        decoding="async"
        onError={onPosterError}
        className="size-full object-cover object-top"
      />
      {armed ? (
        <video
          ref={setVideo}
          poster={recording.poster}
          muted
          loop
          playsInline
          preload="none"
          onPlaying={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          className={cn(
            'absolute inset-0 size-full object-cover object-top transition-opacity duration-500 ease-out',
            active && playing ? 'opacity-100' : 'opacity-0',
          )}
        >
          <source src={recording.webm} type="video/webm" />
          <source src={recording.mp4} type="video/mp4" />
        </video>
      ) : null}
    </div>
  );
}
