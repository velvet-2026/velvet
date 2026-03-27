"use client";

import React from "react";
import { motion } from "framer-motion";
import { Layout, Code, ShoppingCart, LayoutDashboard, Search, CreditCard, Globe } from "lucide-react";

const services = [
    {
        icon: <Layout className="w-8 h-8 text-[#D4AF37]" />,
        title: "Website Design (UI/UX)",
        description: "Premium, modern, and user-centric designs that elevate your brand and engage your audience."
    },
    {
        icon: <Code className="w-8 h-8 text-[#4B0082]" />,
        title: "Website Development",
        description: "Robust full-stack development using the latest technologies for blazing fast and scalable websites."
    },
    {
        icon: <ShoppingCart className="w-8 h-8 text-[#D4AF37]" />,
        title: "E-commerce Systems",
        description: "High-converting online stores tailored to your products, built for global reach."
    },
    {
        icon: <LayoutDashboard className="w-8 h-8 text-[#4B0082]" />,
        title: "Admin Dashboard Systems",
        description: "Custom admin panels to easily manage your content, orders, and customer data in one place."
    },
    {
        icon: <Search className="w-8 h-8 text-[#D4AF37]" />,
        title: "SEO Optimization",
        description: "Data-driven SEO strategies to ensure your website ranks high and attracts the right traffic."
    },
    {
        icon: <CreditCard className="w-8 h-8 text-[#4B0082]" />,
        title: "Payment Integration",
        description: "Seamless integration with local and international payment gateways (QPay, SocialPay, Visa, Mastercard)."
    },
    {
        icon: <Globe className="w-8 h-8 text-[#D4AF37]" />,
        title: "International Shipping Setup",
        description: "Automated shipping integrations to help you deliver your physical products anywhere in the world."
    }
];

const WebsiteServices = () => {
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
                            What We Do <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4B0082] to-[#D4AF37]">Best</span>
                        </h2>
                        <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                            We are a website-first agency. We build modern, scalable, and international-level platforms.
                        </p>
                    </motion.div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 justify-center">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="bg-white/5 backdrop-blur-md border border-white/10 p-8 rounded-2xl hover:bg-white/10 transition-all hover:-translate-y-2 group"
                        >
                            <div className="w-16 h-16 bg-[#1A1A1A] rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-[0_4px_20px_rgba(0,0,0,0.5)] border border-white/5">
                                {service.icon}
                            </div>
                            <h3 className="text-xl font-bold mb-3 text-white">{service.title}</h3>
                            <p className="text-gray-400 leading-relaxed text-sm">
                                {service.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WebsiteServices;
