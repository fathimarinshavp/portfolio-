import React, { useState } from "react";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API request
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSent(true);
      setFormData({ name: "", email: "", subject: "", message: "" });
    }, 1500);
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#faf8f5] text-[#2e312f] py-16">
      {/* Decorative Subtle Background Glow */}
      <div className="absolute top-1/4 right-10 w-80 h-80 bg-[#f0f4f1]/50 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-6xl mx-auto px-6 relative z-10 space-y-16">
        {/* Title */}
        <div className="text-center space-y-3">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#2e312f]">Connect With Me</h1>
          <p className="text-sm text-[#5e635f] max-w-lg mx-auto">
            Have a project idea, feedback, or just want to introduce yourself? Fill out the form or reach out directly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Form Card */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-[#e6e2da] shadow-sm hover:shadow-md transition-all duration-300 space-y-6">
            <h2 className="text-xl font-bold text-[#2e312f]">Send a Message</h2>
            
            {isSent ? (
              <div className="bg-[#f0f4f1]/50 border border-[#d8e2dc] rounded-2xl p-8 text-center space-y-4 animate-fade-in">
                <div className="h-12 w-12 rounded-full bg-[#f0f4f1] text-[#4a6b53] flex items-center justify-center mx-auto">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-[#2e312f]">Message Sent Successfully!</h3>
                <p className="text-xs text-[#5e635f] max-w-sm mx-auto">
                  Thank you for reaching out. I'll review your inquiry and get back to you as soon as possible.
                </p>
                <button
                  onClick={() => setIsSent(false)}
                  className="px-5 py-2 bg-[#faf8f5] border border-[#e6e2da] hover:bg-[#f0f4f1] text-xs font-semibold rounded-full transition"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase tracking-wider text-[#5e635f]/60 font-bold">Your Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your name"
                      required
                      disabled={isSubmitting}
                      className="w-full h-10 px-3 rounded-xl bg-[#faf8f5] border border-[#e6e2da] text-sm text-[#2e312f] placeholder-[#5e635f]/40 focus:outline-none focus:border-[#4a6b53] focus:ring-1 focus:ring-[#4a6b53]/20 transition-all duration-300"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase tracking-wider text-[#5e635f]/60 font-bold">Your Email</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Enter your email"
                      required
                      disabled={isSubmitting}
                      className="w-full h-10 px-3 rounded-xl bg-[#faf8f5] border border-[#e6e2da] text-sm text-[#2e312f] placeholder-[#5e635f]/40 focus:outline-none focus:border-[#4a6b53] focus:ring-1 focus:ring-[#4a6b53]/20 transition-all duration-300"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase tracking-wider text-[#5e635f]/60 font-bold">Subject</label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Enter subject"
                    required
                    disabled={isSubmitting}
                    className="w-full h-10 px-3 rounded-xl bg-[#faf8f5] border border-[#e6e2da] text-sm text-[#2e312f] placeholder-[#5e635f]/40 focus:outline-none focus:border-[#4a6b53] focus:ring-1 focus:ring-[#4a6b53]/20 transition-all duration-300"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase tracking-wider text-[#5e635f]/60 font-bold">Your Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="4"
                    placeholder="Enter your message"
                    required
                    disabled={isSubmitting}
                    className="w-full p-3 rounded-xl bg-[#faf8f5] border border-[#e6e2da] text-sm text-[#2e312f] placeholder-[#5e635f]/40 focus:outline-none focus:border-[#4a6b53] focus:ring-1 focus:ring-[#4a6b53]/20 transition-all duration-300 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full h-11 bg-[#4a6b53] hover:bg-[#3d5945] text-white font-bold text-sm rounded-xl transition-all duration-300 shadow flex items-center justify-center gap-2 cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      Sending Message...
                    </>
                  ) : (
                    "Send Message"
                  )}
                </button>
              </form>
            )}
          </div>

          {/* Details Column */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Card 1: Email */}
            <a
              href="mailto:fathimarinshavp@gmail.com"
              className="block bg-white rounded-2xl p-5 border border-[#e6e2da] hover:border-[#4a6b53]/20 hover:bg-[#faf8f5] shadow-sm hover:shadow-md transition-all duration-300 group"
            >
              <div className="flex items-center gap-4">
                <div className="h-10 w-10 rounded-xl bg-[#f0f4f1] border border-[#d8e2dc] flex items-center justify-center group-hover:bg-[#f0f4f1] transition-colors">
                  <svg className="w-5 h-5 text-[#4a6b53]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-[10px] uppercase tracking-wider text-[#5e635f]/60 font-bold">Email Me</h3>
                  <p className="text-sm font-semibold text-[#2e312f] group-hover:text-[#4a6b53] transition-colors mt-0.5 break-all">
                    fathimarinshavp@gmail.com
                  </p>
                </div>
              </div>
            </a>

            {/* Card 2: GitHub */}
            <a
              href="https://github.com/fathimarinshavp"
              target="_blank"
              rel="noreferrer"
              className="block bg-white rounded-2xl p-5 border border-[#e6e2da] hover:border-[#4a6b53]/20 hover:bg-[#faf8f5] shadow-sm hover:shadow-md transition-all duration-300 group"
            >
              <div className="flex items-center gap-4">
                <div className="h-10 w-10 rounded-xl bg-[#f0f4f1] border border-[#d8e2dc] flex items-center justify-center group-hover:bg-[#f0f4f1] transition-colors">
                  <svg className="w-5 h-5 text-[#4a6b53]" fill="currentColor" viewBox="0 0 24 24">
                    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482C19.138 20.193 22 16.435 22 12.017 22 6.484 17.522 2 12 2z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-[10px] uppercase tracking-wider text-[#5e635f]/60 font-bold">GitHub Profile</h3>
                  <p className="text-sm font-semibold text-[#2e312f] group-hover:text-[#4a6b53] transition-colors mt-0.5 break-all">
                    github.com/fathimarinshavp
                  </p>
                </div>
              </div>
            </a>

            {/* Card 3: Call */}
            <a
              href="tel:+918089085894"
              className="block bg-white rounded-2xl p-5 border border-[#e6e2da] hover:border-[#4a6b53]/20 hover:bg-[#faf8f5] shadow-sm hover:shadow-md transition-all duration-300 group"
            >
              <div className="flex items-center gap-4">
                <div className="h-10 w-10 rounded-xl bg-[#f0f4f1] border border-[#d8e2dc] flex items-center justify-center group-hover:bg-[#f0f4f1] transition-colors">
                  <svg className="w-5 h-5 text-[#4a6b53]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.98-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-[10px] uppercase tracking-wider text-[#5e635f]/60 font-bold">Call / Message</h3>
                  <p className="text-sm font-semibold text-[#2e312f] group-hover:text-[#4a6b53] transition-colors mt-0.5 break-all">
                    +91 80890 85894
                  </p>
                </div>
              </div>
            </a>

          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
