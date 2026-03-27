"use client";

import React from "react";
import { Phone, Mail, MapPin, Calendar } from "lucide-react";

const ContactSection = () => {
    return (
        <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white font-heading">
                        Бидэнтэй холбоо барих
                    </h2>
                    <p className="text-xl text-purple-200">
                        Таны бизнесийн хөгжилд бид ямар тус болохыг мэдэхийг хүсвэл бидэнтэй холбогдоорой
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-12">
                    <div>
                        <h3 className="text-2xl font-bold mb-6 text-white">Мэдээлэл</h3>
                        <div className="space-y-6">
                            {/* Утас */}
                            <div className="flex items-center space-x-4">
                                <div className="w-12 h-12 bg-[#4B0082]/20 rounded-full flex items-center justify-center">
                                    <Phone className="w-6 h-6 text-[#D4AF37]" />
                                </div>
                                <div>
                                    <p className="font-semibold text-white">Утас</p>
                                    <p className="text-purple-200">80803413, 94401393</p>
                                </div>
                            </div>

                            {/* Имэйл */}
                            <div className="flex items-center space-x-4">
                                <div className="w-12 h-12 bg-[#4B0082]/20 rounded-full flex items-center justify-center">
                                    <Mail className="w-6 h-6 text-[#D4AF37]" />
                                </div>
                                <div>
                                    <p className="font-semibold text-white">Имэйл</p>
                                    <a href="mailto:velvet.agency.llc@gmail.com" className="text-purple-200 hover:text-[#D4AF37] transition-colors">
                                        velvet.agency.llc@gmail.com
                                    </a>
                                </div>
                            </div>

                            {/* Хаяг + Google Maps холболт */}
                            <div className="flex items-start space-x-4">
                                <div className="w-12 h-12 bg-[#4B0082]/20 rounded-full flex items-center justify-center flex-shrink-0">
                                    <MapPin className="w-6 h-6 text-[#D4AF37]" />
                                </div>
                                <div>
                                    <p className="font-semibold text-white">Хаяг</p>
                                    <a
                                        href="https://www.google.com/maps/search/?api=1&query=WWFJ%2B379+Ulaanbaatar"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-purple-200 hover:text-[#D4AF37] transition-colors leading-relaxed"
                                    >
                                        WWFJ+379 Beijing St 27/1 8th khoroo, BDSec Joint Stock Company, 27/1 building, Ulaanbaatar 14191 - 3 давхар 304 тоот
                                        <span className="block text-[#D4AF37] text-sm mt-1 underline">Google Map дээр харах →</span>
                                    </a>
                                </div>
                            </div>

                            <div className="flex items-center space-x-4">
                                <div className="w-12 h-12 bg-[#4B0082]/20 rounded-full flex items-center justify-center">
                                    <Calendar className="w-6 h-6 text-[#D4AF37]" />
                                </div>
                                <div>
                                    <p className="font-semibold text-white">Ажлын цаг</p>
                                    <p className="text-purple-200">Даваа - Баасан, 09:00 - 18:00</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="bg-white/5 p-8 rounded-3xl border border-white/10 backdrop-blur-md shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
                        <h3 className="text-2xl font-bold mb-6 text-white">Хүсэлт илгээх</h3>
                        <form className="space-y-5" action="mailto:velvet.agency.llc@gmail.com" method="post" encType="text/plain">
                            <div>
                                <label className="block text-sm font-medium text-purple-200 mb-2">Нэр <span className="text-[#D4AF37]">*</span></label>
                                <input
                                    type="text"
                                    name="Name"
                                    required
                                    className="w-full px-4 py-3 bg-[#0F0F0F]/50 border border-[#4B0082]/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D4AF37] text-white transition-all"
                                    placeholder="Таны нэр"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-purple-200 mb-2">Бизнесийн төрөл</label>
                                <input
                                    type="text"
                                    name="Business Type"
                                    className="w-full px-4 py-3 bg-[#0F0F0F]/50 border border-[#4B0082]/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D4AF37] text-white transition-all"
                                    placeholder="Худалдаа, Боловсрол, Үйлчилгээ гэх мэт"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-purple-200 mb-2">Зорилго</label>
                                <input
                                    type="text"
                                    name="Goal"
                                    className="w-full px-4 py-3 bg-[#0F0F0F]/50 border border-[#4B0082]/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D4AF37] text-white transition-all"
                                    placeholder="Шинэ вэбсайт хийлгэх, Систем хөгжүүлэх..."
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-purple-200 mb-2">Төсвийн боломж</label>
                                <select 
                                    name="Budget" 
                                    className="w-full px-4 py-3 bg-[#0F0F0F] border border-[#4B0082]/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D4AF37] text-white appearance-none transition-all cursor-pointer"
                                    style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%23D4AF37'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E\")", backgroundRepeat: "no-repeat", backgroundPosition: "right 1rem center", backgroundSize: "1.5em 1.5em" }}
                                >
                                    <option value="">Сонгох...</option>
                                    <option value="1M - 3M">1,000,000₮ - 3,000,000₮</option>
                                    <option value="3M - 5M">3,000,000₮ - 5,000,000₮</option>
                                    <option value="5M+">5,000,000₮ дээш</option>
                                </select>
                            </div>
                            <button
                                type="submit"
                                className="w-full mt-6 bg-gradient-to-r from-[#4B0082] to-[#D4AF37] text-white font-bold py-4 px-6 rounded-xl transition-transform hover:scale-105 shadow-[0_0_20px_rgba(212,175,55,0.3)] hover:shadow-[0_0_30px_rgba(212,175,55,0.5)] cursor-pointer"
                            >
                                Санал авах
                            </button>
                        </form>
                    </div>
                </div>

                {/* Social Buttons under the grid container */}
                <div className="mt-16 pt-10 border-t border-white/5 flex flex-col items-center">
                    <h4 className="text-xl text-white font-bold mb-6 font-heading">Шууд холбогдох</h4>
                    <div className="flex flex-wrap justify-center gap-4">
                        <a href="https://m.me/velvetsolution" target="_blank" rel="noreferrer" className="flex items-center gap-3 bg-[#0084FF]/20 border border-[#0084FF]/50 text-white px-8 py-4 rounded-xl font-bold hover:bg-[#0084FF]/40 transition-colors shadow-lg group">
                            <svg className="w-6 h-6 text-[#0084FF] group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path d="M12 2C6.477 2 2 6.145 2 11.258c0 2.91 1.488 5.496 3.791 7.195v3.406c0 .484.536.772.946.518l3.418-2.12c1.23.344 2.536.529 3.845.529 5.523 0 10-4.145 10-9.258C24 6.145 19.523 2 12 2zm1.094 12.394l-2.618-2.793-5.11 2.793 5.61-5.968 2.651 2.766 5.078-2.766-5.611 5.968z"></path>
                            </svg>
                            Messenger
                        </a>
                        <a href="https://wa.me/97680803413" target="_blank" rel="noreferrer" className="flex items-center gap-3 bg-[#25D366]/20 border border-[#25D366]/50 text-white px-8 py-4 rounded-xl font-bold hover:bg-[#25D366]/40 transition-colors shadow-lg group">
                            <svg className="w-6 h-6 text-[#25D366] group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path d="M11.996 2.004c-5.52 0-9.996 4.477-9.996 9.997 0 1.944.551 3.766 1.503 5.312L2 22l4.836-1.267a9.965 9.965 0 0 0 5.16 1.433c5.52 0 9.996-4.476 9.996-9.996 0-5.52-4.476-9.997-9.996-9.997zM16.32 15.69c-.218.614-1.248 1.156-1.748 1.206-.497.05-1.042.102-3.08-1.01-2.435-1.328-4.004-3.83-4.126-3.998-.124-.166-.983-1.306-.983-2.49 0-1.182.607-1.766.824-1.994.218-.228.472-.284.63-.284.158 0 .315-.002.456 0 .149.002.345-.054.542.428.196.48.667 1.636.726 1.75.059.116.098.252.019.412-.078.16-.118.26-.236.4-.118.14-.245.302-.352.41-.116.118-.236.248-.106.474.13.226.578.96 1.243 1.554.858.766 1.583 1.002 1.815 1.116.234.114.37.094.508-.058.136-.153.585-.68.74-9.14.156-.232.312-.194.526-.114.214.078 1.352.64 1.585.756.234.116.39.176.448.272.057.098.057.568-.16 1.182z"></path>
                            </svg>
                            WhatsApp
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ContactSection;
