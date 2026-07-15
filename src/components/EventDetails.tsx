"use client";

import { useEffect, useState } from "react";
import { MapPin, Calendar, Clock } from "lucide-react";

const TARGET_DATE = new Date("2026-10-10T09:00:00+07:00").getTime();

export default function EventDetails() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const difference = TARGET_DATE - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000),
        });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section 
      className="relative overflow-hidden w-full min-h-screen text-foreground flex flex-col items-center justify-center py-24 px-6"
    >

      {/* Dark overlay for readability */}
      <div className="absolute inset-0 bg-primary/85 z-0"></div>

      <div className="max-w-4xl w-full mx-auto text-center space-y-16 relative z-10">
        
        {/* Intro */}
        <div className="space-y-6">
          <p className="text-accent uppercase tracking-[0.2em] text-sm md:text-base font-light">
            Awal dari Selamanya
          </p>
          <h2 className="font-serif text-4xl md:text-6xl text-accent-light leading-snug">
            Kami mengundang Anda untuk merayakan hari spesial kami.
          </h2>
        </div>

        {/* Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 pt-8 border-t border-accent/20">
          <div className="flex flex-col items-center gap-4">
            <div className="w-12 h-12 rounded-full border border-accent/30 flex items-center justify-center text-accent">
              <Calendar strokeWidth={1.5} />
            </div>
            <h3 className="font-serif text-xl text-accent-light">Tanggal</h3>
            <p className="font-light text-foreground/80">
              Sabtu,<br />10 Oktober 2026
            </p>
          </div>

          <div className="flex flex-col items-center gap-4">
            <div className="w-12 h-12 rounded-full border border-accent/30 flex items-center justify-center text-accent">
              <Clock strokeWidth={1.5} />
            </div>
            <h3 className="font-serif text-xl text-accent-light">Waktu</h3>
            <p className="font-light text-foreground/80">
              09:00 WIB - Selesai
            </p>
          </div>

          <div className="flex flex-col items-center gap-4">
            <div className="w-12 h-12 rounded-full border border-accent/30 flex items-center justify-center text-accent">
              <MapPin strokeWidth={1.5} />
            </div>
            <h3 className="font-serif text-xl text-accent-light">Tempat</h3>
            <p className="font-light text-foreground/80">
              Grand Ballroom<br />Hotel Indonesia, Jakarta
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="pt-8">
          <a
            href="https://maps.google.com/?q=Hotel+Indonesia+Kempinski+Jakarta"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-8 py-4 bg-accent text-primary font-medium tracking-widest uppercase text-sm hover:bg-accent-light transition-colors duration-300 rounded-sm"
          >
            Buka Peta
          </a>
        </div>

        {/* Countdown */}
        <div className="pt-16 border-t border-accent/20">
          <h3 className="text-accent uppercase tracking-widest mb-8 font-light text-sm">Menuju Hari Bahagia Kami</h3>
          <div className="flex justify-center gap-4 md:gap-8 font-serif text-3xl md:text-5xl text-accent-light">
            <div className="flex flex-col items-center">
              <span>{String(timeLeft.days).padStart(2, '0')}</span>
              <span className="text-xs font-sans tracking-widest text-accent uppercase mt-2 font-light">Hari</span>
            </div>
            <span className="text-accent/50">:</span>
            <div className="flex flex-col items-center">
              <span>{String(timeLeft.hours).padStart(2, '0')}</span>
              <span className="text-xs font-sans tracking-widest text-accent uppercase mt-2 font-light">Jam</span>
            </div>
            <span className="text-accent/50">:</span>
            <div className="flex flex-col items-center">
              <span>{String(timeLeft.minutes).padStart(2, '0')}</span>
              <span className="text-xs font-sans tracking-widest text-accent uppercase mt-2 font-light">Menit</span>
            </div>
            <span className="text-accent/50">:</span>
            <div className="flex flex-col items-center">
              <span>{String(timeLeft.seconds).padStart(2, '0')}</span>
              <span className="text-xs font-sans tracking-widest text-accent uppercase mt-2 font-light">Detik</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
