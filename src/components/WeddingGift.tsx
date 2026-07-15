"use client";

import React, { useState } from "react";
import { Gift, Copy, Check } from "lucide-react";

export default function WeddingGift() {
  const [isOpen, setIsOpen] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const bankDetails = [
    { bank: "BCA", name: "Aldi & Kinar", number: "1234567890", color: "text-blue-400" },
    { bank: "BRI", name: "Aldi & Kinar", number: "0987654321", color: "text-blue-500" },
    { bank: "DANA", name: "Aldi & Kinar", number: "081234567890", color: "text-blue-300" }
  ];

  const handleCopy = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <section className="relative overflow-hidden w-full py-24 px-6 text-foreground flex flex-col items-center">
      <div className="absolute inset-0 bg-primary/95 z-0" />

      <div className="max-w-3xl w-full mx-auto relative z-10 text-center space-y-10">
        <div className="relative">
          <h2 className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-5xl md:text-7xl font-serif text-accent/5 opacity-50 whitespace-nowrap pointer-events-none select-none">
            HADIAH PERNIKAHAN
          </h2>
          <h2 className="font-serif text-4xl md:text-5xl text-accent-light relative z-10">
            Hadiah Pernikahan
          </h2>
        </div>

        <p className="text-foreground/80 font-light leading-relaxed max-w-xl mx-auto">
          Doa Restu Anda merupakan karunia yang sangat berarti bagi kami. Namun jika memberi adalah ungkapan tanda kasih Anda, Anda dapat memberi kado secara cashless.
        </p>

        <div className="w-full flex justify-center">
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="inline-flex items-center gap-2 px-8 py-3 bg-accent text-primary rounded-full hover:bg-accent-light transition-all duration-300 font-medium"
          >
            <Gift size={20} />
            <span>Kirim Gift</span>
          </button>
        </div>

        <div className="w-full min-h-[200px]">
          {isOpen ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-8 mt-8 border-t border-accent/20 animate-in fade-in slide-in-from-bottom-4 duration-500">
              {bankDetails.map((bank, index) => (
                <div 
                  key={bank.bank}
                  className="relative overflow-hidden rounded-xl bg-white/5 backdrop-blur-md border border-accent/20 p-6 flex flex-col items-start text-left space-y-4 hover:border-accent/40 transition-colors duration-300"
                >
                  <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-accent/5 rounded-full blur-2xl pointer-events-none" />
                  <div className="absolute -top-10 -left-10 w-24 h-24 bg-white/5 rounded-full blur-xl pointer-events-none" />

                  <div className="w-full flex justify-between items-center relative z-10">
                    <span className={`font-bold text-xl italic ${bank.color}`}>
                      {bank.bank}
                    </span>
                  </div>

                  <div className="space-y-1 relative z-10">
                    <p className="text-foreground/90 font-medium tracking-wide">
                      {bank.name}
                    </p>
                    <p className="text-2xl font-light font-mono tracking-wider text-accent-light">
                      {bank.number}
                    </p>
                  </div>

                  <button
                    onClick={() => handleCopy(bank.number, index)}
                    className="mt-2 w-full flex items-center justify-center gap-2 py-2 bg-white/10 hover:bg-white/20 rounded-md transition-colors text-sm relative z-10"
                  >
                    {copiedIndex === index ? (
                      <span className="flex items-center gap-2 text-green-400">
                        <Check size={16} />
                        <span>Tersalin!</span>
                      </span>
                    ) : (
                      <span className="flex items-center gap-2 text-accent-light">
                        <Copy size={16} className="text-accent" />
                        <span>Salin No. Rekening</span>
                      </span>
                    )}
                  </button>
                </div>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
