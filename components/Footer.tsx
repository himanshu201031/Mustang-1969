"use client";

import React from "react";
import { Instagram, Twitter, Facebook, ArrowUpRight, Github, Mail } from "lucide-react";


export const Footer = () => {
    const socialLinks = [
        { name: "INSTAGRAM", icon: <Instagram className="w-4 h-4" />, href: "#" },
        { name: "TWITTER", icon: <Twitter className="w-4 h-4" />, href: "#" },
        { name: "FACEBOOK", icon: <Facebook className="w-4 h-4" />, href: "#" },
        { name: "GITHUB", icon: <Github className="w-4 h-4" />, href: "#" },
    ];

    return (
        <footer className="py-24 bg-black border-t border-white/5 font-roboto-slab">
            <div className="max-w-7xl mx-auto px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
                    {/* Brand Section */}
                    <div className="lg:col-span-2">
                        <h2 className="text-vintage-white font-anton text-6xl mb-6 tracking-widest leading-none">
                            STAY <span className="text-mustang-red">DRIVEN.</span>
                        </h2>
                        <p className="text-gray-500 max-w-sm text-lg leading-relaxed mb-8 italic">
                            &quot;The legend of the 1969 Mustang isn&apos;t just about the engine—it&apos;s about the soul of American performance.&quot;
                        </p>
                        <div className="flex gap-4">
                            <button className="px-6 py-3 bg-mustang-red text-white font-anton text-xs tracking-widest uppercase hover:bg-white hover:text-black transition-all duration-500 flex items-center gap-2">
                                Contact Curator <Mail className="w-4 h-4" />
                            </button>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-mustang-red font-anton text-sm tracking-[0.3em] uppercase mb-8">Navigation</h3>
                        <ul className="space-y-4 text-vintage-white/60 font-medium">
                            {["Home", "Models", "History", "Engineering", "Heritage", "Specifications"].map((item) => (
                                <li key={item}>
                                    <a href="#" className="hover:text-mustang-red transition-colors flex items-center justify-between group">
                                        {item.toUpperCase()}
                                        <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0" />
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Social Section */}
                    <div>
                        <h3 className="text-mustang-red font-anton text-sm tracking-[0.3em] uppercase mb-8">Connect</h3>
                        <ul className="space-y-6">
                            {socialLinks.map((social) => (
                                <li key={social.name}>
                                    <a href={social.href} className="flex items-center gap-4 text-vintage-white/60 hover:text-mustang-red transition-all group">
                                        <div className="p-2 border border-white/10 group-hover:border-mustang-red group-hover:bg-mustang-red/10 transition-all">
                                            {social.icon}
                                        </div>
                                        <span className="font-anton text-xs tracking-widest">{social.name}</span>
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 relative">
                    <div className="flex flex-col gap-2">
                        <p className="text-gray-600 text-[10px] tracking-widest uppercase">&copy; 2026 MUSTANG TRIBUTE. NOT AFFILIATED WITH FORD MOTOR COMPANY.</p>
                        <p className="text-gray-700 text-[9px] tracking-widest uppercase font-bold">CRAFTED FOR THE TRUE AMERICAN MUSCLE ENTHUSIAST.</p>
                    </div>

                    <div className="flex gap-8 text-[10px] text-gray-600 font-bold tracking-widest uppercase">
                        <a href="#" className="hover:text-mustang-red transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-mustang-red transition-colors">Terms of Service</a>
                    </div>

                    {/* Back to Top */}
                    <button
                        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                        className="absolute -top-6 left-1/2 -translate-x-1/2 md:left-auto md:right-0 md:translate-x-0 w-12 h-12 bg-mustang-red rounded-full flex items-center justify-center text-white hover:bg-white hover:text-black transition-all duration-500 shadow-2xl group"
                    >
                        <ArrowUpRight className="w-5 h-5 group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
                    </button>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
