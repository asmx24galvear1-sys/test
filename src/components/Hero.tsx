import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect } from "react";
import Scene3D from "./Scene3D";

export default function Hero() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 30, stiffness: 100 };
  const x = useSpring(mouseX, springConfig);
  const y = useSpring(mouseY, springConfig);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const moveX = (clientX - window.innerWidth / 2) / 20; // Sensitivity 
      const moveY = (clientY - window.innerHeight / 2) / 20;
      mouseX.set(moveX);
      mouseY.set(moveY);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section className="relative flex h-screen w-full flex-col items-center justify-center overflow-hidden px-6 text-center">
      {/* Aurora Background */}
      <div
        className="animate-aurora absolute inset-0 -z-10 opacity-40 blur-3xl"
        style={{
          backgroundImage: `
            radial-gradient(at 0% 0%, rgba(79, 70, 229, 0.3) 0px, transparent 50%),
            radial-gradient(at 100% 0%, rgba(147, 51, 234, 0.3) 0px, transparent 50%),
            radial-gradient(at 100% 100%, rgba(20, 184, 166, 0.3) 0px, transparent 50%),
            radial-gradient(at 0% 100%, rgba(99, 102, 241, 0.3) 0px, transparent 50%)
          `,
          backgroundSize: "150% 150%"
        }}
      />

      {/* Noise Texture Overlay */}
      <div className="absolute inset-0 -z-10 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150 grayscale" />

      {/* Hero 3D Scene */}
      <Scene3D />

      <div className="max-w-4xl space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <span className="inline-block rounded-full border border-white/5 bg-white/5 px-4 py-1.5 text-sm font-medium text-indigo-300 shadow-[0_0_15px_rgba(99,102,241,0.2)] backdrop-blur-md">
            Un refugio para ti
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl font-light tracking-tight text-white sm:text-7xl md:text-8xl"
        >
          <div className="overflow-hidden">
            <motion.span
              initial={{ y: 50 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="inline-block"
            >
              No tienes que hacerlo
            </motion.span>
          </div>
          <div className="overflow-hidden">
            <motion.span
              initial={{ y: 50 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
              className="inline-block font-semibold text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 via-white to-teal-300"
            >
              todo solo.
            </motion.span>
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mx-auto max-w-2xl text-lg text-zinc-300 md:text-xl leading-relaxed"
        >
          Un espacio seguro, calmado y humano para chicos jóvenes <strong className="text-white">gays y bi</strong>.
          Aquí buscamos <strong className="text-indigo-300">amistad sana</strong>, conectar sin ruido y sin presiones.
          <br className="hidden md:block" />
          <span className="opacity-80 text-sm mt-2 block">
            Cero tolerancia al contenido adulto. Solo buenas vibras.
          </span>
        </motion.p>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="animate-float absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <div className="flex h-12 w-6 justify-center rounded-full border border-zinc-700 bg-zinc-900/50 backdrop-blur-sm p-1">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="h-2 w-1.5 rounded-full bg-indigo-400"
          />
        </div>
      </motion.div>
    </section>
  );
}
