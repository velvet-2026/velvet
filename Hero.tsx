"use client";

import React from "react";
import { motion } from "framer-motion";

const Hero = () => {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-32 pb-20">
            {/* Background Elements */}
            <div className="absolute inset-0 bg-black">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#4B0082] rounded-full mix-blend-screen filter blur-[128px] opacity-20 animate-blob"></div>
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#D4AF37] rounded-full mix-blend-screen filter blur-[128px] opacity-10 animate-blob animation-delay-2000"></div>
            </div>

            <div className="container mx-auto px-4 relative z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="max-w-4xl mx-auto"
                >
                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 font-heading tracking-tighter leading-tight">
                        We Build High-Converting <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] to-[#F3E5AB]">Websites</span> for Modern Brands
                    </h1>
                    <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
                        From idea to launch — we design, develop, and scale your digital presence globally.
                    </p>

                    <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-20">
                        <button className="w-full sm:w-auto bg-gradient-to-r from-[#4B0082] to-[#D4AF37] text-white font-bold py-4 px-8 rounded-full transition-transform hover:scale-105 shadow-[0_0_20px_rgba(212,175,55,0.3)]">
                            Get Proposal
                        </button>
                        <button className="w-full sm:w-auto bg-white/5 text-white font-bold py-4 px-8 rounded-full backdrop-blur-md border border-white/10 transition-transform hover:scale-105 hover:bg-white/10">
                            View Our Work
                        </button>
                    </div>

                    <div className="relative flex justify-center items-center h-64 md:h-80 w-full max-w-3xl mx-auto">
                        {/* Main Center Dashboard Mockup */}
                        <motion.div
                            animate={{ y: [0, -10, 0] }}
                            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                            className="relative z-20 w-full md:w-[600px] p-6 rounded-2xl bg-white/[0.03] backdrop-blur-2xl border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
                        >
                            <div className="flex gap-2 mb-6 border-b border-white/10 pb-4">
                                <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                                <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                                <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
                            </div>
                            <div className="space-y-4">
                                <div className="flex justify-between items-center bg-white/5 p-4 rounded-xl border border-white/5">
                                    <div className="flex gap-4 items-center">
                                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#4B0082] to-[#D4AF37]"></div>
                                        <div className="space-y-2">
                                            <div className="h-2 w-24 bg-white/20 rounded"></div>
                                            <div className="h-2 w-16 bg-white/10 rounded"></div>
                                        </div>
                                    </div>
                                    <div className="h-8 w-24 bg-white/10 rounded-lg"></div>
                                </div>
                                <div className="flex gap-4">
                                    <div className="h-32 w-1/3 bg-white/5 rounded-xl border border-white/5 p-4">
                                        <div className="h-2 w-1/2 bg-white/20 rounded mb-4"></div>
                                        <div className="h-16 w-full bg-gradient-to-t from-[#D4AF37]/20 to-transparent rounded"></div>
                                    </div>
                                    <div className="h-32 w-2/3 bg-white/5 rounded-xl border border-white/5 p-4">
                                        <div className="h-2 w-1/3 bg-white/20 rounded mb-4"></div>
                                        <div className="space-y-3">
                                            <div className="h-2 w-full bg-white/10 rounded"></div>
                                            <div className="h-2 w-5/6 bg-white/10 rounded"></div>
                                            <div className="h-2 w-4/6 bg-white/10 rounded"></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        {/* Floating Card Left */}
                        <motion.div
                            animate={{ y: [0, 15, 0] }}
                            transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
                            className="absolute -left-4 sm:-left-12 lg:-left-24 top-10 z-10 w-48 sm:w-64 p-4 rounded-xl bg-[#4B0082]/20 backdrop-blur-xl border border-[#4B0082]/30 shadow-2xl hidden md:block"
                        >
                            <div className="flex items-center gap-3 mb-4 border-b border-white/10 pb-3">
                                <div className="p-2 bg-white/10 rounded-lg text-xs font-bold text-[#D4AF37]">SEO</div>
                                <div className="h-2 w-20 bg-white/20 rounded"></div>
                            </div>
                            <div className="space-y-3">
                                <div className="flex justify-between items-center">
                                    <div className="h-2 w-16 bg-white/10 rounded"></div>
                                    <div className="h-2 w-8 bg-green-400/50 rounded"></div>
                                </div>
                                <div className="flex justify-between items-center">
                                    <div className="h-2 w-20 bg-white/10 rounded"></div>
                                    <div className="h-2 w-8 bg-green-400/50 rounded"></div>
                                </div>
                            </div>
                        </motion.div>

                        {/* Floating Card Right */}
                        <motion.div
                            animate={{ y: [0, -20, 0] }}
                            transition={{ repeat: Infinity, duration: 6, ease: "easeInOut", delay: 2 }}
                            className="absolute -right-4 sm:-right-12 lg:-right-24 bottom-10 z-30 w-56 sm:w-64 p-5 rounded-xl bg-[#D4AF37]/10 backdrop-blur-xl border border-[#D4AF37]/30 shadow-2xl hidden md:block"
                        >
                            <div className="flex items-center justify-between mb-4">
                                <div className="h-3 w-1/2 bg-white/20 rounded"></div>
                                <div className="w-8 h-4 rounded-full bg-green-500/40"></div>
                            </div>
                            <div className="flex items-end gap-2 h-16 w-full">
                                <div className="w-1/4 bg-[#4B0082]/50 h-1/3 rounded-t-sm"></div>
                                <div className="w-1/4 bg-[#4B0082]/60 h-1/2 rounded-t-sm"></div>
                                <div className="w-1/4 bg-[#4B0082]/80 h-3/4 rounded-t-sm"></div>
                                <div className="w-1/4 bg-[#D4AF37]/80 h-full rounded-t-sm"></div>
                            </div>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
