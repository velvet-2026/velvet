"use client";

import React from "react";
import { motion } from "framer-motion";

const transformations = [
    {
        title: "Undram Honey",
        desc: "Basic to Luxury",
        before: "/image/undram-old.jpg",
        after: "/image/undram-ai.png",
    },
    {
        title: "Urgandelgerekh Dental",
        desc: "Medical to 3D Creative",
        before: "/image/dental-old.jpg",
        after: "/image/dental-ai.png",
    },
    {
        title: "Khuushuur House",
        desc: "Plate to Cinematic Exploded View",
        before: "/image/khuushuur-old.jpg",
        after: "/image/khuushuur-ai.jpg",
    },
];

const RealTransformations = () => {
    return (
        <section className="py-20 px-4 relative z-10">
            <div className="container mx-auto">
                <h2 className="text-3xl md:text-5xl font-bold text-center mb-16 text-white uppercase tracking-widest font-heading">
                    Real Transformations
                </h2>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {transformations.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.2 }}
                            className="flex flex-col gap-4"
                        >
                            <h3 className="text-xl font-bold text-white">{item.title}</h3>
                            <p className="text-gray-400 text-sm mb-4">{item.desc}</p>

                            <div className="grid grid-cols-2 gap-2">
                                {/* Before */}
                                <div className="relative group">
                                    <div className="absolute top-2 left-2 bg-black/70 px-2 py-1 text-[10px] font-bold text-white rounded">
                                        ӨМНӨ НЬ
                                    </div>
                                    <div className="aspect-[4/5] bg-gray-800 rounded-lg overflow-hidden border border-gray-700">
                                        <img src={item.before} alt={`${item.title} Before`} className="w-full h-full object-cover" />
                                    </div>
                                </div>

                                {/* After */}
                                <div className="relative group">
                                    <div className="absolute top-2 left-2 bg-[#4B0082]/80 px-2 py-1 text-[10px] font-bold text-white rounded z-10">
                                        ДАРАА НЬ
                                    </div>
                                    <div className="aspect-[4/5] bg-gray-900 rounded-lg overflow-hidden border border-[#A855F7] shadow-[0_0_20px_rgba(168,85,247,0.3)]">
                                        <img src={item.after} alt={`${item.title} After`} className="w-full h-full object-cover" />
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default RealTransformations;
