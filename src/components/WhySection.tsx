import { motion } from "framer-motion";

const features = [
    {
        title: "Comunidad Real",
        description: "Gente como tú, buscando conversaciones auténticas. Sin máscaras, sin posturas.",
        gradient: "from-indigo-500/20 to-purple-500/20",
        iconColor: "text-indigo-400"
    },
    {
        title: "Espacio Seguro",
        description: "Moderado y cuidado. Aquí no hay lugar para el odio, el juicio o la presión.",
        gradient: "from-teal-500/20 to-emerald-500/20",
        iconColor: "text-teal-400"
    },
    {
        title: "Sin Ruido",
        description: "Lejos del caos de las redes sociales. Un ritmo más lento, más humano y más sano.",
        gradient: "from-blue-500/20 to-cyan-500/20",
        iconColor: "text-blue-400"
    },
];

const container = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.2,
        },
    },
};

const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function WhySection() {
    return (
        <section className="relative bg-zinc-950 py-32">
            {/* Background blobs */}
            <div className="absolute top-0 right-0 -z-10 h-[500px] w-[500px] rounded-full bg-indigo-900/20 blur-[100px]" />
            <div className="absolute bottom-0 left-0 -z-10 h-[500px] w-[500px] rounded-full bg-teal-900/10 blur-[100px]" />

            <div className="mx-auto max-w-6xl px-6">
                <motion.div
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={container}
                    className="grid gap-8 md:grid-cols-3"
                >
                    {features.map((feature, idx) => (
                        <motion.div
                            key={idx}
                            variants={item}
                            className="group relative overflow-hidden rounded-3xl border border-white/5 bg-zinc-900/40 p-8 pt-10 backdrop-blur-sm transition-all duration-300 hover:border-white/10 hover:-translate-y-1 hover:shadow-2xl hover:shadow-indigo-500/10"
                        >
                            <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 transition-opacity duration-500 group-hover:opacity-100`} />

                            <div className="relative z-10">
                                <div className={`mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-zinc-950/50 shadow-inner ring-1 ring-white/10 ${feature.iconColor}`}>
                                    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 13l4 4L19 7" />
                                    </svg>
                                </div>
                                <h3 className="mb-3 text-xl font-medium text-white">{feature.title}</h3>
                                <p className="text-base leading-relaxed text-zinc-400 group-hover:text-zinc-300 transition-colors">
                                    {feature.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
