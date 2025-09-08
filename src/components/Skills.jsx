import React from "react";

function Skills() {
  return (
    <section id="skills" className="container mx-auto py-16">
      <h4 className="text-4xl font-bold border-b-2 mb-2 w-fit border-b-blue-500">
        Skills Sets
      </h4>
      {/* skills section */}
      <div
        className="grid grid-cols-2 justify-items-center gap-16 
      max-md:grid-cols-1 max-md:gap-5
      "
      >
        {/* left Section */}
        <div className="border border-slate-50/20 rounded-md p-2 shadow-blue-400 shadow-md">
          <h3 className="text-3xl font-bold text-center">
            Frontend Development
          </h3>
          <div className="flex flex-wrap gap-8 mt-4 justify-center">
            <span className="px-2 py-0.5 bg-blue-600 text-white font-medium rounded-xl">
              HTML5
            </span>
            <span className="px-2 py-0.5 bg-purple-600 text-white font-medium rounded-xl">
              CSS3
            </span>
            <span className="px-2 py-0.5 bg-indigo-600 text-white font-medium rounded-xl">
              React.Js
            </span>
            <span className="px-2 py-0.5 bg-yellow-500 text-white font-medium rounded-xl">
              JavaScript
            </span>
            <span className="px-2 py-0.5 bg-pink-600 text-white font-medium rounded-xl">
              Daisy UI
            </span>
            <span className="px-2 py-0.5 bg-purple-600 text-white font-medium rounded-xl">
              Bootstrap5
            </span>
            <span className="px-2 py-0.5 bg-amber-600 text-white font-medium rounded-xl">
              Swiper.js
            </span>
            <span className="px-2 py-0.5 bg-green-600 text-white font-medium rounded-xl">
              GSAP
            </span>
          </div>
        </div>
        {/* righ section */}
        <div className="border border-slate-50/20 rounded-md p-2 shadow-blue-400 shadow-md">
          <h3 className="text-3xl font-bold text-center">MERN Development</h3>
          <div className="flex flex-wrap gap-6 justify-center mt-4">
            <span className="px-2 py-0.5 bg-gray-800 text-white font-medium rounded-xl">
              Mongo DB
            </span>
            <span className="px-2 py-0.5 bg-green-600 text-white font-medium rounded-xl">
              Node.js
            </span>
            <span className="px-2 py-0.5 bg-blue-600 text-white font-medium rounded-xl">
              React.js
            </span>
            <span className="px-2 py-0.5 bg-yellow-500 text-white font-medium rounded-xl">
              JWT
            </span>
            <span className="px-2 py-0.5 bg-pink-600 text-white font-medium rounded-xl">
              ZOD
            </span>
            <span className="px-2 py-0.5 bg-purple-600 text-white font-medium rounded-xl">
              Bcrypt.js
            </span>
            <span className="px-2 py-0.5 bg-amber-600 text-white font-medium rounded-xl">
              2FA
            </span>
            <span className="px-2 py-0.5 bg-amber-600 text-white font-medium rounded-xl">
              Postman
            </span>
            <span className="px-2 py-0.5 bg-green-600 text-white font-medium rounded-xl">
              Render
            </span>
            <span className="px-2 py-0.5 bg-sky-600 text-white font-medium rounded-xl">
              Netlify
            </span>
          </div>
        </div>
      </div>
      {/* bottom sectio */}
      <div className="border border-slate-50/20 rounded-md p-4 shadow-blue-400 shadow-md mt-8 w-fit m-auto">
        <h3 className="text-3xl font-bold text-center">
          Others Development tools
        </h3>
        <div className="flex flex-wrap gap-6 justify-center mt-4">
          <span className="px-2 py-0.5 bg-green-600 text-white font-medium rounded-xl">
            Git
          </span>
          <span className="px-2 py-0.5 bg-blue-600 text-white font-medium rounded-xl">
            Github
          </span>
          <span className="px-2 py-0.5 bg-yellow-500 text-white font-medium rounded-xl">
            Canva
          </span>
          <span className="px-2 py-0.5 bg-pink-600 text-white font-medium rounded-xl">
            MS Office
          </span>
        </div>
      </div>
    </section>
  );
}

export default Skills;
