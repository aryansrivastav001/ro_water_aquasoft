import React from 'react'

export default function contact() {
  return (
    <>
      <section id="enquiry">
        <div className="text-center my-20">
          <h1 className='font-bold text-[32px]'>Contact Us</h1>
        </div>
        <div className="container my-10">
          <div className="grid grid-cols-12 gap-5">
            <div className="col-span-12  md:col-span-6">
              <div className="flex border-[4px] text-center justify-center
                   items-center rounded-[50px] p-4 border-[#075985]">
                <img src="/images/loliop.png" className="w-[25px] mr-3" alt="icon" />
                <p>Location Belauha Bazar Gorakhpur</p>
              </div>
              <div className="flex border-[4px] text-center justify-center
                   items-center rounded-[50px] p-4 border-[#075985] mt-5">
                <img src="/images/call.png" className="w-[25px] mr-10" alt="icon" />
                <p>Phone: +91 7991915131</p>
              </div>
              <div className="flex border-[4px] text-center justify-center
                   items-center rounded-[50px] p-4 border-[#075985] mt-5">
                <img src="/images/email.png" className="w-[25px] mr-5" alt="icon" />
                <p>Email- aryansrivastav2121@gmail.com</p>
              </div>
              <div className="flex border-[4px] text-center justify-center
                   items-center rounded-[50px] p-4 border-[#075985] mt-5">
                <img src="/images/watch.png" className="w-[25px] mr-5" alt="icon" />
                <p>Working Hours: Mon–Sat, 9 AM – 7 PM</p>
              </div>
            </div>
            {/*form*/}
            <div className="col-span-12  md:col-span-6">
              <div className="shadow-lg p-10 border-[3px] border-[#075985] rounded-[20px]
                 flex flex-col justify-center">
                   <h1 className='font-bold text-[28px] text-[#075985]'>Request for Dealership</h1>
                   <p className='font-bold'>Fill in your details for Enquiry.</p>
                <div className="flex flex-wrap mt-3 gap-2">
                  <div className="flex flex-col w-full sm:w-1/2 sm:flex-1">
                    <p className='font-bold'>Full Name</p>
                    <input type="text" className='border-[2px] rounded-[10px] border-[#075985] p-1'/>
                  </div>
                  <div className="flex flex-col w-full sm:w-1/2 sm:flex-1">
                    <p className='font-bold'>Your Number</p>
                    <input type="number" className='border-[2px] rounded-[10px] border-[#075985] p-1'/>
                  </div>
                </div>
                <div className="flex flex-col w-full mt-3">
                  <p className='font-bold'>Email</p>
                  <input type="email" className='border-[2px] rounded-[10px] border-[#075985] p-1'/>
                </div>
                <div className="flex flex-col w-full mt-3">
                  <p className='font-bold'>Message</p>
                  <textarea className='border-[2px] rounded-[10px] border-[#075985] p-1' rows={4}></textarea>
                </div>
                <button className='mt-5 bg-[#075985] text-white font-bold rounded-[10px] py-2 px-6'>Submit</button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
