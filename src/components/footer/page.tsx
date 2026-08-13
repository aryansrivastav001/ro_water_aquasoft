import React from "react";

const Footer = () => {
  return (
    <footer className="bg-[#0a1e3d] text-white">
      <div className="container py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <img src="/images/waterbrand.png" alt="Logo" className="h-auto w-[85px] mb-4" />
            <p className="text-sm text-gray-300">
              Delivering clean, safe, and refreshing water to your community since 2015.
            </p>
          </div>
          <div>
            <h3 className="font-bold text-lg mb-4">Quick Links</h3>
            <div className="flex flex-col gap-2">
              <a href="#about" className="text-gray-300 hover:text-white">About</a>
              <a href="#why-us" className="text-gray-300 hover:text-white">Why Us</a>
              <a href="#what-we-offer" className="text-gray-300 hover:text-white">What We Offer</a>
              <a href="#process" className="text-gray-300 hover:text-white">Process</a>
            </div>
          </div>
          <div>
            <h3 className="font-bold text-lg mb-4">Contact</h3>
            <div className="flex flex-col gap-2 text-sm text-gray-300">
              <p>Belauha Bazaar, Gorakhpur, Uttar Pradesh</p>
              <p>Mr. Rajesh Verma (Director)</p>
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-gray-600">
        <div className="container py-4 flex justify-center items-center">
          <p className="text-sm">
            Designed &amp; Developed by{" "}
            <span className="text-[#F97316] font-bold">Aryan Srivastav</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
