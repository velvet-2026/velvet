"use client";

import React from "react";
import { motion } from "framer-motion";

const CTASection = () => {
    return (
        <section className="py-24 px-4 sm:px-6 lg:px-8 relative z-10 bg-[#0F0F0F] flex justify-center">
            <div className="max-w-5xl w-full">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="bg-gradient-to-br from-[#4B0082]/20 to-[#D4AF37]/10 border border-white/10 rounded-3xl p-10 md:p-16 text-center shadow-[0_20px_50px_rgba(0,0,0,0.5)] relative overflow-hidden"
                >
                    {/* Abstract background shapes */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-[#D4AF37]/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2"></div>
                    <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#4B0082]/20 rounded-full blur-[80px] translate-y-1/2 -translate-x-1/2"></div>
                    
                    <div className="relative z-10">
                        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-white font-heading tracking-tight">
                            Let's Build Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] to-[#F3E5AB]">Website</span>
                        </h2>
                        <p className="text-xl px-4 text-gray-300 max-w-2xl mx-auto mb-10 leading-relaxed">
                            Stop losing customers to outdated designs. Partner with us to create a digital experience that converts visitors into loyal clients.
                        </p>
                        
                        <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
                            <button className="w-full sm:w-auto bg-gradient-to-r from-[#4B0082] to-[#D4AF37] text-white font-bold py-4 px-10 rounded-full transition-transform hover:scale-105 shadow-[0_0_20px_rgba(212,175,55,0.3)] text-lg">
                                Request Proposal
                            </button>
                            <a href="#contact" className="w-full sm:w-auto bg-white/5 text-white font-bold py-4 px-10 rounded-full backdrop-blur-md border border-white/10 transition-transform hover:scale-105 hover:bg-white/10 text-lg text-center">
                                Contact Us
                            </a>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default CTASection;
