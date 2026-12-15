import React from 'react'
import ScrollLink from "@/components/scrollLink/page";

export default function process() {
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
            <div className="col-span-12 sm:col-span-6 lg:col-span-3">
              <h1 className="text-[50px] text-white font-bold">
                10,000+
              </h1>
              <p className="text-white">Happy Customers</p>
            </div>

            <div className="col-span-12 sm:col-span-6 lg:col-span-3">
              <h1 className="text-[50px] text-white font-bold">
                50,000+
              </h1>
              <p className="text-white">Bottles Delivered Daily</p>
            </div>

            <div className="col-span-12 sm:col-span-6 lg:col-span-3">
              <h1 className="text-[50px] text-white font-bold">
                99.9%
              </h1>
              <p className="text-white">Purity Rate</p>
            </div>

            <div className="col-span-12 sm:col-span-6 lg:col-span-3">
              <h1 className="text-[50px] text-white font-bold">
                2+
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