import React from 'react';
import { Instagram, MessageCircle } from 'lucide-react';

const Footer: React.FC = () => {
    return (
        <footer className="footer bg-bg border-t border-white/5 py-16">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-16">
                    {/* Left Side: Logo & Quote */}
                    <div className="max-w-xl">
                        <div className="flex items-center gap-2 mb-6 group cursor-default">
                            <div className="flex-shrink-0 transition-all duration-300 group-hover:scale-110">
                                <img
                                    src="/icon.png"
                                    alt="LAYOUTLAB Logo"
                                    className="h-10 w-auto object-contain transition-all duration-500"
                                />
                            </div>
                            <h2 className="text-2xl font-display font-bold tracking-tight text-white uppercase">
                                Layerly
                            </h2>
                        </div>

                        <p className="text-slate-400 text-lg font-medium italic leading-relaxed">
                            "The best code is the code that goes unnoticed because it works so flawlessly."
                        </p>
                    </div>

                    {/* Right Side: Chat with Developer */}
                    <div className="flex flex-col items-center md:items-end">
                        <h3 className="text-xs font-bold text-slate-500 uppercase tracking-[0.2em] mb-6">
                            Chat with Developer
                        </h3>

                        <div className="flex gap-4">
                            <a
                                href="https://www.instagram.com/vingstech.in/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 px-6 py-3 bg-white/5 border border-white/10 rounded-xl text-white hover:bg-white/10 hover:border-accent/50 hover:text-accent transition-all duration-300"
                                title="Instagram"
                            >
                                <Instagram size={18} />
                                <span className="font-semibold text-sm">Instagram</span>
                            </a>

                            <a
                                href="https://wa.me/+918778264166"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 px-6 py-3 bg-white/5 border border-white/10 rounded-xl text-white hover:bg-white/10 hover:border-accent/50 hover:text-accent transition-all duration-300"
                                title="WhatsApp"
                            >
                                <MessageCircle size={18} />
                                <span className="font-semibold text-sm">WhatsApp</span>
                            </a>
                        </div>
                    </div>
                </div>

                <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 relative">
                    <p className="text-slate-500 text-sm order-2 md:order-1">
                        © {new Date().getFullYear()} LAYERLY. Crafted with passion.
                    </p>

                    <div className="md:absolute md:left-1/2 md:-translate-x-1/2 order-1 md:order-2">
                        <div className="flex-shrink-0 transition-all duration-300 group-hover:scale-110">
                            <img
                                src="/icon.png"
                                alt="LAYOUTLAB Logo"
                                className="h-10 w-auto object-contain transition-all duration-500"
                            />
                        </div>
                    </div>

                    <p className="text-slate-500 text-sm flex items-center gap-2 order-3">
                        Powered by <span className="text-slate-300 font-semibold tracking-wide">Vings Tech Projects</span>
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;

