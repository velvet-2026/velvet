"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Plus, ChevronDown } from "lucide-react";

const services = [
    {
        id: "web-digital",
        title: "WEB & DIGITAL",
        details: [
            {
                title: "LANDING PAGE",
                description: "Борлуулалтыг дэмжих, хэрэглэгчтэй шууд холбогдох зориулалттай нэг нүүр вэбсайт.",
            },
            {
                title: "PORTFOLIO WEBSITE",
                description: "Хувь хүн, эксперт болон контент бүтээгчдийн мэргэжлийн танилцуулга.",
            },
        ],
    },
    {
        id: "ai-creative",
        title: "AI CREATIVE & BRANDING",
        details: [
            {
                title: "VISUAL REFRESH",
                description: "AI ашиглан брэндийн 10-15 зураг, сошиал медиад зориулсан 5-8 бэлэн эх загвар (Post/Story).",
            },
            {
                title: "FULL BRANDING (PREMIUM)",
                description: "AI лого шинэчлэл, AI ашиглан бүтээсэн 4 AI Reels, 30 хоногийн контент стратеги.",
            },
        ],
    },
    {
        id: "automation",
        title: "AUTOMATION SYSTEMS",
        details: [
            {
                title: "SMART SALES BOT",
                description: "Пост болон рийл дэх сэтгэгдлүүдэд түлхүүр үгээр автоматаар хариулж, хэрэглэгчийн DM-р мэдээлэл илгээх систем.",
            },
            {
                title: "BOOKING MASTER",
                description: "Хэрэгцээ тодорхойлох асуулга явуулж, цаг товлолтыг Google Sheet эсвэл Календарьт шууд бүртгэх систем.",
            },
            {
                title: "VIRAL GIVEAWAY BOT",
                description: "Story mention-ийг хянаж, оролцогчдод автоматаар урамшууллын код илгээх систем.",
            },
        ],
    },
];

const Services = () => {
    const [expandedId, setExpandedId] = React.useState<string | null>(null);

    return (
        <section id="services" className="relative py-24 px-4 bg-black">
            <div className="container mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <div className="flex justify-center mb-6">
                        <video
                            autoPlay
                            loop
                            muted
                            playsInline
                            className="h-28 md:h-48 object-contain"
                        >
                            <source src="/image/serves.mp4" type="video/mp4" />
                        </video>
                    </div>
                    <p className="text-gray-400 max-w-2xl mx-auto">
                        Бид таны бизнесийг дараагийн түвшинд гаргах цогц шийдлүүдийг санал болгож байна.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
                    {services.map((service, index) => (
                        <motion.div
                            key={service.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className={`relative bg-black border border-gray-400 overflow-hidden transition-all duration-500 group ${expandedId === service.id ? "border-purple-500" : "hover:border-white animate-pulse-silver"
                                }`}
                            onClick={() => setExpandedId(expandedId === service.id ? null : service.id)}
                        >
                            {/* Video Background with Overlay */}
                            <div className="absolute inset-0 z-0">
                                <video
                                    autoPlay
                                    loop
                                    muted
                                    playsInline
                                    className="w-full h-full object-cover opacity-60"
                                >
                                    <source src="/image/serves.mp4" type="video/mp4" />
                                </video>
                                <div className="absolute inset-0 bg-black/40" />
                            </div>

                            <div className="relative z-10 p-8 flex flex-col items-center min-h-[300px] justify-center">
                                <h3 className="text-3xl md:text-4xl font-bold text-white mb-8 font-heading text-center tracking-[0.3em] leading-tight drop-shadow-lg">
                                    {service.title}
                                </h3>

                                <AnimatePresence>
                                    {expandedId === service.id && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: "auto", opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.4, ease: "easeInOut" }}
                                            className="w-full overflow-hidden"
                                        >
                                            <div className="pt-6 space-y-8 border-t border-white/20 mt-4 bg-black/80 backdrop-blur-sm p-4 rounded-lg">
                                                {service.details.map((detail, idx) => (
                                                    <div key={idx} className="space-y-3">
                                                        <h4 className="text-lg font-bold text-purple-400 uppercase tracking-wide">
                                                            {detail.title}
                                                        </h4>
                                                        <p className="text-gray-300 text-sm leading-relaxed">
                                                            {detail.description}
                                                        </p>
                                                        <a
                                                            href="https://m.me/yourpage"
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="inline-block px-6 py-2 border border-white/20 text-white text-xs font-bold uppercase tracking-wider hover:bg-white/10 hover:border-purple-500/50 hover:shadow-[0_0_15px_rgba(168,85,247,0.3)] transition-all duration-300"
                                                            onClick={(e) => e.stopPropagation()}
                                                        >
                                                            ҮНИЙН САНАЛ АВАХ
                                                        </a>
                                                    </div>
                                                ))}
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>

                                {expandedId !== service.id && (
                                    <div className="mt-auto pt-8">
                                        <button className="group/btn flex items-center gap-3 px-8 py-4 border border-white/50 text-white text-sm font-bold uppercase tracking-widest hover:bg-white hover:text-black hover:border-white transition-all duration-300 hover:shadow-[0_0_20px_rgba(255,255,255,0.3)]">
                                            <span>Дэлгэрэнгүй</span>
                                            <ChevronDown className="w-5 h-5 group-hover/btn:translate-y-1 transition-transform" />
                                        </button>
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
