"use client";

import React from "react";
import { motion } from "framer-motion";

const painPoints = [
    {
        id: 1,
        title: "ХУРД",
        desc: "Удаан хүлээх шаардлагагүй (10x хурдан)",
        icon: "/image/3.png", // Ribbon
        gradient: "from-pink-500/20 to-purple-500/20"
    },
    {
        id: 2,
        title: "ЗАРДАЛ",
        desc: "Өндөр зардал гаргахгүй (3x хямд)",
        icon: "/image/1.png", // Heart
        gradient: "from-rose-500/20 to-orange-500/20"
    },
    {
        id: 3,
        title: "ЧАНАР",
        desc: "Чанаргүй контентыг AI-аар шинэчилнэ",
        icon: "/image/2.png", // Star
        gradient: "from-blue-500/20 to-cyan-500/20"
    }
];

const PainPointsSection = () => {
    return (
        <section className="relative py-20 px-4 overflow-hidden">
            <div className="container mx-auto relative z-10">
                {/* Section Title */}
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-3xl md:text-5xl font-bold text-center text-white mb-16 font-heading"
                >
                    Бид ямар асуудлыг <br />
                    <span className="text-gray-400">шийдэх вэ?</span>
                </motion.h2>

                {/* Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {painPoints.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.2 }}
                            viewport={{ once: true }}
                            className="group relative bg-[#0A0A0A] border border-white/10 rounded-3xl p-8 flex flex-col items-center text-center hover:border-white/20 transition-colors duration-500"
                        >
                            {/* Glow Effect */}
                            <div className={`absolute inset-0 bg-gradient-to-b ${item.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl blur-xl -z-10`} />

                            {/* Icon */}
                            <div className="relative w-32 h-32 mb-6 transform group-hover:scale-110 transition-transform duration-500">
                                <img
                                    src={item.icon}
                                    alt={item.title}
                                    className="w-full h-full object-contain drop-shadow-[0_0_15px_rgba(255,255,255,0.2)]"
                                />
                            </div>

                            {/* Title */}
                            <h3 className="text-2xl font-bold text-white mb-4 uppercase tracking-widest font-heading">
                                {item.title}
                            </h3>

                            {/* Description */}
                            <p className="text-gray-400 text-sm leading-relaxed">
                                {item.desc}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default PainPointsSection;
