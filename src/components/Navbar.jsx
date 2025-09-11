import React, { useState } from "react";

function Navbar() {
  const [isOpenMenu, setIsOpenMenu] = useState(false);

  const handleCloseMenu = () => setIsOpenMenu(false)

  return (
    <header className="w-full bg-black text-white py-2 px-6  border-b border-slate-200 relative ">
      <nav className="container mx-auto flex justify-between items-center flex-wrap ">
        {/* logo */}
        <div>
          <h1 className="text-3xl font-bold">
            <span>Port</span>
            <span className="text-blue-500">folio</span>
          </h1>
        </div>
        {/* navlinks */}

        <div>
          {/* hamberger for mobile */}

          <button
          onClick={() => {setIsOpenMenu(!isOpenMenu)
            console.log(isOpenMenu)
          }}
          className="md:hidden text-5xl">≡</button>
          <ul
            className={`flex justify-center items-center gap-3 text-xl font-semibold flex-wrap
          max-sm:absolute max-sm:justify-start ${isOpenMenu ? "max-sm:left-0" : "max-sm:-left-[100%]"}
          transition-all duration-300
          max-sm:w-full
          max-sm:top-14 max-sm:items-start max-sm:p-4 max-sm:h-screen
         max-sm:flex-col max-sm:bg-black  max-sm:border max-sm:shadow-white max-sm:shadow max-sm:border-r-slate-200
          max-sm:z-40
          `}
          >
            <li>
              <a href="/">Home</a>
            </li>
            <li>
              <a onClick={handleCloseMenu} href="#about">About</a>
            </li>
            <li>
              <a onClick={handleCloseMenu} href="#skills">Skills</a>
            </li>
            <li>
              <a onClick={handleCloseMenu} href="#project">Projects</a>
            </li>
            <li>
              <a onClick={handleCloseMenu} href="#testimonials">Testimonials</a>
            </li>
            <li>
              <a onClick={handleCloseMenu} href="#services">Services</a>
            </li>
            <li>
              <a onClick={handleCloseMenu} href="#contact">Contact</a>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
