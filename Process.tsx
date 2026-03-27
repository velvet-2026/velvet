"use client";

import React from "react";
import { motion } from "framer-motion";

const steps = [
    {
        num: "01",
        title: "Consultation",
        description: "We discuss your goals, target audience, and required features to scope out the perfect project plan."
    },
    {
        num: "02",
        title: "UX/UI Design",
        description: "Our designers craft a premium, high-converting interface tailored to your brand identity."
    },
    {
        num: "03",
        title: "Development",
        description: "Our engineers build the front-end, back-end, and custom admin systems using modern tech stacks."
    },
    {
        num: "04",
        title: "Testing & Launch",
        description: "Rigorous quality assurance ensures zero bugs before we deploy your scalable platform to the world."
    },
    {
        num: "05",
        title: "Growth & Support",
        description: "We provide ongoing technical support, SEO monitoring, and feature updates as your business grows."
    }
];

const Process = () => {
    return (
        <section className="py-24 px-4 sm:px-6 lg:px-8 relative z-10 bg-black overflow-hidden">
            <div className="max-w-7xl mx-auto relative">
                
                <div className="text-center mb-20">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white font-heading">
                            How We <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] to-[#F3E5AB]">Work</span>
                        </h2>
                        <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                            A streamlined, transparent process from your first idea to your final launch.
                        </p>
                    </motion.div>
                </div>

                <div className="relative">
                    {/* Connecting Line (Desktop) */}
                    <div className="hidden lg:block absolute top-[60px] left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#4B0082] to-transparent z-0 opacity-50"></div>
                    
                    {/* Connecting Line (Mobile) */}
                    <div className="block lg:hidden absolute top-0 bottom-0 left-[30px] w-[2px] bg-gradient-to-b from-transparent via-[#4B0082] to-transparent z-0 opacity-50"></div>

                    <div className="flex flex-col lg:flex-row gap-10 lg:gap-6 justify-between relative z-10">
                        {steps.map((step, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.15 }}
                                className="flex lg:flex-col items-start lg:items-center relative w-full lg:w-1/5"
                            >
                                {/* Circle Number */}
                                <div className="flex-shrink-0 w-16 h-16 rounded-full bg-[#111] border-2 border-[#D4AF37]/50 flex items-center justify-center mb-0 lg:mb-6 mr-6 lg:mr-0 shadow-[0_0_15px_rgba(212,175,55,0.2)] z-10">
                                    <span className="text-xl font-bold font-heading text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] to-[#F3E5AB]">
                                        {step.num}
                                    </span>
                                </div>
                                
                                {/* Content */}
                                <div className="text-left lg:text-center mt-2 lg:mt-0">
                                    <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                                    <p className="text-gray-400 text-sm leading-relaxed">
                                        {step.description}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Process;
