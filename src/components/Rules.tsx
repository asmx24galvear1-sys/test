
import { motion } from "framer-motion";

const rules = [
    "Imprescindible ser menor de edad.",
    "Respeto absoluto. 0 tolerancia al bullying.",

    "No envíes fotos +18 ni contenido gore.",
    "Si te sientes incómodo, habla con un admin.",
];

export default function Rules() {
    return (
        <section className="bg-zinc-900/50 py-24">
            <div className="mx-auto max-w-2xl px-6 text-center">
                <h2 className="mb-8 text-2xl font-light text-white">Normas básicas de convivencia</h2>
                <ul className="space-y-4 text-left">
                    {rules.map((rule, idx) => (
                        <motion.li
                            key={idx}
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className="flex items-start text-zinc-300"
                        >
                            <span className="mr-3 mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-500" />
                            {rule}
                        </motion.li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
