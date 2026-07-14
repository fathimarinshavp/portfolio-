import React from "react";
import img from "../assets/rinsha.jpeg";

function Home({ setActivePage }) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#faf8f5] text-[#2e312f] pb-16">
      {/* Decorative Subtle Background Glows (Warm Pastel Palette) */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#f0f4f1]/60 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#ebd9c8]/40 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Hero Section */}
        <section className="flex flex-col md:flex-row items-center justify-between gap-12 md:gap-16 py-16 md:py-24">
          
          {/* Profile Image */}
          <div className="flex-1 flex justify-center md:justify-start">
            <div className="relative group">
              {/* Vibrant Backglow Ring */}
              <div className="absolute -inset-1 bg-gradient-to-tr from-[#4a6b53] via-[#ebd9c8] to-[#f0f4f1] rounded-full blur-xl opacity-20 group-hover:opacity-35 transition duration-700"></div>
              
              {/* Image Container with Double Ring */}
              <div className="relative h-64 w-64 sm:h-72 sm:w-72 rounded-full p-1 bg-gradient-to-tr from-[#4a6b53] to-[#ebd9c8] shadow-md transition-all duration-500 group-hover:scale-102">
                <div className="w-full h-full rounded-full overflow-hidden bg-white p-1">
                  <div className="w-full h-full rounded-full overflow-hidden bg-slate-100">
                    <img
                      src={img}
                      alt="Fathima Rinsha VP"
                      className="h-full w-full object-cover filter contrast-[1.02] transition-all duration-500 group-hover:scale-110"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Text Content */}
          <div className="flex-1 text-center md:text-left space-y-6 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f0f4f1] border border-[#d8e2dc] text-xs font-semibold text-[#4a6b53] tracking-wide uppercase">
              <span className="w-2 h-2 rounded-full bg-[#4a6b53] animate-pulse"></span>
             Open to Opportunities
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#2e312f] leading-tight">
              Hi, I'm <br />
              <span className="bg-gradient-to-r from-[#4a6b53] via-[#5e635f] to-[#4a6b53] bg-clip-text text-transparent drop-shadow-sm">
                FATHIMA RINSHA VP
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-[#2e312f]/80 font-semibold font-sans">
              MERN Full-Stack Developer
            </p>

            <p className="text-sm sm:text-base text-[#5e635f] leading-relaxed">
I build responsive and user-friendly web applications using the MERN Stack. Passionate about creating clean React interfaces, developing RESTful APIs with Node.js and Express.js, and working with MongoDB.
            </p>

            <div className="flex flex-wrap gap-4 justify-center md:justify-start pt-2">
              <button
                onClick={() => setActivePage && setActivePage("projects")}
                className="px-6 py-3 bg-[#4a6b53] text-[#faf8f5] font-bold text-sm rounded-full shadow-md shadow-[#4a6b53]/10 hover:shadow-[#4a6b53]/20 hover:scale-102 hover:bg-[#3d5945] transition-all duration-300 cursor-pointer focus:outline-none"
              >
                View Projects
              </button>
              <button
                onClick={() => setActivePage && setActivePage("contact")}
                className="px-6 py-3 bg-white border border-[#e6e2da] text-[#5e635f] hover:text-[#2e312f] hover:bg-[#faf8f5] font-semibold text-sm rounded-full hover:scale-102 transition-all duration-300 cursor-pointer focus:outline-none"
              >
                Contact Me
              </button>
            </div>
          </div>
        </section>

        {/* Stats Grid */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 py-8">
          <div className="bg-white rounded-2xl p-6 border border-[#e6e2da] shadow-sm flex flex-col justify-center text-center md:text-left transition-all hover:shadow-md">
            <span className="text-xs font-semibold text-[#5e635f]/60 uppercase tracking-widest mb-1">
              MERN Stack Focus
            </span>
            <span className="text-base font-bold text-[#4a6b53]">
              MongoDB, Express, React, Node
            </span>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-[#e6e2da] shadow-sm flex flex-col justify-center text-center md:text-left transition-all hover:shadow-md">
            <span className="text-xs font-semibold text-[#5e635f]/60 uppercase tracking-widest mb-1">
              Featured Projects
            </span>
            <span className="text-base font-bold text-[#4a6b53]">
          Food Ordering • Task Manager • Library Manager
            </span>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-[#e6e2da] shadow-sm flex flex-col justify-center text-center md:text-left transition-all hover:shadow-md">
            <span className="text-xs font-semibold text-[#5e635f]/60 uppercase tracking-widest mb-1">
              Focus
            </span>
            <span className="text-base font-bold text-[#4a6b53]">
           Responsive UI & Clean Code
            </span>
          </div>
        </section>

        {/* Core Capabilities */}
        <section className="py-16 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2e312f]">
              Core Capabilities
            </h2>
            <p className="text-sm text-[#5e635f]">
              A breakdown of tech skills and methodologies I prioritize when constructing layouts.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Capability 1 */}
            <div className="bg-white rounded-2xl p-6 border border-[#e6e2da] shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
              <div>
                <div className="h-12 w-12 rounded-xl bg-[#f0f4f1] border border-[#d8e2dc] flex items-center justify-center mb-6">
                  <img src="https://img.icons8.com/?size=100&id=11240&format=png&color=4a6b53" alt="Frontend" className="h-6 w-6 object-contain" />
                </div>
                <h3 className="text-lg font-bold text-[#2e312f] mb-2">Frontend Development</h3>
                <p className="text-xs text-[#5e635f] leading-relaxed mb-6">
                  Build responsive user interfaces using React, HTML5, CSS3, Tailwind CSS, Flexbox, and CSS Grid.
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5 pt-2 border-t border-[#e6e2da]">
                <span className="px-2.5 py-0.5 rounded-md bg-[#faf8f5] border border-[#e6e2da] text-[10px] font-semibold text-[#4a6b53]">React.js</span>
                <span className="px-2.5 py-0.5 rounded-md bg-[#faf8f5] border border-[#e6e2da] text-[10px] font-semibold text-[#4a6b53]">HTML5 & CSS3</span>
                <span className="px-2.5 py-0.5 rounded-md bg-[#faf8f5] border border-[#e6e2da] text-[10px] font-semibold text-[#4a6b53]">Tailwind CSS</span>
              </div>
            </div>

            {/* Capability 2 */}
            <div className="bg-white rounded-2xl p-6 border border-[#e6e2da] shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
              <div>
                <div className="h-12 w-12 rounded-xl bg-[#f0f4f1] border border-[#d8e2dc] flex items-center justify-center mb-6">
                  <img src="https://img.icons8.com/?size=100&id=106036&format=png&color=4a6b53" alt="Backend" className="h-6 w-6 object-contain" />
                </div>
                <h3 className="text-lg font-bold text-[#2e312f] mb-2">Backend & Logic</h3>
                <p className="text-xs text-[#5e635f] leading-relaxed mb-6">
                Develop REST APIs with Node.js and Express.js and integrate MongoDB for backend functionality.
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5 pt-2 border-t border-[#e6e2da]">
                <span className="px-2.5 py-0.5 rounded-md bg-[#faf8f5] border border-[#e6e2da] text-[10px] font-semibold text-[#4a6b53]">JavaScript</span>
                <span className="px-2.5 py-0.5 rounded-md bg-[#faf8f5] border border-[#e6e2da] text-[10px] font-semibold text-[#4a6b53]">Node.js</span>
                <span className="px-2.5 py-0.5 rounded-md bg-[#faf8f5] border border-[#e6e2da] text-[10px] font-semibold text-[#4a6b53]">MongoDB</span>
              </div>
            </div>

            {/* Capability 3 */}
            <div className="bg-white rounded-2xl p-6 border border-[#e6e2da] shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
              <div>
                <div className="h-12 w-12 rounded-xl bg-[#f0f4f1] border border-[#d8e2dc] flex items-center justify-center mb-6">
                  <img src="https://img.icons8.com/?size=60&id=62856&format=png&color=4a6b53" alt="Workflow" className="h-6 w-6 object-contain" />
                </div>
                <h3 className="text-lg font-bold text-[#2e312f] mb-2">Tools & Workflow</h3>
                <p className="text-xs text-[#5e635f] leading-relaxed mb-6">
                
                
                Manage projects using Git, GitHub, npm, and Vite while following clean development workflows.
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5 pt-2 border-t border-[#e6e2da]">
                <span className="px-2.5 py-0.5 rounded-md bg-[#faf8f5] border border-[#e6e2da] text-[10px] font-semibold text-[#4a6b53]">Git</span>
                <span className="px-2.5 py-0.5 rounded-md bg-[#faf8f5] border border-[#e6e2da] text-[10px] font-semibold text-[#4a6b53]">GitHub</span>
                <span className="px-2.5 py-0.5 rounded-md bg-[#faf8f5] border border-[#e6e2da] text-[10px] font-semibold text-[#4a6b53]">Vite / npm</span>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default Home;
