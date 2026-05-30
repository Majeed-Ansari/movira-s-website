"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const ConsultationForm = () => {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [country, setCountry] = useState("");
  const [visa, setVisa] = useState("");
  const [message, setMessage] = useState("");

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");

  const handleSubmit = async () => {

    try {

      setLoading(true);
      setSuccess("");

      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          country,
          visa,
          message,
        }),
      });

      const data = await response.json();

      if (data.success) {

        setSuccess(
          "✅ Consultation request submitted successfully. Our team will contact you shortly."
        );

        setName("");
        setEmail("");
        setCountry("");
        setVisa("");
        setMessage("");
      }

    } catch (error) {

      console.error(error);

      setSuccess(
        "❌ Something went wrong. Please try again."
      );

    } finally {

      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative py-32 px-6 bg-[#050816] overflow-hidden"
    >

      {/* Glow */}
      <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-blue-500/10 blur-[120px]" />

      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-cyan-500/10 blur-[120px]" />

      <div className="max-w-6xl mx-auto relative z-10">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >

          <p className="uppercase tracking-[0.3em] text-cyan-400 text-sm mb-4">
            Contact Movira-S
          </p>

          <h2 className="text-5xl md:text-7xl font-bold text-white">
            Start Your Global Journey
          </h2>

          <p className="text-gray-400 mt-8 max-w-3xl mx-auto text-lg">
            Connect with our immigration and workforce mobility specialists
            to explore the best pathway for your future.
          </p>

        </motion.div>

        {/* Form */}
        <div className="bg-white/5 border border-white/10 backdrop-blur-2xl rounded-[40px] p-10">

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Full Name"
              className="bg-black/40 border border-white/10 rounded-2xl px-6 py-5 outline-none"
            />

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email Address"
              className="bg-black/40 border border-white/10 rounded-2xl px-6 py-5 outline-none"
            />

            <input
              type="text"
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              placeholder="Destination Country"
              className="bg-black/40 border border-white/10 rounded-2xl px-6 py-5 outline-none"
            />

            <input
              type="text"
              value={visa}
              onChange={(e) => setVisa(e.target.value)}
              placeholder="Visa Type (Work, Tourist, PR, Business)"
              className="bg-black/40 border border-white/10 rounded-2xl px-6 py-5 outline-none"
            />

          </div>

          <textarea
            rows={6}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Tell us about your immigration goals..."
            className="w-full mt-6 bg-black/40 border border-white/10 rounded-2xl px-6 py-5 outline-none"
          />

          <button
            type="button"
            onClick={() => {
              console.log("BUTTON CLICKED");
              alert("Button Working");
              handleSubmit();
            }}
            disabled={loading}
            className="mt-8 w-full py-5 rounded-2xl bg-gradient-to-r from-blue-500 to-cyan-400 font-semibold text-lg text-white hover:scale-[1.01] transition duration-300"
        >
          {loading
            ? "Submitting..."
            : "Request Consultation"}
          </button>

          {success && (

            <div className="mt-6 text-center text-green-400">

              {success}

            </div>

          )}

        </div>

      </div>

    </section>
  );
};

export default ConsultationForm;