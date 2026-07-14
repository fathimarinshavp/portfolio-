import React from "react";

function Skills() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#faf8f5] text-[#2e312f] py-16">
      {/* Decorative Subtle Background Glow */}
      <div className="absolute top-1/3 left-10 w-80 h-80 bg-[#f0f4f1]/50 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-6xl mx-auto px-6 relative z-10 space-y-16">
        {/* Title */}
        <div className="text-center space-y-3">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#2e312f]">Professional Skills</h1>
          <p className="text-sm text-[#5e635f] max-w-lg mx-auto">
            Technologies, programming languages, and tools I use to build modern, responsive web applications.
          </p>
        </div>

        {/* Frontend Section */}
        <div className="space-y-6">
          <h2 className="text-xl font-bold text-[#4a6b53] border-b border-[#e6e2da] pb-2">
            Frontend & Visuals
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Skill 1 */}
            <div className="bg-white rounded-2xl p-5 border border-[#e6e2da] shadow-sm flex flex-col justify-between hover:shadow-md hover:border-[#4a6b53]/25 transition-all duration-300">
              <div>
                <div className="flex items-center gap-4 mb-4">
                  <div className="h-10 w-10 rounded-lg bg-[#f0f4f1] border border-[#d8e2dc] flex items-center justify-center flex-shrink-0">
                    <img src="https://img.icons8.com/?size=100&id=11240&format=png&color=4a6b53" alt="HTML/CSS" className="h-5 w-5 object-contain" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[#2e312f] leading-tight">HTML5 & CSS3</h3>
                    <span className="text-[10px] text-[#4a6b53] font-semibold">98% Proficiency</span>
                  </div>
                </div>
                <p className="text-xs text-[#5e635f] leading-relaxed mb-6">
                Build responsive layouts using semantic HTML5, CSS3, Flexbox, Grid, and modern UI practices.
                </p>
              </div>
              <div className="w-full bg-[#faf8f5] h-2 rounded-full overflow-hidden">
                <div className="bg-gradient-to-r from-[#4a6b53] to-[#ebd9c8] h-full rounded-full transition-all duration-1000" style={{ width: "98%" }}></div>
              </div>
            </div>

            {/* Skill 2 */}
            <div className="bg-white rounded-2xl p-5 border border-[#e6e2da] shadow-sm flex flex-col justify-between hover:shadow-md hover:border-[#4a6b53]/25 transition-all duration-300">
              <div>
                <div className="flex items-center gap-4 mb-4">
                  <div className="h-10 w-10 rounded-lg bg-[#f0f4f1] border border-[#d8e2dc] flex items-center justify-center flex-shrink-0">
                    <img src="https://img.icons8.com/?size=100&id=106036&format=png&color=4a6b53" alt="JavaScript" className="h-5 w-5 object-contain" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[#2e312f] leading-tight">JavaScript</h3>
                    <span className="text-[10px] text-[#4a6b53] font-semibold">87% Proficiency</span>
                  </div>
                </div>
                <p className="text-xs text-[#5e635f] leading-relaxed mb-6">
                Working with ES6+, DOM manipulation, asynchronous programming, Fetch API, and REST APIs.
                </p>
              </div>
              <div className="w-full bg-[#faf8f5] h-2 rounded-full overflow-hidden">
                <div className="bg-gradient-to-r from-[#4a6b53] to-[#ebd9c8] h-full rounded-full transition-all duration-1000" style={{ width: "95%" }}></div>
              </div>
            </div>

            {/* Skill 3 */}
            <div className="bg-white rounded-2xl p-5 border border-[#e6e2da] shadow-sm flex flex-col justify-between hover:shadow-md hover:border-[#4a6b53]/25 transition-all duration-300">
              <div>
                <div className="flex items-center gap-4 mb-4">
                  <div className="h-10 w-10 rounded-lg bg-[#f0f4f1] border border-[#d8e2dc] flex items-center justify-center flex-shrink-0">
                    <img src="https://img.icons8.com/?size=60&id=122637&format=png&color=4a6b53" alt="React.js" className="h-5 w-5 object-contain" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[#2e312f] leading-tight">React.js</h3>
                    <span className="text-[10px] text-[#4a6b53] font-semibold">90% Proficiency</span>
                  </div>
                </div>
                <p className="text-xs text-[#5e635f] leading-relaxed mb-6">
               Develop reusable React components using Hooks, React Router, state management, and API integration.
                </p>
              </div>
              <div className="w-full bg-[#faf8f5] h-2 rounded-full overflow-hidden">
                <div className="bg-gradient-to-r from-[#4a6b53] to-[#ebd9c8] h-full rounded-full transition-all duration-1000" style={{ width: "96%" }}></div>
              </div>
            </div>

            {/* Skill 4 */}
            <div className="bg-white rounded-2xl p-5 border border-[#e6e2da] shadow-sm flex flex-col justify-between hover:shadow-md hover:border-[#4a6b53]/25 transition-all duration-300">
              <div>
                <div className="flex items-center gap-4 mb-4">
                  <div className="h-10 w-10 rounded-lg bg-[#f0f4f1] border border-[#d8e2dc] flex items-center justify-center flex-shrink-0">
                    <img src="https://img.icons8.com/?size=200&id=fQPV4VCfUdDm&format=png&color=4a6b53" alt="UI Development" className="h-5 w-5 object-contain" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[#2e312f] leading-tight">UI Development</h3>
                    <span className="text-[10px] text-[#4a6b53] font-semibold">88% Proficiency</span>
                  </div>
                </div>
                <p className="text-xs text-[#5e635f] leading-relaxed mb-6">
       Create responsive, accessible, and user-friendly interfaces for desktop and mobile devices.
                </p>
              </div>
              <div className="w-full bg-[#faf8f5] h-2 rounded-full overflow-hidden">
                <div className="bg-gradient-to-r from-[#4a6b53] to-[#ebd9c8] h-full rounded-full transition-all duration-1000" style={{ width: "95%" }}></div>
              </div>
            </div>

          </div>
        </div>

        {/* Backend & Databases Section */}
        <div className="space-y-6">
          <h2 className="text-xl font-bold text-[#4a6b53] border-b border-[#e6e2da] pb-2">
            Backend & Databases
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            
            {/* Skill Node.js */}
            <div className="bg-white rounded-2xl p-5 border border-[#e6e2da] shadow-sm flex flex-col justify-between hover:shadow-md hover:border-[#4a6b53]/25 transition-all duration-300">
              <div>
                <div className="flex items-center gap-4 mb-4">
                  <div className="h-10 w-10 rounded-lg bg-[#f0f4f1] border border-[#d8e2dc] flex items-center justify-center flex-shrink-0">
                    <img src="https://img.icons8.com/?size=100&id=54087&format=png&color=4a6b53" alt="Node.js" className="h-5 w-5 object-contain" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[#2e312f] leading-tight">Node.js</h3>
                    <span className="text-[10px] text-[#4a6b53] font-semibold">85% Proficiency</span>
                  </div>
                </div>
                <p className="text-xs text-[#5e635f] leading-relaxed mb-6">
              Develop backend applications, REST APIs, and server-side logic using Node.js.
                </p>
              </div>
              <div className="w-full bg-[#faf8f5] h-2 rounded-full overflow-hidden">
                <div className="bg-gradient-to-r from-[#4a6b53] to-[#ebd9c8] h-full rounded-full transition-all duration-1000" style={{ width: "94%" }}></div>
              </div>
            </div>

            {/* Skill Express.js */}
            <div className="bg-white rounded-2xl p-5 border border-[#e6e2da] shadow-sm flex flex-col justify-between hover:shadow-md hover:border-[#4a6b53]/25 transition-all duration-300">
              <div>
                <div className="flex items-center gap-4 mb-4">
                  <div className="h-10 w-10 rounded-lg bg-[#f0f4f1] border border-[#d8e2dc] flex items-center justify-center flex-shrink-0">
                    <img src="https://img.icons8.com/?size=100&id=WNoJ4vn4usV3&format=png&color=4a6b53" alt="Express.js" className="h-5 w-5 object-contain" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[#2e312f] leading-tight">Express.js</h3>
                    <span className="text-[10px] text-[#4a6b53] font-semibold">89% Proficiency</span>
                  </div>
                </div>
                <p className="text-xs text-[#5e635f] leading-relaxed mb-6">
                Build RESTful APIs, configure middleware, and manage routing with Express.js.
                </p>
              </div>
              <div className="w-full bg-[#faf8f5] h-2 rounded-full overflow-hidden">
                <div className="bg-gradient-to-r from-[#4a6b53] to-[#ebd9c8] h-full rounded-full transition-all duration-1000" style={{ width: "93%" }}></div>
              </div>
            </div>

            {/* Skill MongoDB */}
            <div className="bg-white rounded-2xl p-5 border border-[#e6e2da] shadow-sm flex flex-col justify-between hover:shadow-md hover:border-[#4a6b53]/25 transition-all duration-300">
              <div>
                <div className="flex items-center gap-4 mb-4">
                  <div className="h-10 w-10 rounded-lg bg-[#f0f4f1] border border-[#d8e2dc] flex items-center justify-center flex-shrink-0">
                    <img src="https://img.icons8.com/?size=100&id=74402&format=png&color=4a6b53" alt="MongoDB" className="h-5 w-5 object-contain" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[#2e312f] leading-tight">MongoDB</h3>
                    <span className="text-[10px] text-[#4a6b53] font-semibold">90% Proficiency</span>
                  </div>
                </div>
                <p className="text-xs text-[#5e635f] leading-relaxed mb-6">
                
              Design MongoDB collections and perform CRUD operations with Mongoose.
                </p>
              </div>
              <div className="w-full bg-[#faf8f5] h-2 rounded-full overflow-hidden">
                <div className="bg-gradient-to-r from-[#4a6b53] to-[#ebd9c8] h-full rounded-full transition-all duration-1000" style={{ width: "94%" }}></div>
              </div>
            </div>

          </div>
        </div>

        {/* Tools & Workflow Section */}
        <div className="space-y-6">
          <h2 className="text-xl font-bold text-[#4a6b53] border-b border-[#e6e2da] pb-2">
            Collaboration & Operations
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Tool 1 */}
            <div className="bg-white rounded-2xl p-6 border border-[#e6e2da] shadow-sm flex flex-col justify-between hover:shadow-md hover:border-[#4a6b53]/25 transition-all duration-300">
              <div>
                <div className="flex items-center gap-4 mb-4">
                  <div className="h-12 w-12 rounded-xl bg-[#f0f4f1] border border-[#d8e2dc] flex items-center justify-center flex-shrink-0">
                    <img src="https://img.icons8.com/?size=60&id=62856&format=png&color=4a6b53" alt="Git" className="h-6 w-6 object-contain" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#2e312f]">Git & GitHub</h3>
                    <span className="text-xs text-[#4a6b53] font-semibold">93% Proficiency</span>
                  </div>
                </div>
                <p className="text-xs sm:text-sm text-[#5e635f] leading-relaxed mb-6">
                Use Git for version control and GitHub for collaboration and project management.
                </p>
              </div>
              <div className="w-full bg-[#faf8f5] h-2.5 rounded-full overflow-hidden">
                <div className="bg-gradient-to-r from-[#4a6b53] to-[#ebd9c8] h-full rounded-full transition-all duration-1000" style={{ width: "96%" }}></div>
              </div>
            </div>

            {/* Tool 2 */}
            <div className="bg-white rounded-2xl p-6 border border-[#e6e2da] shadow-sm flex flex-col justify-between hover:shadow-md hover:border-[#4a6b53]/25 transition-all duration-300">
              <div>
                <div className="flex items-center gap-4 mb-4">
                  <div className="h-12 w-12 rounded-xl bg-[#f0f4f1] border border-[#d8e2dc] flex items-center justify-center flex-shrink-0">
                    <img src="https://img.icons8.com/?size=100&id=20183&format=png&color=4a6b53" alt="Problem Solving" className="h-6 w-6 object-contain" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#2e312f]">Problem-Solving</h3>
                    <span className="text-xs text-[#4a6b53] font-semibold">88% Proficiency</span>
                  </div>
                </div>
                <p className="text-xs sm:text-sm text-[#5e635f] leading-relaxed mb-6">
                Debug applications, fix issues, and write clean, maintainable code.
                </p>
              </div>
              <div className="w-full bg-[#faf8f5] h-2.5 rounded-full overflow-hidden">
                <div className="bg-gradient-to-r from-[#4a6b53] to-[#ebd9c8] h-full rounded-full transition-all duration-1000" style={{ width: "95%" }}></div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

export default Skills;
