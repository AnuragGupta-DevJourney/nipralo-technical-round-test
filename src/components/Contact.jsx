import React, { useState } from "react";

function Contact() {
  const contactFormInitlizer = {
    name: "",
    email: "",
    number : "",
    message : ""
  };
  const [contactForm, setContactForm] = useState(contactFormInitlizer);

  const handleContactInputChange = (e) => {
    const {name,value} = e.target
    setContactForm((prev) => ({...prev , [name] : value}))
  }

  const handleFormInput = (e) => {
    e.preventDefault()
    if(contactForm.number.length !=10){
        alert("number must be 10 digit")
        return
    }
    console.log(contactForm)
    alert("form submitted successfully")
    setContactForm(contactFormInitlizer)
  }

  return (
    <section id="contact" className="container mx-auto">
      <div className="grid lg:grid-cols-2 content-center gap-3 py-16 max-sm:grid-cols-1 max-sm:gap-6">
        {/* left part */}
        <div>
          <img
            src="https://img.freepik.com/premium-vector/black-white-image-placeholder-classic-style-pictogram_764382-13674.jpg?semt=ais_hybrid&w=740&q=80"
            alt="call to action banner"
            className="w-full h-full rounded-lg"
          />
        </div>

        {/* rigth part */}
        <div>
          <form onSubmit={handleFormInput} className="space-y-3" action="#">
            <h1 className="text-3xl font-bold py-4 text-blue-400 text-center">
              Contact Us! Now🤳
            </h1>
            <div className="flex flex-col">
              <label className="font-medium text-xl" htmlFor="name">
                Name:
              </label>
              <input
                type="text"
                name="name"
                placeholder="Enter Your Name"
                className="px-2 border border-slate-400 outline-none py-0.5 rounded-sm"
                required
                value={contactForm.name}
                onChange={handleContactInputChange}
              />
            </div>

            <div className="flex flex-col">
              <label className="text-xl font-medium" htmlFor="email">
                Email:
              </label>
              <input
                type="email"
                name="email"
                placeholder="Enter Your Email"
                className="px-2 border border-slate-400 outline-none py-0.5 rounded-sm"
                required
                onChange={handleContactInputChange}
                value={contactForm.email}
              />
            </div>

            <div className="flex flex-col">
              <label className="text-xl font-medium " htmlFor="number">
                Phone Number:
              </label>
              <input
                type="text"
                name="number"
                placeholder="Enter Your Number"
                className="px-2 border border-slate-400 outline-none py-0.5 rounded-sm"
                value={contactForm.number}
                onChange={handleContactInputChange}
              />
            </div>

            <div className="flex flex-col">
              <label className="font-medium text-xl" htmlFor="message">
                Your Messag:
              </label>
              <textarea
                name="message"
                placeholder="Enter Your Message..."
                rows={5}
                className="px-2 border border-slate-400 outline-none py-0.5 rounded-sm"
                value={contactForm.message}
                onChange={handleContactInputChange}
              ></textarea>
            </div>

            <button className=" w-full bg-blue-600 text-white font-medium px-5 py-1 rounded-md">
              Send
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
