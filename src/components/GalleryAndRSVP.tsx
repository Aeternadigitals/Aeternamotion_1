"use client";

import React, { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";


export default function GalleryAndRSVP() {
  const sectionRef = useRef<HTMLElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);
  
  const [formData, setFormData] = useState({
    name: "",
    attendance: "yes",
    message: "",
  });

  useGSAP(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (galleryRef.current) {
      const items = galleryRef.current.querySelectorAll('.gallery-item');
      
      gsap.fromTo(items, 
        { 
          opacity: 0,
          y: 50 
        },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: 0.2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: galleryRef.current,
            start: "top 80%",
          }
        }
      );
    }
  }, { scope: sectionRef });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Terima kasih atas konfirmasinya! Kami sangat menantikan kehadiran Anda.");
    setFormData({ name: "", attendance: "yes", message: "" });
  };

  return (
    <section 
      ref={sectionRef} 
      className="relative overflow-hidden w-full py-24 px-6 text-foreground"
    >

      {/* Dark overlay for readability */}
      <div className="absolute inset-0 bg-primary/90 z-0"></div>

      <div className="max-w-6xl mx-auto space-y-32 relative z-10">
        
        {/* Gallery */}
        <div className="space-y-12">
          <div className="text-center space-y-4">
            <h2 className="font-serif text-4xl md:text-5xl text-accent-light">Momen</h2>
            <p className="font-light text-foreground/80 tracking-widest text-sm uppercase">Sekilas tentang perjalanan kami</p>
          </div>

          <div ref={galleryRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {/* Gallery Items - Using frames from the sequence as placeholders */}
            {[
              "Couples_hands_intertwined_202607122231.jpeg",
              "Couple_at_subway_doors_202607122231.jpeg",
              "Couple_sitting_on_subway_bench_202607122231.jpeg",
              "Couple_standing_among_flowers_202607122231.jpeg",
              "Couple_standing_in_subway_202607122231.jpeg",
              "Couple_walking_through_subway_car_202607122231.jpeg"
            ].map((fileName, index) => (
              <div 
                key={index} 
                className={`gallery-item relative w-full overflow-hidden rounded-sm border border-accent/10 ${
                  index === 0 || index === 3 ? "aspect-square" : "aspect-[4/5]"
                }`}
              >
                <img 
                  src={`/images/prewed/${fileName}`} 
                  alt={`Momen galeri ${index + 1}`} 
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent opacity-0 hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                  <span className="text-accent-light font-serif text-xl">Momen {index + 1}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RSVP Form */}
        <div className="max-w-2xl mx-auto bg-primary/60 backdrop-blur-md border border-accent/20 p-8 md:p-16 shadow-2xl rounded-sm">
          <div className="text-center space-y-4 mb-12">
            <h2 className="font-serif text-4xl text-accent-light">RSVP</h2>
            <p className="font-light text-foreground/80">Mohon konfirmasi sebelum 10 September 2026</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label htmlFor="name" className="text-sm tracking-wider uppercase text-accent/80">Nama Lengkap</label>
              <input
                type="text"
                id="name"
                required
                className="w-full bg-transparent border-b border-accent/30 py-3 text-foreground focus:outline-none focus:border-accent transition-colors font-light placeholder:text-foreground/20"
                placeholder="Masukkan nama Anda"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm tracking-wider uppercase text-accent/80 block mb-3">Apakah Anda akan hadir?</label>
              <div className="flex gap-6">
                <label className="flex items-center gap-3 cursor-pointer group">
                  <div className={`w-5 h-5 rounded-full border flex items-center justify-center transition-colors ${formData.attendance === 'yes' ? 'border-accent' : 'border-accent/30 group-hover:border-accent/60'}`}>
                    {formData.attendance === 'yes' && <div className="w-3 h-3 bg-accent rounded-full" />}
                  </div>
                  <input 
                    type="radio" 
                    className="hidden" 
                    checked={formData.attendance === 'yes'}
                    onChange={() => setFormData({...formData, attendance: 'yes'})}
                  />
                  <span className="font-light">Ya, dengan senang hati</span>
                </label>
                
                <label className="flex items-center gap-3 cursor-pointer group">
                  <div className={`w-5 h-5 rounded-full border flex items-center justify-center transition-colors ${formData.attendance === 'no' ? 'border-accent' : 'border-accent/30 group-hover:border-accent/60'}`}>
                    {formData.attendance === 'no' && <div className="w-3 h-3 bg-accent rounded-full" />}
                  </div>
                  <input 
                    type="radio" 
                    className="hidden" 
                    checked={formData.attendance === 'no'}
                    onChange={() => setFormData({...formData, attendance: 'no'})}
                  />
                  <span className="font-light">Maaf, tidak bisa hadir</span>
                </label>
              </div>
            </div>

            <div className="space-y-2 pt-4">
              <label htmlFor="message" className="text-sm tracking-wider uppercase text-accent/80">Doa untuk kedua mempelai</label>
              <textarea
                id="message"
                rows={4}
                className="w-full bg-transparent border-b border-accent/30 py-3 text-foreground focus:outline-none focus:border-accent transition-colors font-light resize-none placeholder:text-foreground/20"
                placeholder="Tinggalkan pesan..."
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
              />
            </div>

            <div className="pt-8">
              <button
                type="submit"
                className="w-full bg-accent text-primary py-4 font-medium tracking-widest uppercase text-sm hover:bg-accent-light transition-colors duration-300"
              >
                Kirim Konfirmasi
              </button>
            </div>
          </form>
        </div>

      </div>
    </section>
  );
}
