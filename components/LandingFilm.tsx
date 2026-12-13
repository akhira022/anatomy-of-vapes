"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

const FILM_LABEL =
  "คลิปอธิบายส่วนประกอบบุหรี่ไฟฟ้าและผลต่อร่างกาย";

export function LandingFilm() {
  const reduceMotion = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || reduceMotion || failed) return;

    video.muted = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          void video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.4 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [reduceMotion, failed]);

  return (
    <section
      aria-labelledby="film-heading"
      className="border-t border-border bg-background px-0 py-14 sm:px-6 sm:py-20 xl:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-0 xl:max-w-6xl">
        <h2
          id="film-heading"
          className="font-heading text-2xl font-bold tracking-tight text-textPrimary sm:text-3xl xl:text-4xl"
        >
          ดูไส้ในก่อนเข้าเรียน
        </h2>
        <p className="mt-3 max-w-[68ch] text-sm leading-relaxed text-textSecondary sm:text-base">
          คลิปนาทีครึ่ง พาดูชิ้นส่วนของบุหรี่ไฟฟ้าและผลต่อร่างกาย
          เปิดเสียงได้จากแถบควบคุม
        </p>
      </div>

      <div className="mx-auto mt-8 max-w-[90rem] sm:mt-10">
        {failed ? (
          <p
            role="alert"
            className="mx-4 rounded-2xl border border-border bg-card px-5 py-8 text-sm leading-relaxed text-textPrimary sm:mx-0 sm:text-base"
          >
            โหลดคลิปไม่สำเร็จ รีเฟรชหน้าแล้วลองอีกครั้ง
          </p>
        ) : (
          <video
            ref={videoRef}
            className="aspect-video w-full bg-black shadow-popup focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring sm:rounded-2xl sm:border sm:border-border"
            controls
            playsInline
            muted
            loop={!reduceMotion}
            preload="metadata"
            poster="/media/home-poster.jpg"
            aria-label={FILM_LABEL}
            onError={() => setFailed(true)}
          >
            <source src="/media/home.mp4" type="video/mp4" />
          </video>
        )}
      </div>
    </section>
  );
}
