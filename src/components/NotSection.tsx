import { motion } from "framer-motion";

const items = [
    { text: "Ni una app de ligue", sub: "Para eso ya hay mil sitios. Aquí venimos a hablar.", delay: 0 },
    { text: "Ni contenido +18", sub: "Mantenemos el espacio limpio y seguro para todos.", delay: 0.1 },
    { text: "Ni mayores de edad", sub: "Protegemos a los nuestros. Verificación de edad obligatoria.", delay: 0.2 },
];

export default function NotSection() {
    return (
        <section className="relative py-32 overflow-hidden">
            {/* Subtle red glow for 'warning' context */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 h-[600px] w-[600px] rounded-full bg-red-900/5 blur-[120px]" />

            <div className="mx-auto max-w-5xl px-6 text-center">
                <motion.h2
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16 text-3xl font-light text-white md:text-5xl"
                >
                    Para que estés tranquilo, esto <span className="font-medium text-red-400 drop-shadow-[0_0_15px_rgba(248,113,113,0.3)]">NO</span> es...
                </motion.h2>

                <div className="grid gap-6 md:grid-cols-3">
                    {items.map((item, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            whileInView={{ opacity: 1, scale: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: item.delay, duration: 0.5 }}
                            whileHover={{ scale: 1.02 }}
                            className="group relative overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950/50 p-8 backdrop-blur-md transition-colors hover:border-red-500/20"
                        >
                            <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-transparent via-red-500/50 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />

                            <div className="mb-3 text-xl font-medium text-zinc-200 group-hover:text-white transition-colors">{item.text}</div>
                            <div className="text-sm text-zinc-500 group-hover:text-zinc-400 transition-colors">{item.sub}</div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
