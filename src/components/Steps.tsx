import { motion } from "framer-motion";

const steps = [
    {
        title: "Lee el manifiesto",
        desc: "Entiende nuestros valores de respeto y calma.",
        icon: "📜",
        img: "/step-read.png"
    },
    {
        title: "Verificación rigurosa",
        desc: "Solo aceptamos menores. Filtramos uno a uno para tu seguridad.",
        icon: "🛡️",
        img: "/step-shield.png"
    },
    {
        title: "Di hola",
        desc: "Preséntate y empieza a conectar a tu ritmo.",
        icon: "👋",
        img: "/step-wave.png"
    },
];

export default function Steps() {
    return (
        <section className="bg-zinc-950 py-24 relative overflow-hidden">
            {/* Background glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-500/5 blur-[120px] rounded-full pointer-events-none" />

            <div className="mx-auto max-w-5xl px-6">
                <h2 className="mb-16 text-center text-3xl font-light text-white md:text-4xl">
                    Cómo unirte al refugio
                </h2>

                <div className="grid gap-12 md:grid-cols-3">
                    {steps.map((step, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.2 }}
                            className="relative flex flex-col items-center text-center group"
                        >
                            {/* 3D Character Container */}
                            <div className="mb-6 relative h-48 w-48 transition-transform duration-500 hover:scale-105">
                                <div className="absolute inset-0 bg-indigo-500/20 blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                <img
                                    src={step.img}
                                    alt={step.title}
                                    className="relative z-10 h-full w-full object-contain drop-shadow-2xl"
                                />
                            </div>

                            {/* Step Number Badge */}
                            <div className="mb-4 flex h-8 w-8 items-center justify-center rounded-full border border-zinc-800 bg-zinc-900 text-sm font-bold text-zinc-400 shadow-lg">
                                {idx + 1}
                            </div>

                            <h3 className="mb-2 text-xl font-semibold text-white">{step.title}</h3>
                            <p className="text-zinc-400">{step.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
