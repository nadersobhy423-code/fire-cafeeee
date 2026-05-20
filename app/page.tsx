"use client";

import { motion } from "framer-motion";

export default function FireCafeWebsite() {

  const music =
    "https://cdn.pixabay.com/download/audio/2022/03/15/audio_c8c8a73467.mp3?filename=relaxing-jazz-piano-11157.mp3";

  const menu = [
    {
      name: "Iced Spanish Latte",
      price: "120 EGP",
      image:
        "https://images.unsplash.com/photo-1517701604599-bb29b565090c?q=80&w=1887&auto=format&fit=crop",
    },
    {
      name: "Blue Mojito",
      price: "100 EGP",
      image:
        "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=1887&auto=format&fit=crop",
    },
    {
      name: "Chocolate Waffle",
      price: "140 EGP",
      image:
        "https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=1887&auto=format&fit=crop",
    },
    {
      name: "Caramel Frappuccino",
      price: "130 EGP",
      image:
        "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?q=80&w=1887&auto=format&fit=crop",
    },
    {
      name: "Strawberry Mojito",
      price: "110 EGP",
      image:
        "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=1887&auto=format&fit=crop",
    },
    {
      name: "Nutella Pancake",
      price: "150 EGP",
      image:
        "https://images.unsplash.com/photo-1528207776546-365bb710ee93?q=80&w=1887&auto=format&fit=crop",
    },
  ];

  return (
    <main className="min-h-screen bg-black text-white font-sans overflow-x-hidden">

      {/* Music */}
      <audio
        controls
        autoPlay
        loop
        className="fixed bottom-5 right-5 z-50 opacity-80"
      >
        <source src={music} type="audio/mpeg" />
      </audio>

      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full z-50 bg-black/70 backdrop-blur-lg border-b border-zinc-800">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">

          <motion.h1
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-3xl font-extrabold text-orange-500"
          >
            FIRE CAFE
          </motion.h1>

          <div className="hidden md:flex gap-8 text-lg">

            <a href="#about" className="hover:text-orange-500 transition">
              About
            </a>

            <a href="#menu" className="hover:text-orange-500 transition">
              Menu
            </a>

            <a href="#gallery" className="hover:text-orange-500 transition">
              Gallery
            </a>

            <a href="#reservation" className="hover:text-orange-500 transition">
              Reservation
            </a>

            <a href="#contact" className="hover:text-orange-500 transition">
              Contact
            </a>

          </div>
        </div>
      </nav>

      {/* Hero */}
      <section
        className="h-screen bg-cover bg-center flex items-center justify-center relative overflow-hidden"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=2070&auto=format&fit=crop')",
        }}
      >

        <div className="absolute inset-0 bg-black/75"></div>

        {/* Glow Effects */}
        <div className="absolute w-[500px] h-[500px] bg-orange-500/20 blur-[120px] rounded-full top-[-100px] left-[-100px]"></div>

        <div className="absolute w-[400px] h-[400px] bg-red-500/20 blur-[120px] rounded-full bottom-[-100px] right-[-100px]"></div>

        <motion.div
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative z-10 text-center px-6"
        >

          <p className="mb-6 text-orange-400 tracking-[6px] uppercase text-sm">
            Romantic Jazz Playing 🎵
          </p>

          <h1 className="text-7xl md:text-9xl font-extrabold text-orange-500 drop-shadow-[0_0_40px_rgba(255,115,0,0.7)]">
            FIRE CAFE
          </h1>

          <p className="mt-8 text-xl md:text-2xl text-gray-200 max-w-2xl mx-auto leading-relaxed">
            Premium Coffee • Luxury Desserts • Romantic Atmosphere
          </p>

          <div className="mt-12 flex gap-4 justify-center flex-wrap">

            <motion.a
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              href="#menu"
              className="bg-orange-500 hover:bg-orange-600 transition px-10 py-5 rounded-2xl text-lg font-bold shadow-[0_0_40px_rgba(255,115,0,0.5)]"
            >
              View Menu
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              href="#reservation"
              className="border border-white hover:bg-white hover:text-black transition px-10 py-5 rounded-2xl text-lg font-bold"
            >
              Reserve Table
            </motion.a>

          </div>

        </motion.div>

      </section>

      {/* About */}
      <section
        id="about"
        className="py-24 px-6 md:px-20 bg-zinc-950"
      >
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">

          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >

            <h2 className="text-5xl font-bold text-orange-500 mb-8">
              About Fire Cafe
            </h2>

            <p className="text-gray-300 text-lg leading-9">
              Fire Cafe is a modern luxury cafe located in Sadat City.
              We offer premium coffee, refreshing drinks, desserts,
              and an unforgettable atmosphere designed for comfort,
              elegance and relaxation.
            </p>

            <div className="mt-10 grid grid-cols-2 gap-6">

              <div className="bg-black p-6 rounded-3xl border border-zinc-800 shadow-xl">
                <h3 className="text-4xl font-bold text-orange-500">
                  50+
                </h3>

                <p className="text-gray-400 mt-2">
                  Menu Items
                </p>
              </div>

              <div className="bg-black p-6 rounded-3xl border border-zinc-800 shadow-xl">
                <h3 className="text-4xl font-bold text-orange-500">
                  9 AM - 2 AM
                </h3>

                <p className="text-gray-400 mt-2">
                  Open Daily
                </p>
              </div>

            </div>

          </motion.div>

          <motion.img
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            src="https://images.unsplash.com/photo-1511920170033-f8396924c348?q=80&w=2070&auto=format&fit=crop"
            alt="Cafe"
            className="rounded-3xl shadow-2xl"
          />

        </div>
      </section>

      {/* Menu */}
      <section
        id="menu"
        className="py-24 px-6 md:px-20 bg-black"
      >
        <div className="text-center mb-16">

          <h2 className="text-5xl font-bold text-orange-500">
            Popular Menu
          </h2>

          <p className="text-gray-400 mt-4 text-lg">
            Handpicked favorites from Fire Cafe
          </p>

        </div>

        <div className="grid md:grid-cols-3 gap-10 max-w-7xl mx-auto">

          {menu.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{
                scale: 1.05,
                rotateX: 5,
                rotateY: 5,
              }}
              className="bg-zinc-950 rounded-3xl overflow-hidden border border-zinc-800 shadow-[0_0_30px_rgba(255,115,0,0.15)] hover:shadow-[0_0_50px_rgba(255,115,0,0.35)] transition duration-300"
            >

              <div className="overflow-hidden">

                <img
                  src={item.image}
                  alt={item.name}
                  className="h-72 w-full object-cover hover:scale-110 transition duration-700"
                />

              </div>

              <div className="p-6">

                <div className="flex justify-between items-center">

                  <h3 className="text-2xl font-bold">
                    {item.name}
                  </h3>

                  <span className="text-orange-500 text-xl font-bold">
                    {item.price}
                  </span>

                </div>

              </div>

            </motion.div>
          ))}

        </div>
      </section>

      {/* Gallery */}
      <section
        id="gallery"
        className="py-24 px-6 md:px-20 bg-zinc-950"
      >
        <div className="text-center mb-16">

          <h2 className="text-5xl font-bold text-orange-500">
            Gallery
          </h2>

        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-7xl mx-auto">

          {[
            "https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=1974&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2070&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=2047&auto=format&fit=crop",
          ].map((img, i) => (
            <motion.img
              key={i}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              whileHover={{ scale: 1.05 }}
              src={img}
              alt="Gallery"
              className="rounded-3xl h-80 w-full object-cover"
            />
          ))}

        </div>
      </section>

      {/* Reservation */}
      <section
        id="reservation"
        className="py-24 px-6 md:px-20 bg-black"
      >
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">

          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >

            <h2 className="text-5xl font-bold text-orange-500 mb-8">
              Reserve Your Table
            </h2>

            <p className="text-gray-300 text-lg leading-9">
              Enjoy a luxury atmosphere and reserve your table now
              at Fire Cafe.
            </p>

            <div className="mt-10 space-y-4 text-gray-400 text-lg">

              <p>🔥 VIP Lounge</p>
              <p>☕ Premium Coffee Experience</p>
              <p>🎵 Chill Music</p>
              <p>📸 Instagrammable Design</p>

            </div>

          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="bg-zinc-950 p-8 rounded-3xl border border-zinc-800 shadow-2xl"
          >

            <form className="space-y-5">

              <input
                type="text"
                placeholder="Your Name"
                className="w-full p-4 rounded-2xl bg-black border border-zinc-700 outline-none"
              />

              <input
                type="tel"
                placeholder="Phone Number"
                className="w-full p-4 rounded-2xl bg-black border border-zinc-700 outline-none"
              />

              <input
                type="date"
                className="w-full p-4 rounded-2xl bg-black border border-zinc-700 outline-none"
              />

              <select className="w-full p-4 rounded-2xl bg-black border border-zinc-700 outline-none text-gray-400">

                <option>2 Persons</option>
                <option>4 Persons</option>
                <option>6 Persons</option>
                <option>8 Persons</option>

              </select>

              <button className="w-full bg-orange-500 hover:bg-orange-600 transition py-4 rounded-2xl text-lg font-bold shadow-[0_0_40px_rgba(255,115,0,0.4)]">
                Reserve Now
              </button>

            </form>

          </motion.div>

        </div>
      </section>

      {/* Contact */}
      <section
        id="contact"
        className="py-24 px-6 md:px-20 bg-zinc-950"
      >
        <div className="max-w-4xl mx-auto text-center">

          <h2 className="text-5xl font-bold text-orange-500 mb-8">
            Contact Us
          </h2>

          <div className="space-y-4 text-lg text-gray-300">

            <p>
              📍 Sadat City, Menofia Governorate
            </p>

            <p>
              📞 01090152528
            </p>

            <p>
              🕘 Open Daily — 9 AM to 2 AM
            </p>

          </div>

          <div className="mt-10 flex justify-center gap-4 flex-wrap">

            <a
              href="https://www.facebook.com/profile.php?id=100095650265206"
              target="_blank"
              className="bg-orange-500 hover:bg-orange-600 transition px-8 py-4 rounded-2xl text-lg font-semibold shadow-[0_0_30px_rgba(255,115,0,0.4)]"
            >
              Facebook
            </a>

            <a
              href="https://wa.me/201090152528"
              target="_blank"
              className="border border-white hover:bg-white hover:text-black transition px-8 py-4 rounded-2xl text-lg font-semibold"
            >
              WhatsApp
            </a>

          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-800 py-8 text-center text-gray-500 bg-black">
        © 2026 Fire Cafe — All Rights Reserved
      </footer>

    </main>
  );
}