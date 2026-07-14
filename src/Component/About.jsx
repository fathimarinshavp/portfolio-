import React from "react";
import img from "../assets/rinsha.jpeg";

function About() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#faf8f5] text-[#2e312f] py-16">
      {/* Decorative Subtle Background Glow */}
      <div className="absolute top-10 right-10 w-80 h-80 bg-[#f0f4f1]/50 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-4xl mx-auto px-6 relative z-10 space-y-16">
        {/* Title */}
        <div className="text-center space-y-3">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#2e312f]">About Me</h1>
          <p className="text-sm text-[#5e635f] max-w-lg mx-auto">
            Get to know my professional path, learning milestones, and developer aspirations.
          </p>
        </div>

        {/* Profile Card */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-[#e6e2da] shadow-sm flex flex-col md:flex-row items-center gap-8 sm:gap-12 transition-all hover:shadow-md">
          <div className="flex-shrink-0 relative">
            <div className="absolute inset-0 bg-gradient-to-tr from-[#4a6b53] to-[#ebd9c8] rounded-full blur-lg opacity-15"></div>
            <img
              src={img}
              alt="Fathima Rinsha VP"
              className="h-40 w-40 rounded-full object-cover border border-[#e6e2da] shadow-md relative z-10"
            />
          </div>

          <div className="space-y-4 text-center md:text-left">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#2e312f] tracking-wide">
              FATHIMA RINSHA VP
            </h2>
            <p className="text-xs font-semibold text-[#4a6b53] tracking-wider uppercase">
              MERN Full-Stack Developer
            </p>
            <div className="h-px bg-[#e6e2da] w-24 mx-auto md:mx-0 my-3"></div>
            
            <div className="space-y-3">
              <h3 className="text-sm font-bold uppercase tracking-widest text-[#5e635f]/60">Who Am I</h3>
              <p className="text-xs sm:text-sm text-[#5e635f] leading-relaxed">
                 I'm a MERN Stack Developer passionate about building responsive and user-friendly web applications. I enjoy developing clean React interfaces, creating RESTful APIs with Node.js and Express.js, and managing data using MongoDB. I continuously improve my skills by building real-world projects and learning modern web technologies.
              </p>
            </div>
          </div>
        </div>

        {/* Timeline Journey Section */}
        <div className="space-y-12">
          <div className="text-center space-y-2">
            <h2 className="text-2xl font-bold text-[#2e312f]">My Learning Path</h2>
            <p className="text-xs text-[#5e635f]/60">Chronological overview of my development stages</p>
          </div>

          <div className="relative border-l border-[#e6e2da] ml-4 sm:ml-6 md:ml-32 space-y-10 py-2">
            
            {/* Stage 1 */}
           {/* <h3 className="text-base sm:text-lg font-bold text-[#2e312f]">
  HTML & CSS Fundamentals
</h3>

<p className="text-xs sm:text-sm text-[#5e635f] leading-relaxed">
  Learned semantic HTML5, modern CSS3, Flexbox, Grid, and responsive design principles to build clean, mobile-friendly web interfaces.
</p>  */}

            {/* Stage 2 */}
            {/* <h3 className="text-base sm:text-lg font-bold text-[#2e312f]">
  JavaScript Fundamentals
</h3>

<p className="text-xs sm:text-sm text-[#5e635f] leading-relaxed">
  Strengthened JavaScript fundamentals including ES6+, DOM manipulation, asynchronous programming, Fetch API, promises, and REST API integration.
</p> */}
            {/* Stage 3 */}
           {/* <h3 className="text-base sm:text-lg font-bold text-[#2e312f]">
  React Development
</h3>

<p className="text-xs sm:text-sm text-[#5e635f] leading-relaxed">
  Built reusable React components using Hooks, React Router, state management, and responsive layouts to create interactive user experiences.
</p> */}
            {/* Stage 4 */}
          {/* <h3 className="text-base sm:text-lg font-bold text-[#2e312f]">
  MERN Stack Development
</h3>

<p className="text-xs sm:text-sm text-[#5e635f] leading-relaxed">
  Developed full-stack web applications using MongoDB, Express.js, React, and Node.js. Built REST APIs, implemented CRUD operations, user authentication, and connected frontend with backend services.
</p> */}
{/* Stage 1 */}
<div className="relative pl-8 sm:pl-10">
  <div className="absolute -left-[6px] top-1.5 h-3 w-3 rounded-full bg-[#4a6b53] ring-4 ring-[#faf8f5] shadow-sm"></div>

  <div className="md:absolute md:-left-36 md:top-0 md:w-28 md:text-right text-xs font-bold text-[#4a6b53] mb-2 md:mb-0">
    Stage 1
  </div>

  <div className="bg-white rounded-2xl p-6 border border-[#e6e2da] hover:border-[#4a6b53]/20 shadow-sm hover:shadow-md transition-all duration-300">
    <h3 className="text-base sm:text-lg font-bold text-[#2e312f]">
      HTML & CSS Fundamentals
    </h3>

    <p className="text-xs sm:text-sm text-[#5e635f] leading-relaxed mt-3">
      Learned semantic HTML5, modern CSS3, Flexbox, Grid, and responsive design principles to build clean, mobile-friendly web interfaces.
    </p>

    <div className="flex flex-wrap gap-2 mt-4">
      <span className="px-2.5 py-1 rounded-md bg-[#faf8f5] border border-[#e6e2da] text-[10px] font-semibold">
        HTML5
      </span>
      <span className="px-2.5 py-1 rounded-md bg-[#faf8f5] border border-[#e6e2da] text-[10px] font-semibold">
        CSS3
      </span>
      <span className="px-2.5 py-1 rounded-md bg-[#faf8f5] border border-[#e6e2da] text-[10px] font-semibold">
        Responsive UI
      </span>
    </div>
  </div>
</div>
{/* Stage 2 */}
<div className="relative pl-8 sm:pl-10">
  <div className="absolute -left-[6px] top-1.5 h-3 w-3 rounded-full bg-[#4a6b53] ring-4 ring-[#faf8f5] shadow-sm"></div>

  <div className="md:absolute md:-left-36 md:top-0 md:w-28 md:text-right text-xs font-bold text-[#4a6b53] mb-2 md:mb-0">
    Stage 2
  </div>

  <div className="bg-white rounded-2xl p-6 border border-[#e6e2da] hover:border-[#4a6b53]/20 shadow-sm hover:shadow-md transition-all duration-300">
    <h3 className="text-base sm:text-lg font-bold text-[#2e312f]">
      JavaScript Fundamentals
    </h3>

    <p className="text-xs sm:text-sm text-[#5e635f] leading-relaxed mt-3">
      Strengthened JavaScript fundamentals including ES6+, DOM manipulation, asynchronous programming, Fetch API, promises, and REST API integration.
    </p>

    <div className="flex flex-wrap gap-2 mt-4">
      <span className="px-2.5 py-1 rounded-md bg-[#faf8f5] border border-[#e6e2da] text-[10px] font-semibold">
        JavaScript
      </span>
      <span className="px-2.5 py-1 rounded-md bg-[#faf8f5] border border-[#e6e2da] text-[10px] font-semibold">
        ES6+
      </span>
      <span className="px-2.5 py-1 rounded-md bg-[#faf8f5] border border-[#e6e2da] text-[10px] font-semibold">
        REST API
      </span>
    </div>
  </div>
</div>

          </div>
        </div>
      </div>
    </div>
  );
}

export default About



