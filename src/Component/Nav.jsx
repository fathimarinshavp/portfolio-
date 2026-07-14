import React, { useState } from "react";

function Nav({ activePage, setActivePage }) {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const navItems = [
    { name: "Home", id: "home" },
    { name: "About Me", id: "about" },
    { name: "Skills", id: "skills" },
    { name: "Projects", id: "projects" },
    { name: "Contact Me", id: "contact" },
  ];

  return (
    <div className="w-full px-4 sm:px-6 py-4 sticky top-0 z-50">
      <header className="max-w-6xl mx-auto rounded-full bg-white/80 backdrop-blur-md border border-[#e6e2da] px-6 py-3 flex items-center justify-between shadow-sm transition-all duration-300">
        {/* Logo */}
        <button
          onClick={() => setActivePage("home")}
          className="flex items-center gap-1.5 cursor-pointer focus:outline-none"
        >
          <div className="h-8 w-8 rounded-full bg-[#4a6b53] flex items-center justify-center font-bold text-[#faf8f5] text-sm shadow-sm">
            FR
          </div>
          <span className="text-md font-bold tracking-widest text-[#2e312f] font-sans">
            PORTFOLIO
          </span>
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1">
          {navItems.map((item) => (
            <button
              key={item.name}
              onClick={() => setActivePage(item.id)}
              className={`text-xs font-semibold px-4 py-2 rounded-full tracking-wide transition-all duration-300 focus:outline-none cursor-pointer ${
                activePage === item.id
                  ? "bg-[#4a6b53] text-[#faf8f5] shadow-sm"
                  : "text-[#5e635f] hover:text-[#4a6b53] hover:bg-[#f0f4f1]"
              }`}
            >
              {item.name}
            </button>
          ))}
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={toggleMenu}
          className="md:hidden text-[#5e635f] hover:text-[#4a6b53] focus:outline-none p-1.5 rounded-full hover:bg-[#f0f4f1] transition"
          aria-label="Toggle Menu"
        >
          {isOpen ? (
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          ) : (
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16m-7 6h7"
              />
            </svg>
          )}
        </button>
      </header>

      {/* Mobile Drawer */}
      <div
        className={`md:hidden fixed inset-0 z-40 flex justify-end transition-opacity duration-300 ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        {/* Backdrop overlay */}
        <div
          onClick={toggleMenu}
          className="absolute inset-0 bg-[#2e312f]/10 backdrop-blur-sm"
        />

        {/* Sidebar drawer content */}
        <div
          className={`relative w-64 max-w-xs h-full bg-[#faf8f5] border-l border-[#e6e2da] p-6 flex flex-col justify-between shadow-2xl transition-transform duration-300 ${
            isOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div>
            <div className="flex items-center justify-between pb-6 border-b border-[#e6e2da] mb-8">
              <span className="text-sm font-bold tracking-wider text-[#2e312f]">
                Navigation Menu
              </span>
              <button
                onClick={toggleMenu}
                className="text-[#5e635f] hover:text-[#2e312f] focus:outline-none"
              >
                <svg
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>

            <nav className="flex flex-col gap-4">
              {navItems.map((item) => (
                <button
                  key={item.name}
                  onClick={() => {
                    setActivePage(item.id);
                    toggleMenu();
                  }}
                  className={`text-sm font-medium px-4 py-2.5 rounded-xl transition-all duration-200 text-left focus:outline-none cursor-pointer ${
                    activePage === item.id
                      ? "bg-[#4a6b53] text-[#faf8f5] font-semibold shadow-sm"
                      : "text-[#5e635f] hover:text-[#4a6b53] hover:bg-[#f0f4f1]"
                  }`}
                >
                  {item.name}
                </button>
              ))}
            </nav>
          </div>

          <div className="text-center text-xs text-[#5e635f]/60 border-t border-[#e6e2da] pt-4">
            &copy; {new Date().getFullYear()} FR Portfolio
          </div>
        </div>
      </div>
    </div>
  );
}

export default Nav;
