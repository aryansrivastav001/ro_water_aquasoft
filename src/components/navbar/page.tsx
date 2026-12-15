"use client";

import React, { useState, useRef, useEffect } from "react";
import ScrollLink from "@/components/scrollLink/page";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isAnimated, setIsAnimated] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleToggle = () => {
    if (timerRef.current) clearTimeout(timerRef.current);

    if (!isOpen) {
      setIsAnimated(true);
      timerRef.current = setTimeout(() => setIsOpen(true), 300);
    } else {
      setIsOpen(false);
      timerRef.current = setTimeout(() => setIsAnimated(false), 300);
    }
  };

  const handleClose = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setIsOpen(false);
    timerRef.current = setTimeout(() => setIsAnimated(false), 300);
  };

  return (
    <div className="w-full fixed z-50">
      <div
        className={`absolute inset-0 transition-all duration-300 ${isScrolled
          ? "bg-[#F3F3F3]/70 backdrop-blur-sm shadow-md"
          : "bg-[#F3F3F3]"
          }`}
      />
      <div className="relative">
        <div className="container">
          <nav className="flex justify-between items-center px-4 relative">
          {/* Left side logo */}
          <div className="flex items-center space-x-4">
            <img src="/images/waterbrand.png" alt="Logo" style={{ height: "94px", width: "200px", objectFit: "contain" }} />
          </div>

          {/* Center links - hidden on small screens */}
          <div className="hidden md:flex space-x-6 mx-auto">
            <ScrollLink href="#about" className="text-[#414141] font-bold hover:text-sky-800">ABOUT</ScrollLink>
            <ScrollLink href="#why-us" className="text-[#414141] font-bold hover:text-sky-800">WHY US</ScrollLink>
            <ScrollLink href="#what-we-offer" className="text-[#414141] font-bold hover:text-sky-800">WHAT WE OFFER</ScrollLink>
            <ScrollLink href="#process" className="text-[#414141] font-bold hover:text-sky-800">PROCESS</ScrollLink>
          </div>

          {/* Right side button - hidden on small screens */}
          <ScrollLink href="#enquiry" className="hidden md:flex bg-sky-800 border-3 border-[#608D11] px-3 py-1.5 rounded-[10px] w-[150px] h-[36px] items-center justify-center text-[#EFEFEF] text-sm">
            ENQUIRE NOW
          </ScrollLink>

          {/* Hamburger / Cross button */}
          <button
            className="flex md:hidden flex-col justify-center items-center w-10 h-10 gap-1.5 relative z-50"
            onClick={handleToggle}
          >
            <span
              className="block w-6 h-0.5 bg-[#414141] transition-all duration-300"
              style={{
                transform: isAnimated ? "rotate(45deg) translate(4px, 4px)" : "none",
              }}
            ></span>
            <span
              className="block w-6 h-0.5 bg-[#414141] transition-all duration-300"
              style={{
                opacity: isAnimated ? 0 : 1,
              }}
            ></span>
            <span
              className="block w-6 h-0.5 bg-[#414141] transition-all duration-300"
              style={{
                transform: isAnimated ? "rotate(-45deg) translate(4px, -4px)" : "none",
              }}
            ></span>
          </button>

          {/* Overlay */}
          {isOpen && (
            <div
              className="fixed inset-0 bg-black/50 z-40 block md:hidden"
              onClick={handleClose}
            />
          )}

          {/* Offcanvas - right side */}
          <div
            className={`fixed top-0 right-0 h-full w-[280px] bg-[#0a1e3d] z-50 transform transition-transform duration-300 ease-in-out block md:hidden ${isOpen ? "translate-x-0" : "translate-x-full"
              }`}
          >
            {/* Close button */}
            <button
              className="absolute top-4 right-4 text-white text-2xl"
              onClick={handleClose}
            >
              ✕
            </button>

            {/* Offcanvas links */}
            <div className="flex flex-col items-start gap-8 pt-24 px-8">
              <ScrollLink href="#about" className="text-white text-lg" onClick={handleClose}>ABOUT</ScrollLink>
              <ScrollLink href="#why-us" className="text-white text-lg" onClick={handleClose}>WHY US</ScrollLink>
              <ScrollLink href="#what-we-offer" className="text-white text-lg" onClick={handleClose}>WHAT WE OFFER</ScrollLink>
              <ScrollLink href="#process" className="text-white text-lg" onClick={handleClose}>PROCESS</ScrollLink>
              <ScrollLink href="#enquiry" onClick={handleClose} className="bg-[#075985] border-3 border-[#608D11] px-4 py-2 rounded-[13px] w-[160px] h-[40px] flex items-center justify-center text-[#EFEFEF] hover:bg-sky-800 mt-4">
                <p>ENQUIRE NOW</p>
              </ScrollLink>
            </div>
          </div>
        </nav>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
