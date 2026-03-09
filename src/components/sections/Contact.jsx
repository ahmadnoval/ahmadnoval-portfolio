import { useState } from "react";
import { RevealOnScroll } from "../RevealOnScroll";
import emailjs from "emailjs-com";

export const Contact = () => {
  const [fromData, setFromData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        import.meta.env.VITE_SERVICE_ID,
        import.meta.env.VITE_TEMPLATE_ID,
        e.target,
        import.meta.env.VITE_PUBLIC_KEY,
      )
      .then((result) => {
        alert("Message Sent!");
        setFromData({ name: "", email: "", message: "" });
      })
      .catch(() => alert("Oops! Something went wrong. Please Try Again."));
  };

  return (
    <section
      id="contact"
      className="min-h-screen flex items-center justify-center py-20"
    >
      <RevealOnScroll>
        <div className="px-4 w-150">
          <h2 className="text-3xl font-bold mb-8 bg-linear-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent text-center">
            Get In Touch
          </h2>
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="relative">
              <input
                type="text"
                id="name"
                name="name"
                value={fromData.name}
                required
                className="w-full bg-white/5 border-white/10 rounded px-4 py-3 text-white transition focus:outline-none focus:border focus:border-blue-500 focus:bg-blue-500/5"
                placeholder="Name . . ."
                onChange={(e) =>
                  setFromData({ ...fromData, name: e.target.value })
                }
              />

              <div className="relative">
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={fromData.email}
                  required
                  className="w-full bg-white/5 border-white/10 rounded px-4 py-3 text-white transition focus:outline-none focus:border focus:border-blue-500 focus:bg-blue-500/5"
                  placeholder="Example@gmail.com"
                  onChange={(e) =>
                    setFromData({ ...fromData, email: e.target.value })
                  }
                />
              </div>

              <div className="relative">
                <textarea
                  id="message"
                  name="message"
                  value={fromData.message}
                  required
                  rows={5}
                  className="w-full bg-white/5 border-white/10 rounded px-4 py-3 text-white transition focus:outline-none focus:border focus:border-blue-500 focus:bg-blue-500/5"
                  placeholder="Your Message . . ."
                  onChange={(e) =>
                    setFromData({ ...fromData, message: e.target.value })
                  }
                />
              </div>

              <button
                type="submit"
                className="w-full bg-blue-500 text-white py-3 px-6 rounded font-medium transition relative overflow-hidden hover:-translate-y-0.5 hover:shadow-[0_0_15px_rgba(59,130,246,0.4)]"
              >
                Send Message
              </button>
            </div>
          </form>
        </div>
      </RevealOnScroll>
    </section>
  );
};
