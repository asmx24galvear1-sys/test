
import { Canvas, useFrame } from "@react-three/fiber";
import { useGLTF, Environment, Float, PerspectiveCamera } from "@react-three/drei";
import { useEffect, useRef, Suspense } from "react";
import * as THREE from "three";

function Model({ mouse, scroll }: { mouse: React.MutableRefObject<{ x: number; y: number }>, scroll: React.MutableRefObject<number> }) {
    // Load the model
    const { nodes } = useGLTF("/models/LeePerrySmith.glb");
    const meshRef = useRef<THREE.Mesh>(null);

    useFrame((state) => {
        if (meshRef.current) {
            // Smooth rotation based on mouse position AND scroll
            const targetRotationX = mouse.current.y * 0.5;
            const targetRotationY = mouse.current.x * 0.5 + (scroll.current * Math.PI * 2); // Full rotation over scroll

            meshRef.current.rotation.x = THREE.MathUtils.lerp(meshRef.current.rotation.x, targetRotationX, 0.1);
            meshRef.current.rotation.y = THREE.MathUtils.lerp(meshRef.current.rotation.y, targetRotationY, 0.1);
        }
    });

    // ... [geometry loading remains same]
    const geometry = (nodes as any).LeePerrySmith.geometry;

    return (
        <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
            <mesh ref={meshRef} geometry={geometry} scale={1.2}>
                <meshPhysicalMaterial
                    color="#6366f1" // Indigo
                    roughness={0.2}
                    metalness={0.8}
                    transmission={0} // Not fully glass to be more visible
                    reflectivity={1}
                    clearcoat={1}
                    emissive="#312e81"
                    emissiveIntensity={0.2}
                />
            </mesh>
        </Float>
    );
}

export default function Scene3D() {
    const mouse = useRef({ x: 0, y: 0 });
    const scroll = useRef(0);

    useEffect(() => {
        const handleMouseMove = (event: MouseEvent) => {
            mouse.current = {
                x: (event.clientX / window.innerWidth) * 2 - 1,
                y: -(event.clientY / window.innerHeight) * 2 + 1,
            };
        };

        const handleScroll = () => {
            // Normalize scroll 0 to 1
            scroll.current = window.scrollY / (document.body.scrollHeight - window.innerHeight);
        };

        window.addEventListener("mousemove", handleMouseMove);
        window.addEventListener("scroll", handleScroll);
        return () => {
            window.removeEventListener("mousemove", handleMouseMove);
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    return (
        <div className="fixed inset-0 -z-50 h-full w-full blur-[30px] opacity-60 pointer-events-none">
            <Canvas gl={{ antialias: true, alpha: true }} dpr={[1, 2]}>
                <PerspectiveCamera makeDefault position={[0, 0, 6]} />
                <ambientLight intensity={0.5} />
                <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} color="#2dd4bf" />
                <pointLight position={[-10, -10, -10]} intensity={1} color="#6366f1" />

                <Suspense fallback={null}>
                    <Model mouse={mouse} scroll={scroll} />
                    <Environment preset="city" />
                </Suspense>
            </Canvas>
        </div>
    );
}

useGLTF.preload("/models/LeePerrySmith.glb");

