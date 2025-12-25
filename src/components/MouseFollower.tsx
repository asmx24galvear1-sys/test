import { motion, useSpring, useMotionValue } from "framer-motion";
import { useEffect } from "react";

export default function MouseFollower() {
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const springConfig = { damping: 25, stiffness: 150, mass: 0.5 };
    const x = useSpring(mouseX, springConfig);
    const y = useSpring(mouseY, springConfig);

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            const { clientX, clientY } = e;
            mouseX.set(clientX - 300); // 300 is half the width/height
            mouseY.set(clientY - 300);
        };

        window.addEventListener("mousemove", handleMouseMove);
        return () => window.removeEventListener("mousemove", handleMouseMove);
    }, []);

    return (
        <motion.div
            style={{ x, y }}
            className="pointer-events-none fixed left-0 top-0 z-50 h-[600px] w-[600px] rounded-full bg-indigo-500/10 blur-[100px] mix-blend-screen"
        />
    );
}
