import { motion } from "framer-motion";
import Magnetic from "./Magnetic";

export default function CTA() {
    return (
        <section className="relative flex flex-col items-center justify-center py-40 text-center overflow-hidden">
            {/* Background Gradients */}
            <div className="absolute inset-x-0 bottom-0 h-full bg-gradient-to-t from-indigo-950/30 to-transparent pointer-events-none" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[300px] w-[600px] bg-indigo-600/20 blur-[100px] -z-10 rounded-full" />

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="relative z-10"
            >
                <h2 className="mb-6 text-4xl font-light text-white md:text-6xl tracking-tight">
                    ¿Te resuena?
                </h2>

                <p className="mb-12 max-w-lg mx-auto px-6 text-xl text-zinc-400 leading-relaxed">
                    Si buscas un lugar tranquilo y respetuoso, estaremos encantados de recibirte.
                </p>

                <motion.a
                    href="https://t.me/+1TvnJudDU3VlZTE0"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.98 }}
                    className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-white px-10 py-5 text-lg font-semibold text-zinc-950 shadow-2xl shadow-indigo-500/20 transition-all hover:shadow-indigo-500/40"
                >
                    <span className="relative z-10">Unirme al grupo</span>
                    <svg className="relative z-10 h-5 w-5 fill-current transition-transform group-hover:translate-x-1" viewBox="0 0 24 24">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z" />
                    </svg>

                    {/* Shimmer effect */}
                    <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-1000 group-hover:translate-x-full" />
                </motion.a>
            </motion.div>
        </section>
    );
}
