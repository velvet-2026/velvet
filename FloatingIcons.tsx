"use client";

import React, { useEffect, useState } from "react";

const FloatingIcons = () => {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;

    // Manual positions for 13 images (1-6, 8-14)
    const icons = [
        { id: 1, top: "5%", left: "5%", widthClass: "w-96" },
        { id: 2, top: "15%", left: "25%", widthClass: "w-64" },
        { id: 3, top: "5%", right: "10%", widthClass: "w-[30rem]" },
        { id: 4, top: "35%", left: "5%", widthClass: "w-80" },
        { id: 5, top: "25%", right: "25%", widthClass: "w-[25rem]" },
        { id: 6, top: "50%", left: "-5%", widthClass: "w-96" },
        { id: 8, top: "40%", right: "-5%", widthClass: "w-[35rem]" },
        { id: 9, top: "65%", left: "10%", widthClass: "w-72" },
        { id: 10, top: "60%", right: "10%", widthClass: "w-[28rem]" },
        { id: 11, top: "80%", left: "0%", widthClass: "w-80" },
        { id: 12, top: "75%", right: "5%", widthClass: "w-64" },
        { id: 13, top: "90%", left: "20%", widthClass: "w-[32rem]" },
        { id: 14, top: "85%", right: "25%", widthClass: "w-72" },
    ];

    return (
        <div className="fixed inset-0 pointer-events-none z-[-10] overflow-hidden h-screen bg-black">
            {icons.map((item, index) => {
                // Varied animation duration (15s - 30s)
                const duration = 15 + (index % 5) * 3 + Math.random() * 5;
                // Random delay (0s - 5s)
                const delay = Math.random() * 5;

                return (
                    <div
                        key={item.id}
                        className={`absolute opacity-30 transition-opacity duration-500 animate-float-slow ${item.widthClass}`}
                        style={{
                            top: item.top,
                            left: item.left,
                            right: item.right,
                            animationDuration: `${duration}s`,
                            animationDelay: `${delay}s`,
                            filter: "drop-shadow(0 0 10px rgba(255, 255, 255, 0.1))"
                        }}
                    >
                        <img
                            src={`/image/${item.id}.png`}
                            alt=""
                            className="w-full h-auto object-contain"
                            onError={(e) => {
                                e.currentTarget.style.display = "none";
                            }}
                        />
                    </div>
                );
            })}
        </div>
    );
};

export default FloatingIcons;
