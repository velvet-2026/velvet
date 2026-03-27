"use client";

import React from "react";
import { motion } from "framer-motion";
import { Instagram, Linkedin } from "lucide-react";

const founders = [
    {
        name: "Энэрэл",
        role: "AI Strategy & Operations",
        image: "/image/eneee.jpg",
        instagram: "#",
        linkedin: "#"
    },
    {
        name: "Анужин",
        role: "Creative Design & Marketing",
        image: "/image/anuu.jpg",
        instagram: "#",
        linkedin: "#"
    }
];

const FoundersSection = () => {
    return (
        <section className="relative py-20 px-4 overflow-hidden">
            <div className="container mx-auto relative z-10">
                {/* Section Title */}
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-3xl md:text-5xl font-bold text-center text-white mb-20 font-heading"
                >
                    Үүсгэн байгуулагчид
                </motion.h2>

                {/* Founders Grid */}
                <div className="flex flex-col md:flex-row justify-center items-center gap-16 md:gap-32 max-w-5xl mx-auto">
                    {founders.map((founder, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.2 }}
                            viewport={{ once: true }}
                            className="flex flex-col items-center text-center group"
                        >
                            {/* Image Container with Glow */}
                            <div className="relative w-48 h-48 md:w-64 md:h-64 mb-8 rounded-full p-1 bg-gradient-to-b from-purple-500/50 to-transparent">
                                <div className="absolute inset-0 bg-purple-500/20 rounded-full blur-xl group-hover:blur-2xl transition-all duration-500" />
                                <div className="relative w-full h-full rounded-full overflow-hidden border-2 border-white/10 group-hover:border-white/30 transition-colors duration-500">
                                    <img
                                        src={founder.image}
                                        alt={founder.name}
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                            </div>

                            {/* Name */}
                            <h3 className="text-2xl font-bold text-white mb-2 font-heading">
                                {founder.name}
                            </h3>

                            {/* Role */}
                            <p className="text-pink-200/80 text-sm font-medium mb-6 uppercase tracking-wide">
                                {founder.role}
                            </p>

                            {/* Social Links */}
                            <div className="flex gap-4">
                                <a
                                    href={founder.instagram}
                                    className="p-2 text-gray-400 hover:text-white transition-colors duration-300"
                                >
                                    <Instagram className="w-6 h-6" />
                                </a>
                                <a
                                    href={founder.linkedin}
                                    className="p-2 text-gray-400 hover:text-white transition-colors duration-300"
                                >
                                    <Linkedin className="w-6 h-6" />
                                </a>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FoundersSection;
