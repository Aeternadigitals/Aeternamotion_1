"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";


const FRAME_COUNT = 220;

export default function HeroSequence() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const imageSequence = useRef({ frame: 0 });

  const drawFrame = (frameIndex: number) => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    const img = imagesRef.current[frameIndex];
    if (!canvas || !context || !img || !img.complete) return;

    const cw = window.innerWidth;
    const ch = window.innerHeight;
    const dpr = window.devicePixelRatio || 1;
    
    canvas.width = cw * dpr;
    canvas.height = ch * dpr;
    
    // Reset transform matrix before scaling to prevent cumulative zooming/blurring bugs
    context.setTransform(1, 0, 0, 1, 0, 0);
    context.scale(dpr, dpr);

    const imgAspect = img.width / img.height;
    const canvasAspect = cw / ch;
    let drawWidth, drawHeight, drawX, drawY;

    if (canvasAspect > imgAspect) {
      drawWidth = cw;
      drawHeight = cw / imgAspect;
      drawX = 0;
      drawY = (ch - drawHeight) / 2;
    } else {
      drawWidth = ch * imgAspect;
      drawHeight = ch;
      drawX = (cw - drawWidth) / 2;
      drawY = 0;
    }

    context.clearRect(0, 0, cw, ch);
    context.drawImage(img, drawX, drawY, drawWidth, drawHeight);
  };

  useEffect(() => {
    // Preload all images to prevent flickering
    const images: HTMLImageElement[] = [];
    for (let i = 1; i <= FRAME_COUNT; i++) {
      const img = new Image();
      const paddedIndex = i.toString().padStart(4, "0");
      img.src = `/images/sequence/frame_${paddedIndex}.jpg`;
      images.push(img);
    }
    imagesRef.current = images;

    const renderFirstFrame = () => drawFrame(0);

    images[0].onload = renderFirstFrame;
    window.addEventListener("resize", renderFirstFrame);
    
    return () => {
      window.removeEventListener("resize", renderFirstFrame);
    };
  }, []);

  useGSAP(() => {
    gsap.registerPlugin(ScrollTrigger);
    const render = () => drawFrame(Math.round(imageSequence.current.frame));

    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom bottom", 
        scrub: 1,
      },
    });

    timeline.to(imageSequence.current, {
      frame: FRAME_COUNT - 1,
      snap: "frame",
      ease: "none",
      onUpdate: render,
    });

    if (textRef.current) {
      gsap.to(textRef.current, {
        opacity: 0,
        y: -50,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "33% top",
          scrub: true,
        },
      });
    }
  }, { scope: sectionRef });

  return (
    // -mb-[100vh] forces the next section (EventDetails) to overlap this section
    // by 100vh. This means EventDetails will slide up and cover the screen BEFORE
    // the image sequence finishes looping through all 220 frames.
    <section ref={sectionRef} className="relative w-full h-[300vh] bg-black -mb-[100vh]">
      <div className="sticky top-0 left-0 w-full h-screen overflow-hidden">
        <canvas
          ref={canvasRef}
          className="w-full h-full object-cover"
          style={{ width: "100%", height: "100%" }}
        />
        
        <div 
          ref={textRef}
          className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none text-center px-4"
        >
          <h2 className="text-accent text-sm md:text-base uppercase tracking-[0.3em] mb-4 font-sans font-light">
            You Are Invited to the Wedding of
          </h2>
          <h1 className="text-white text-5xl md:text-7xl lg:text-8xl font-serif leading-tight text-shadow-lg">
            Aldi & Kinar
          </h1>
        </div>
        
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/50 text-sm tracking-widest font-sans flex flex-col items-center gap-2">
          <span>SCROLL TO ENTER</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-white/50 to-transparent"></div>
        </div>
      </div>
    </section>
  );
}
