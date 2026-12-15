"use client";

import { useActionState } from "react";
import { type EnquiryState, submitEnquiry } from "./actions";

const initialState: EnquiryState = {};

export default function Contact() {
  const [state, formAction, isPending] = useActionState(
    submitEnquiry,
    initialState,
  );

  const inputClass = "border-[2px] rounded-[10px] border-[#075985] p-1 w-full";

  return (
    <section id="enquiry" className="bg-[#F3F3F3] py-16">
      <div className="text-center mb-10">
        <h1 className="font-bold text-[32px]">Contact Us</h1>
      </div>
      <div className="container">
        <div className="grid grid-cols-12 gap-5">
          <div className="col-span-12 md:col-span-6 flex flex-col justify-start gap-4">
            <div className="flex border-[4px] text-center justify-center items-center rounded-[50px] p-4 min-h-[76px] border-[#075985] bg-[#FAFAFA]">
              <img
                src="/images/loliop.png"
                className="w-[25px] mr-3 flex-shrink-0"
                alt="icon"
              />
              <p>Location Belauha Bazar Gorakhpur</p>
            </div>
            <div className="flex border-[4px] text-center justify-center items-center rounded-[50px] p-4 min-h-[76px] border-[#075985] bg-[#FAFAFA]">
              <img
                src="/images/call.png"
                className="w-[25px] mr-10 flex-shrink-0"
                alt="icon"
              />
              <p>Phone: +91 7991915131</p>
            </div>
            <div className="flex border-[4px] text-center justify-center items-center rounded-[50px] p-4 min-h-[76px] border-[#075985] bg-[#FAFAFA]">
              <img
                src="/images/email.png"
                className="w-[25px] mr-5 flex-shrink-0"
                alt="icon"
              />
              <p>Email- aryansrivastav2121@gmail.com</p>
            </div>
            <div className="flex border-[4px] text-center justify-center items-center rounded-[50px] p-4 min-h-[76px] border-[#075985] bg-[#FAFAFA]">
              <img
                src="/images/watch.png"
                className="w-[25px] mr-5 flex-shrink-0"
                alt="icon"
              />
              <p>Working Hours: Mon–Sat, 9 AM – 7 PM</p>
            </div>
          </div>
          {/*form*/}
          <div className="col-span-12 md:col-span-6">
            <div className="shadow-lg p-5 md:p-8 lg:p-10 border-[3px] border-[#075985] rounded-[20px] flex flex-col justify-center bg-[#FAFAFA]">
              <h1 className="font-bold text-[28px] text-[#075985]">
                Request for Dealership
              </h1>
              <p className="font-bold">Fill in your details for Enquiry.</p>
              <form action={formAction} noValidate className="mt-3">
                {state.message && (
                  <p
                    aria-live="polite"
                    className={`rounded-[10px] px-4 py-2 text-sm font-bold ${
                      state.success
                        ? "bg-green-100 text-green-800"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {state.message}
                  </p>
                )}
                <div className="flex flex-wrap mt-3 gap-2">
                  <div className="flex flex-col w-full sm:w-1/2 sm:flex-1">
                    <label htmlFor="name" className="font-bold">
                      Full Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      aria-invalid={!!state.errors?.name}
                      className={inputClass}
                    />
                    {state.errors?.name && (
                      <p className="text-red-600 text-sm mt-1">
                        {state.errors.name}
                      </p>
                    )}
                  </div>
                  <div className="flex flex-col w-full sm:w-1/2 sm:flex-1">
                    <label htmlFor="phone" className="font-bold">
                      Your Number
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      aria-invalid={!!state.errors?.phone}
                      className={inputClass}
                    />
                    {state.errors?.phone && (
                      <p className="text-red-600 text-sm mt-1">
                        {state.errors.phone}
                      </p>
                    )}
                  </div>
                </div>
                <div className="flex flex-col w-full mt-3">
                  <label htmlFor="email" className="font-bold">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    aria-invalid={!!state.errors?.email}
                    className={inputClass}
                  />
                  {state.errors?.email && (
                    <p className="text-red-600 text-sm mt-1">
                      {state.errors.email}
                    </p>
                  )}
                </div>
                <div className="flex flex-col w-full mt-3">
                  <label htmlFor="message" className="font-bold">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    aria-invalid={!!state.errors?.message}
                    className={inputClass}
                  />
                  {state.errors?.message && (
                    <p className="text-red-600 text-sm mt-1">
                      {state.errors.message}
                    </p>
                  )}
                </div>
                <button
                  type="submit"
                  disabled={isPending}
                  className="mt-5 bg-[#075985] text-white font-bold rounded-[10px] py-2 px-6 disabled:opacity-60"
                >
                  {isPending ? "Submitting..." : "Submit"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
