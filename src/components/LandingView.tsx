/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion } from 'motion/react';
import { Coffee, Flame } from 'lucide-react';
import { db } from "../firebase";
import { collection, addDoc } from "firebase/firestore";

interface LandingViewProps {
  onOrderNowClick: () => void;
  onViewHistoryClick: () => void;
  hasActiveOrders: boolean;
  hasPastOrders: boolean;
}

export default function LandingView({
  onOrderNowClick,
  onViewHistoryClick,
  hasActiveOrders,
  hasPastOrders
}: LandingViewProps) {
   const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  try {
    await addDoc(collection(db, "contacts"), {
      name,
      email,
      createdAt: new Date(),
    });

    alert("Message sent successfully!");

    setName("");
    setEmail("");
  } catch (error) {
    console.error(error);
    alert("Something went wrong.");
  }
};
  return (
    <div className="relative min-h-screen w-full flex items-center justify-center p-0 m-0 bg-cream overflow-hidden">
      
      {/* Top Header / Navigation Overlay */}
      <header className="absolute top-0 left-0 w-full z-20 px-6 md:px-16 py-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary flex items-center justify-center">
            <span className="font-serif text-cream font-bold text-sm">J</span>
          </div>
          <span className="font-serif text-primary font-bold text-lg tracking-tight">Jos Coffee Corner</span>
        </div>
        
        <div className="flex items-center gap-4">
          {hasPastOrders && (
            <button
              onClick={onViewHistoryClick}
              className="text-xs uppercase font-sans tracking-widest text-primary/70 hover:text-primary transition-colors border-b border-primary/20 pb-0.5"
            >
              My Orders
            </button>
          )}
          {hasActiveOrders && (
            <button
              onClick={onViewHistoryClick}
              className="flex items-center gap-1.5 bg-brand-gold/10 text-brand-gold border border-brand-gold/20 px-3 py-1 text-xs uppercase font-mono tracking-wider font-semibold animate-pulse"
            >
              <Flame className="w-3.5 h-3.5 fill-brand-gold" />
              Brewing Live
            </button>
          )}
        </div>
      </header>

      {/* Main Landing Container */}
      <main className="w-full max-w-[1140px] mx-auto px-6 md:px-16 flex flex-col md:flex-row items-center gap-12 md:gap-8 min-h-screen pt-24 pb-12 md:py-0">
        
        {/* Left Column: Content */}
        <section className="flex-1 flex flex-col justify-center items-start text-left z-10 w-full">
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="space-y-4 w-full"
          >
            <div className="space-y-2">
              <span className="block font-sans text-xs font-semibold text-brand-gold uppercase tracking-widest">
                Jos Highland Specialty
              </span>
              <h1 className="font-sans text-5xl md:text-[56px] text-primary max-w-lg leading-[1.1] font-bold tracking-tight">
                Fresh Coffee, Peaceful Moments in Jos
              </h1>
            </div>
            
            <p className="font-sans text-base md:text-lg text-taupe max-w-md opacity-90 leading-relaxed pt-2">
              Enjoy rich coffee, fresh pastries, and a peaceful space to relax, work, or meet with friends in the cool heart of Jos.
            </p>
            
            <div className="pt-6">
              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={onOrderNowClick}
                 className="bg-[#6F4E37] hover:bg-[#5A3825] text-cream px-10 py-4 font-sans text-xs font-bold transition-colors duration-300 flex items-center gap-3 uppercase tracking-widest"
>
  
                <Coffee className="w-4.5 h-4.5 stroke-[2]" />
                Order Now
              </motion.button>
            </div>
            
            {/* Contact Section */}
<section className="mt-12 w-full max-w-lg border-t border-[#6F4E37]/20 pt-10">
  <div className="bg-[#FAF6F0] border border-[#E7D7C5] rounded-2xl p-6 md:p-8 shadow-sm">
    <h2 className="font-sans text-2xl md:text-3xl font-bold text-[#3E2723] mb-3">
      Get in Touch
    </h2>

    <p className="font-sans text-sm md:text-base text-[#6D4C41] leading-relaxed mb-6">
      Send us your name and email, and we will reach out with today’s coffee and pastry options.
    </p>

    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label
          htmlFor="contact-name"
          className="block text-xs font-bold uppercase tracking-widest text-[#6F4E37] mb-2"
        >
          Name
        </label>
        <input
          id="contact-name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name"
          className="w-full rounded-lg border border-[#D9C7B8] bg-white px-4 py-3 font-sans text-sm text-[#3E2723] outline-none focus:border-[#6F4E37]"
        />
      </div>

      <div>
        <label
          htmlFor="contact-email"
          className="block text-xs font-bold uppercase tracking-widest text-[#6F4E37] mb-2"
        >
          Email
        </label>
        <input
          id="contact-email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          className="w-full rounded-lg border border-[#D9C7B8] bg-white px-4 py-3 font-sans text-sm text-[#3E2723] outline-none focus:border-[#6F4E37]"
        />
      </div>

      <button
        type="submit"
        className="w-full bg-[#6F4E37] hover:bg-[#5A3825] text-cream px-6 py-4 font-sans text-xs font-bold uppercase tracking-widest transition-colors duration-300 rounded-lg"
      >
        Send Message
      </button>
   </form>

<a
  href="https://wa.me/2349032340465"
  target="_blank"
  rel="noopener noreferrer"
  className="block text-center text-sm font-sans font-semibold text-[#6F4E37] hover:text-[#5A3825] underline underline-offset-4 mt-4"
>
  Prefer WhatsApp? Chat with us directly
</a>

</div>
</section>

            {/* Flavor Profile Hint / Design System Speciality */}
            <div className="mt-12 md:mt-16 grid grid-cols-2 gap-6 pt-10 border-t border-primary/10 w-full max-w-sm">
              <div>
                <h4 className="font-sans text-xs font-semibold text-brand-gold uppercase tracking-widest mb-1.5">
                  Misty Origins
                </h4>
                <p className="font-sans text-sm text-taupe/80 leading-relaxed">
                  Altitude grown beans from Plateau State.
                </p>
              </div>
              <div>
                <h4 className="font-sans text-xs font-semibold text-brand-gold uppercase tracking-widest mb-1.5">
                  Artisanal Bake
                </h4>
                <p className="font-sans text-sm text-taupe/80 leading-relaxed">
                  Hand-rolled pastries made every morning.
                </p>
              </div>
            </div>
          </motion.div>
          </section>
        {/* Right Column: Visual */}
        <section className="flex-1 h-full w-full relative flex items-center justify-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.98, x: 20 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
            className="relative w-full aspect-[4/5] md:h-[520px] max-w-[420px] border border-primary/10 bg-soft-bg overflow-hidden group shadow-xl shadow-primary/5"
          >
            {/* Large Brand Image */}
            <img 
              className="w-full h-full object-cover grayscale-[0.1] contrast-[1.03] group-hover:scale-105 transition-transform duration-[1500s] ease-out" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCV-L7rJ8p7B0v2Bkz17ZF8_7nD2Q5pZTlqTTWj2sKyidt68GnvBJtueYkAZLiYF_VmBSEzDipZto3WdFj9IFFxmC7DoF08xH4BFS9scswKxWAKPQPrCmZ7bwV6bVj7KxjTxye4a2XG2ZWNrId3rxWoOf2E4tDPOEs5y3PFA1nOrYtJP5kNfANtTeIhAfKmd0CMSbK2XacGvkfFjnRLrxN-59f5tbgh5hgMNS-N55phlfOGt7FcruyBXsfMCK0Dgg4RVQ04_u9qI58j"
              alt="Sophisticated interior of Jos Coffee Corner with rich wooden textures and steaming cup of coffee next to butter croissants"
              referrerPolicy="no-referrer"
            />
            
            {/* Bottom-right Accent Icon Square Badge */}
            <div className="absolute bottom-0 right-0 bg-brand-gold p-4 flex items-center justify-center transform translate-x-0 translate-y-0">
              <Coffee className="text-white w-6 h-6 stroke-[1.5]" />
            </div>
            
            {/* Gold Corner Accent (Top-Left) */}
            <div className="absolute top-6 left-6 border-l-4 border-t-4 border-brand-gold w-10 h-10"></div>
          </motion.div>

          {/* Floating Label for Architectural Feel */}
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="absolute -bottom-6 left-4 md:left-12 bg-white p-5 border border-primary/5 flex flex-col items-start gap-1 shadow-md z-10"
          >
            <span className="font-serif text-2xl font-bold text-primary leading-none">01</span>
            <span className="font-sans text-[10px] font-semibold text-taupe/80 uppercase tracking-widest">
              The Coffee House Gallery
            </span>
          </motion.div>
        </section>
      </main>

      {/* Visual Background Accents (Minimalist) */}
      <div className="fixed top-0 right-0 w-1/3 h-screen bg-primary/2 -z-10 pointer-events-none hidden lg:block"></div>
      
      {/* Huge text overlaying the background */}
      <div className="absolute bottom-12 left-12 opacity-[0.03] pointer-events-none -z-10 select-none hidden md:block">
        <h2 className="font-serif text-[130px] font-bold leading-none text-primary whitespace-nowrap tracking-wide">
          JOS HIGHLANDS
        </h2>
      </div>
    </div>
  );
}
