"use client";

import React from "react";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

const packages = [
    {
        name: "Basic Package",
        description: "Perfect for getting your digital presence off the ground.",
        features: [
            "Website design & development",
            "Product catalog",
            "Facebook chat order system",
            "Domain & hosting setup"
        ],
        recommended: false
    },
    {
        name: "Standard Package",
        description: "Everything you need to sell and scale online.",
        features: [
            "Includes Basic features",
            "Admin panel (CRUD system)",
            "Payment integrations (QPay, SocialPay, Visa, Mastercard)",
            "SEO setup",
            "Shipping system",
            "3 months support"
        ],
        recommended: true
    },
    {
        name: "Premium Package",
        description: "The complete setup for industry leaders.",
        features: [
            "Includes Standard features",
            "Professional product photography",
            "Social media content plan",
            "1-year technical support"
        ],
        recommended: false
    }
];

const Packages = () => {
    return (
        <section className="py-24 px-4 sm:px-6 lg:px-8 relative z-10 bg-black">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white font-heading">
                            Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] to-[#F3E5AB]">Packages</span>
                        </h2>
                        <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                            Transparent service tiers designed to fit your business goals.
                        </p>
                    </motion.div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6 lg:gap-8">
                    {packages.map((pkg, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className={`relative bg-white/5 backdrop-blur-xl border ${pkg.recommended ? 'border-[#D4AF37]' : 'border-white/10'} p-8 rounded-3xl flex flex-col ${pkg.recommended ? 'shadow-[0_0_30px_rgba(212,175,55,0.15)] md:-translate-y-4' : ''}`}
                        >
                            {pkg.recommended && (
                                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center">
                                    <span className="bg-gradient-to-r from-[#4B0082] to-[#D4AF37] text-white text-xs font-bold uppercase tracking-wider py-2 px-6 rounded-full shadow-lg">
                                        Most Recommended
                                    </span>
                                </div>
                            )}
                            
                            <div className="mb-8 mt-4">
                                <h3 className="text-2xl font-bold text-white mb-3">{pkg.name}</h3>
                                <p className="text-gray-400">{pkg.description}</p>
                            </div>
                            
                            <div className="flex-grow">
                                <ul className="space-y-4">
                                    {pkg.features.map((feature, fIndex) => (
                                        <li key={fIndex} className="flex items-start text-gray-300">
                                            <CheckCircle2 className={`w-5 h-5 mr-3 flex-shrink-0 ${pkg.recommended ? 'text-[#D4AF37]' : 'text-gray-500'}`} />
                                            <span>{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            
                            <button className={`w-full mt-10 py-4 rounded-xl font-bold transition-all ${pkg.recommended ? 'bg-gradient-to-r from-[#4B0082] to-[#D4AF37] text-white hover:shadow-[0_0_20px_rgba(212,175,55,0.4)] hover:scale-105' : 'bg-white/10 text-white hover:bg-white/20 hover:scale-105'}`}>
                                Choose {pkg.name.split(' ')[0]}
                            </button>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Packages;
