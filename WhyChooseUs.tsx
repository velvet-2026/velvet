"use client";

import React from "react";
import { motion } from "framer-motion";
import { Code2, Globe2, Zap, Rocket, LineChart } from "lucide-react";

const reasons = [
    {
        icon: <Code2 className="w-8 h-8 text-[#D4AF37]" />,
        title: "Custom-built Systems",
        description: "We don't use limiting templates. Every line of code is written to fit your exact business needs."
    },
    {
        icon: <Globe2 className="w-8 h-8 text-[#4B0082]" />,
        title: "International-Ready",
        description: "Multi-language support, global payment gateways, and international shipping setups built-in."
    },
    {
        icon: <Zap className="w-8 h-8 text-[#D4AF37]" />,
        title: "Fast Delivery",
        description: "Agile development process ensures your website goes live quickly without compromising quality."
    },
    {
        icon: <Rocket className="w-8 h-8 text-[#4B0082]" />,
        title: "Scalable Architecture",
        description: "Built on modern frameworks (Next.js, React) to grow seamlessly as your business scales."
    },
    {
        icon: <LineChart className="w-8 h-8 text-[#D4AF37]" />,
        title: "Business-Focused",
        description: "We develop with conversion in mind. It's not just a website; it's a sales engine."
    }
];

const WhyChooseUs = () => {
    return (
        <section className="py-24 px-4 sm:px-6 lg:px-8 relative z-10 bg-[#0A0A0A]">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white font-heading">
                            Why Choose <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4B0082] to-[#D4AF37]">Velvet Solution</span>
                        </h2>
                        <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                            We bring Silicon Valley standards to your local and global digital presence.
                        </p>
                    </motion.div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-center">
                    {reasons.map((reason, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className={`bg-[#111] border border-white/5 p-8 rounded-2xl hover:border-[#D4AF37]/30 transition-colors group ${index === reasons.length - 1 ? 'md:col-span-2 lg:col-span-1' : ''}`}
                        >
                            <div className="mb-6 inline-block p-3 bg-white/5 rounded-xl border border-white/5 group-hover:scale-110 transition-transform">
                                {reason.icon}
                            </div>
                            <h3 className="text-2xl font-bold mb-3 text-white">{reason.title}</h3>
                            <p className="text-gray-400 leading-relaxed text-sm">
                                {reason.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WhyChooseUs;
