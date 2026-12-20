'use client';

import React, { useEffect, useState, useRef } from 'react';
import ScrollLink from "@/components/scrollLink/page";

function useCounter(end: number, duration: number = 2000, suffix: string = '') {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // Reset and trigger animation whenever it enters the viewport
          setCount(0);
          let startTime: number | null = null;
          let animationFrameId: number;

          const animate = (timestamp: number) => {
            if (!startTime) startTime = timestamp;
            const progress = timestamp - startTime;
            const percentage = Math.min(progress / duration, 1);
            
            // easeOutExpo
            const currentCount = percentage === 1 ? end : Math.floor(end * (1 - Math.pow(2, -10 * percentage)));

            setCount(currentCount);

            if (percentage < 1) {
              animationFrameId = requestAnimationFrame(animate);
            }
          };

          animationFrameId = requestAnimationFrame(animate);

          return () => {
            cancelAnimationFrame(animationFrameId);
          };
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [end, duration]);

  return { ref, count: count.toLocaleString() + suffix };
}

export default function Process() {
  const c1 = useCounter(10000, 2000, '+');
  const c2 = useCounter(50000, 2000, '+');
  const c3 = useCounter(99.9, 2000, '%');
  const c4 = useCounter(2, 2000, '+');

  return (
    <>
      <section id="process" className="bg-[#F3F3F3]">
        <div className="container">
          <div className="text-center my-10">
            <h1 className="font-bold text-[32px]">
              <i>Pure Water in <br />4 Simple Steps</i>
            </h1>
          </div>

          <div className="grid grid-cols-12 gap-5">
            <div className="col-span-12 sm:col-span-6 lg:col-span-3">
              <div className="flex flex-col items-center">
                <img src="/images/no1.png" alt="no1" />
                <img src="/images/mobile.png" alt="mobile" />
                <p className="text-[#075985] font-bold">
                  <i>Place Your Order</i>
                </p>
                <p>
                  Order via WhatsApp, website, or<br />
                  call. Choose product and delivery
                </p>
              </div>
            </div>

            <div className="col-span-12 sm:col-span-6 lg:col-span-3">
              <div className="flex flex-col items-center">
                <img src="/images/no2.png" alt="no1" />
                <img src="/images/tick.png" alt="tick" />
                <p className="text-[#075985] font-bold">
                  <i>Order Confirmed</i>
                </p>
                <p>
                  Instant SMS confirmation with <br />
                  your order ID and delivery window.
                </p>
              </div>
            </div>

            <div className="col-span-12 sm:col-span-6 lg:col-span-3">
              <div className="flex flex-col items-center">
                <img
                  src="/images/no3.png"
                  className="w-[65px]"
                  alt="no1"
                />
                <img src="/images/truck.png" alt="truck" />
                <p className="text-[#075985] font-bold">
                  <i>We Deliver</i>
                </p>
                <p>
                  Order via WhatsApp, website, or<br />
                  call. Choose product and delivery
                </p>
              </div>
            </div>

            <div className="col-span-12 sm:col-span-6 lg:col-span-3">
              <div className="flex flex-col items-center">
                <img
                  src="/images/no4.png"
                  className="w-[135px]"
                  alt="no1"
                />
                <img src="/images/drop.png" alt="drop" />
                <p className="text-[#075985] font-bold">
                  <i>Place Your Order</i>
                </p>
                <p>
                  Order via WhatsApp, website, or<br />
                  call. Choose product and delivery
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-[#075985] mt-10 py-10 px-6">
          <div className="container grid grid-cols-12 gap-6 text-center flex flex-col justify-center items-center ">
            <div ref={c1.ref} className="col-span-12 sm:col-span-6 lg:col-span-3">
              <h1 className="text-[50px] text-white font-bold">
                {c1.count}
              </h1>
              <p className="text-white">Happy Customers</p>
            </div>

            <div ref={c2.ref} className="col-span-12 sm:col-span-6 lg:col-span-3">
              <h1 className="text-[50px] text-white font-bold">
                {c2.count}
              </h1>
              <p className="text-white">Bottles Delivered Daily</p>
            </div>

            <div ref={c3.ref} className="col-span-12 sm:col-span-6 lg:col-span-3">
              <h1 className="text-[50px] text-white font-bold">
                {c3.count}
              </h1>
              <p className="text-white">Purity Rate</p>
            </div>

            <div ref={c4.ref} className="col-span-12 sm:col-span-6 lg:col-span-3">
              <h1 className="text-[50px] text-white font-bold">
                {c4.count}
              </h1>
              <p className="text-white">Years of Trust</p>
            </div>
          </div>
        </div>
        <div className=" mt-6 relative bg-gradient-to-r from-[#0a2540] via-[#075985] to-[#0284c7] py-20 px-6 text-center overflow-hidden">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]"></div>
          <div className="relative z-10 max-w-3xl mx-auto">
            <h2 className="text-white text-3xl md:text-5xl font-bold mb-4">Pure Water, Healthy Future</h2>
            <p className="text-sky-100 text-base md:text-lg mb-8">
              Experience the unmatched freshness and safety of our advanced multi-stage purified drinking water delivered right to your doorstep.
            </p>
            <ScrollLink href="#enquiry" className="inline-flex items-center justify-center bg-white text-[#075985] font-bold px-8 py-3 rounded-xl shadow-lg hover:bg-sky-50 transition-all duration-300">
              Get Started Today
            </ScrollLink>
          </div>
        </div>
      </section>
    </>
  )
}
