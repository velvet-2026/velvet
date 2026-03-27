"use client";

import React from "react";
import { motion } from "framer-motion";
import { CheckCircle, Database, LayoutDashboard, ShieldCheck, ShoppingBag, Users } from "lucide-react";

const features = [
    {
        icon: <Database className="w-6 h-6 text-[#D4AF37]" />,
        title: "Product Management",
        description: "Easily Add, Edit, or Delete products with a few clicks. Manage inventory seamlessly."
    },
    {
        icon: <ShoppingBag className="w-6 h-6 text-[#4B0082]" />,
        title: "Order Fulfillment",
        description: "Manage and track orders from purchase to delivery. Integrated shipping status."
    },
    {
        icon: <Users className="w-6 h-6 text-[#D4AF37]" />,
        title: "Customer Tracking",
        description: "Track customer history, preferences, and details to build long-term relationships."
    },
    {
        icon: <LayoutDashboard className="w-6 h-6 text-[#4B0082]" />,
        title: "Dashboard Analytics",
        description: "Visual charts for sales, visitors, and revenue to make data-driven decisions."
    },
    {
        icon: <ShieldCheck className="w-6 h-6 text-[#D4AF37]" />,
        title: "Role-Based Access",
        description: "Create team accounts with specific permissions for secure agency or staff operations."
    }
];

const AdminFeature = () => {
    return (
        <section className="py-24 px-4 sm:px-6 lg:px-8 relative z-10 bg-[#0F0F0F] overflow-hidden">
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#4B0082]/10 rounded-full blur-[100px]"></div>
            
            <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
                
                {/* Content Side */}
                <div className="w-full lg:w-1/2">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white font-heading leading-tight">
                            Smart <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] to-[#F3E5AB]">Admin Systems</span>
                        </h2>
                        <p className="text-xl text-gray-400 mb-10">
                            Take full control of your business. Our custom-built admin panels provide everything you need to manage your platform efficiently, without technical knowledge.
                        </p>
                        
                        <div className="space-y-6">
                            {features.map((feature, index) => (
                                <motion.div 
                                    key={index}
                                    initial={{ opacity: 0, y: 10 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.4, delay: index * 0.1 }}
                                    className="flex items-start"
                                >
                                    <div className="bg-white/5 p-3 rounded-lg border border-white/10 mr-4 mt-1">
                                        {feature.icon}
                                    </div>
                                    <div>
                                        <h4 className="text-lg font-bold text-white mb-1">{feature.title}</h4>
                                        <p className="text-gray-400 text-sm leading-relaxed">{feature.description}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                        
                        <motion.button 
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.6 }}
                            className="mt-12 bg-white/10 text-white font-bold py-4 px-8 rounded-full backdrop-blur-md border border-white/20 transition-transform hover:scale-105 hover:bg-white/20 flex items-center"
                        >
                            <LayoutDashboard className="w-5 h-5 mr-2" />
                            See Dashboard Demo
                        </motion.button>
                    </motion.div>
                </div>

                {/* Visual Side */}
                <div className="w-full lg:w-1/2 relative h-[500px]">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, x: 30 }}
                        whileInView={{ opacity: 1, scale: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="absolute inset-0 flex items-center justify-center p-4"
                    >
                        {/* Mockup Container */}
                        <div className="w-full h-full max-h-[450px] bg-[#111] rounded-2xl border border-white/10 shadow-[0_20px_50px_rgba(75,0,130,0.2)] overflow-hidden flex flex-col relative z-20">
                            
                            {/* Mockup Header */}
                            <div className="h-14 bg-[#1A1A1A] border-b border-white/5 flex items-center justify-between px-6">
                                <div className="flex space-x-2">
                                    <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                                    <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                                    <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
                                </div>
                                <div className="flex items-center space-x-3">
                                    <div className="w-6 h-6 rounded-full bg-[#D4AF37]/50"></div>
                                    <div className="h-3 w-20 bg-white/10 rounded"></div>
                                </div>
                            </div>
                            
                            {/* Mockup Body */}
                            <div className="flex-grow flex p-4 gap-4">
                                {/* Sidebar */}
                                <div className="w-1/4 bg-[#1A1A1A] rounded-xl border border-white/5 p-4 flex flex-col space-y-4">
                                    {[1, 2, 3, 4, 5].map(i => (
                                        <div key={i} className={`h-8 w-full rounded-md ${i === 2 ? 'bg-[#4B0082]/40 border border-[#4B0082]/50' : 'bg-white/5'}`}></div>
                                    ))}
                                </div>
                                
                                {/* Main Content */}
                                <div className="w-3/4 flex flex-col gap-4">
                                    {/* Stats Row */}
                                    <div className="flex gap-4 h-1/4">
                                        <div className="flex-1 bg-gradient-to-br from-[#4B0082]/20 to-transparent border border-[#4B0082]/30 rounded-xl p-4 flex flex-col justify-center">
                                            <div className="h-2 w-16 bg-white/20 rounded mb-2"></div>
                                            <div className="h-6 w-24 bg-white/40 rounded"></div>
                                        </div>
                                        <div className="flex-1 bg-gradient-to-br from-[#D4AF37]/20 to-transparent border border-[#D4AF37]/30 rounded-xl p-4 flex flex-col justify-center">
                                            <div className="h-2 w-16 bg-white/20 rounded mb-2"></div>
                                            <div className="h-6 w-24 bg-white/40 rounded"></div>
                                        </div>
                                    </div>
                                    
                                    {/* Graph Area */}
                                    <div className="flex-grow bg-[#1A1A1A] rounded-xl border border-white/5 p-4 flex flex-col justify-end gap-2 relative overflow-hidden">
                                        <div className="absolute top-4 left-4 h-3 w-32 bg-white/10 rounded"></div>
                                        <div className="flex items-end justify-between h-3/4 gap-2 px-2">
                                            {[40, 70, 45, 90, 65, 80, 50, 100].map((height, i) => (
                                                <div key={i} className="w-full bg-[#4B0082]/60 rounded-t-sm" style={{ height: `${height}%` }}>
                                                    <div className="w-full bg-[#D4AF37]/80 rounded-t-sm" style={{ height: `${height * 0.4}%` }}></div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Floating elements */}
                        <motion.div 
                            animate={{ y: [-10, 10, -10] }}
                            transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
                            className="absolute -right-6 bottom-20 z-30 bg-white/10 backdrop-blur-xl p-4 rounded-xl border border-white/20 shadow-2xl flex items-center gap-3"
                        >
                            <div className="p-2 bg-green-500/20 rounded-full">
                                <CheckCircle className="w-5 h-5 text-green-400" />
                            </div>
                            <div>
                                <div className="h-2 w-20 bg-white/80 rounded mb-1"></div>
                                <div className="h-2 w-16 bg-white/40 rounded"></div>
                            </div>
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default AdminFeature;
