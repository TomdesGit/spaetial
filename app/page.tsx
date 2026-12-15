'use client';

import { useEffect, useRef, useState } from 'react';

export default function Home() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoFailed, setVideoFailed] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) {
      return;
    }

    let active = true;
    const playVideo = async () => {
      try {
        await video.play();
      } catch {
        if (active) {
          setVideoFailed(true);
        }
      }
    };

    // Try autoplay once. If it fails, display the fallback image permanently.
    playVideo();
    return () => {
      active = false;
    };
  }, []);

  return (
    <main className="landing">
      <video
        ref={videoRef}
        className={`landing__video ${videoFailed ? 'landing__video--hidden' : ''}`}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster="/spaetial-hero-fallback.jpg"
        controls={false}
        aria-hidden="true"
        onError={() => setVideoFailed(true)}
      >
        <source src="/spætial-hero.mp4" type="video/mp4" onError={() => setVideoFailed(true)} />
      </video>

      {videoFailed && (
        <div className="landing__fallback" aria-hidden="true">
          <img src="/spaetial-hero-fallback.jpg" alt="Spaetial background" />
        </div>
      )}

      <div className="landing__overlay" />

      <div className="landing__content">
        <div className="logo logo--svg" data-nosnippet="true">
          <img src="/logo-spaetial.svg" alt="Spaetial" className="logo__img" />
        </div>
        <h1>Studio de design sonore spatialisé<br/>
        Expériences d'écoute immersives</h1>
        <a className="contact-link" href="mailto:contact@spaetial.fr">Contact</a>
      </div>
    </main>
  );
}
