import React from "react";

function Footer() {
  return (
    <footer className="bg-black text-white px-6 py-4 border-t border-slate-300">
      <div className="footer-wrapper container mx-auto">
        <div className="grid grid-cols-2 items-center justify-items-center max-sm:grid-cols-1 max-sm:justify-items-start max-sm:gap-6">
          <div className="space-y-3">
            <h6 className="text-3xl font-bold">
              <span>Port</span>
              <span className="text-blue-500">folio</span>
            </h6>
            <p>
              Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ut id
              maxime repellat obcaecati adipisci, beatae omnis, dicta inventore
              neque debitis ad ducimus. Laboriosam omnis delectus officia non.
              Doloremque, perspiciatis porro.
            </p>
            <form action="">
              <input
                className="border border-slate-50 px-2 py-[3px] outline-none rounded-l-md h-full "
                required
                type="email"
                placeholder="Enter Your Email"
              />
              <button className="bg-blue-600 text-white font-medium px-6 py-1 rounded-r-md">
                send
              </button>
            </form>
          </div>
          <div>
            <h6 className="text-3xl font-bold">Socal Media</h6>
            <ul className="text-xl text-slate-200">
              <li>
                <a href="#">Instagram</a>
              </li>
              <li>
                <a href="#">Facebook</a>
              </li>
              <li>
                <a href="#">Twitter</a>
              </li>
              <li>
                <a href="#">LinkDein</a>
              </li>
            </ul>
          </div>
        </div>
        <p className="py-4 text-slate-300 text-center italic">
          All Copyright reserved@2025
        </p>
      </div>
    </footer>
  );
}

export default Footer;
