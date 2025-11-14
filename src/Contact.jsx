import React, { useState, useEffect } from "react";
import { Share2, User, Mail, MessageSquare, Send } from "lucide-react";
import Swal from "sweetalert2";
import AOS from "aos";
import "aos/dist/aos.css";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    AOS.init({
      once: false,
    });
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    Swal.fire({
      title: "Sending Message...",
      html: "Please wait while we send your message.",
      allowOutsideClick: false,
      didOpen: () => Swal.showLoading(),
    });

    try {
      await fetch("https://formsubmit.co/imanishita17@gmail.com", {
        method: "POST",
        body: new FormData(e.target),
      });

      Swal.fire({
        title: "Success!",
        text: "Your message has been sent successfully!",
        icon: "success",
        timer: 2000,
        timerProgressBar: true,
      });

      setFormData({
        name: "",
        email: "",
        message: "",
      });
    } catch (error) {
      Swal.fire({
        title: "Error!",
        text: "Something went wrong. Please try again.",
        icon: "error",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <div className="text-center mt-10 mb-2 px-[5%]">
        <h2
          data-aos="fade-down"
          className="inline-block text-4xl font-bold bg-gradient-to-r from-[#6366f1] to-[#a855f7] text-transparent bg-clip-text"
        >
          Contact Me
        </h2>
        <p
          data-aos="fade-up"
          className="text-slate-400 max-w-2xl mx-auto text-sm md:text-base mt-2"
        >
          Every great conversation begins with a single thought. Let’s talk!
        </p>
      </div>

      <div className="h-auto py-10 flex items-center justify-center px-4">
        <div className="w-full max-w-4xl bg-white/5 backdrop-blur-xl rounded-3xl shadow-2xl p-10">
          <div className="flex justify-between items-start mb-8">
            <div>
              <h2 className="text-4xl font-bold bg-gradient-to-r from-[#6366f1] to-[#a855f7] text-transparent bg-clip-text">
                Get in Touch
              </h2>
              <p className="text-gray-400">
                Say hey anytime—let’s chat about anything and everything.
              </p>
            </div>
            <Share2 className="w-10 h-10 text-[#6366f1] opacity-50" />
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <input type="hidden" name="_captcha" value="false" />

            <div className="relative">
              <User className="absolute left-4 top-4 text-gray-400" />
              <input
                name="name"
                type="text"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full p-4 pl-12 bg-white/10 rounded-xl border border-white/20 text-white outline-none"
              />
            </div>

            <div className="relative">
              <Mail className="absolute left-4 top-4 text-gray-400" />
              <input
                name="email"
                type="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full p-4 pl-12 bg-white/10 rounded-xl border border-white/20 text-white outline-none"
              />
            </div>

            <div className="relative">
              <MessageSquare className="absolute left-4 top-4 text-gray-400" />
              <textarea
                name="message"
                placeholder="Your Message"
                value={formData.message}
                onChange={handleChange}
                required
                className="w-full p-4 pl-12 bg-white/10 rounded-xl border border-white/20 text-white outline-none h-40 resize-none"
              ></textarea>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-gradient-to-r from-[#6366f1] to-[#a855f7] text-white py-4 rounded-xl flex items-center justify-center gap-2"
            >
              <Send />
              {isSubmitting ? "Sending..." : "Send Message"}
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default Contact;
