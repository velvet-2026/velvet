"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const works = [
    {
        name: "YETI Educational Academy",
        label: "Education / Academy",
        url: "https://yetinstitute.mn/",
        color: "from-blue-900 to-indigo-900"
    },
    {
        name: "Mongolian Honey",
        label: "E-commerce",
        url: "https://mongolianhoney.com/",
        color: "from-amber-700 to-orange-900"
    },
    {
        name: "Noom Academy",
        label: "Education Platform",
        url: "https://noom-academy.velvetsolution.com/",
        color: "from-emerald-900 to-teal-900"
    },
    {
        name: "Tsagaan Alt",
        label: "E-commerce / Jewelry",
        url: "https://tsagaanalt.velvetsolution.com/",
        color: "from-gray-800 to-gray-900"
    },
    {
        name: "Khuree",
        label: "Business / Real Estate",
        url: "https://khuree.velvetsolution.com/",
        color: "from-red-900 to-rose-900"
    },
    {
        name: "Delbee Dent",
        label: "Clinic / Medical",
        url: "https://delbee-dent.velvetsolution.com/",
        color: "from-cyan-900 to-blue-900"
    }
];

const Portfolio = () => {
    return (
        <section className="py-24 px-4 sm:px-6 lg:px-8 relative z-10 bg-black">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="max-w-2xl"
                    >
                        <h2 className="text-3xl md:text-5xl font-bold mb-4 text-white font-heading">
                            Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] to-[#F3E5AB]">Work</span>
                        </h2>
                        <p className="text-xl text-gray-400">
                            Explore our recent digital transformations. 
                            We don't just build websites; we build scalable digital businesses.
                        </p>
                    </motion.div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {works.map((work, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="group relative cursor-pointer"
                        >
                            {/* Card Image Placeholder */}
                            <div className={`w-full aspect-video rounded-2xl bg-gradient-to-br ${work.color} overflow-hidden relative border border-white/10 shadow-lg group-hover:border-[#D4AF37]/50 transition-colors duration-500`}>
                                {/* Abstract UI Placeholder pattern instead of image */}
                                <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] mix-blend-overlay"></div>
                                <div className="absolute inset-0 flex flex-col p-6 pointer-events-none">
                                    <div className="flex items-center justify-between mb-auto">
                                        <div className="w-8 h-8 rounded-full bg-white/20"></div>
                                        <div className="flex space-x-2">
                                            <div className="w-12 h-3 bg-white/20 rounded"></div>
                                            <div className="w-12 h-3 bg-white/20 rounded"></div>
                                        </div>
                                    </div>
                                    <div className="space-y-3">
                                        <div className="w-2/3 h-6 bg-white/20 rounded"></div>
                                        <div className="w-1/2 h-4 bg-white/10 rounded"></div>
                                    </div>
                                </div>
                                
                                {/* Hover overlay */}
                                <div className="absolute inset-0 bg-[#0F0F0F]/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-sm">
                                    <a 
                                        href={work.url} 
                                        target="_blank" 
                                        rel="noreferrer"
                                        className="bg-gradient-to-r from-[#4B0082] to-[#D4AF37] text-white font-bold py-3 px-6 rounded-full flex items-center transform scale-90 group-hover:scale-100 transition-transform duration-300 shadow-xl"
                                    >
                                        View Website <ArrowUpRight className="ml-2 w-5 h-5" />
                                    </a>
                                </div>
                            </div>
                            
                            {/* Card Content */}
                            <div className="mt-5 px-1">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <h3 className="text-xl font-bold text-white mb-2 group-hover:text-[#D4AF37] transition-colors">{work.name}</h3>
                                        <span className="inline-block px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs text-gray-400 font-medium">
                                            {work.label}
                                        </span>
                                    </div>
                                    <a href={work.url} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white group-hover:bg-[#D4AF37] group-hover:text-black group-hover:border-[#D4AF37] transition-all">
                                        <ArrowUpRight className="w-5 h-5" />
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
                
                <div className="mt-16 text-center">
                    <button className="bg-white/5 text-white font-bold py-4 px-10 rounded-full backdrop-blur-md border border-white/10 transition-transform hover:scale-105 hover:bg-white/10">
                        View All Projects
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Portfolio;
