import React from 'react'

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

        <div className="bg-[#075985] mt-20 p-20  ">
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
        <div className="banner">
          <img src="/images/banner.png"className='w-full h-auto' alt="banner" />
        </div>
      </section>
    </>
  )
}