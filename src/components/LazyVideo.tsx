import { useState, useEffect, useRef } from "react";

type LazyVideoProps = {
  src: string;
  poster?: string;
  className?: string;
  ariaLabel?: string;
};

export function LazyVideo({ src, poster, className, ariaLabel }: LazyVideoProps) {
  const [inView, setInView] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" } // load slightly before it scrolls into view
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={videoRef}
      src={inView ? src : undefined}
      poster={poster}
      preload="none"
      autoPlay
      loop
      muted
      playsInline
      aria-label={ariaLabel}
      className={className}
    />
  );
}
