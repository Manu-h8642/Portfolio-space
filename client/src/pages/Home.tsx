import { useEffect, useRef } from "react";
import { useScroll } from "framer-motion";
import Lenis from "@studio-freight/react-lenis";
import { Canvas } from "@react-three/fiber";
import Scene from "@/components/3d/Scene";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Projects } from "@/components/sections/Projects";
import { Experience } from "@/components/sections/Experience";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Track scroll progress to pass to 3D scene
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  return (
    <Lenis root options={{ lerp: 0.05, smoothWheel: true }}>
      <div ref={containerRef} className="relative w-full bg-[#0b0f19]">
        
        {/* Fixed 3D Canvas Background */}
        <div className="fixed inset-0 w-full h-full z-0 pointer-events-none">
          <Canvas camera={{ position: [0, 0, 15], fov: 60 }}>
            <Scene scrollProgress={scrollYProgress} />
          </Canvas>
        </div>

        {/* DOM Content Overlay */}
        <main className="relative z-10 flex flex-col w-full">
          <Hero />
          
          {/* Spacer to allow scrolling through clouds before About */}
          <div className="h-[30vh]" />
          
          <About />
          
          <div className="h-[20vh]" />
          
          <Projects />
          
          <div className="h-[20vh]" />
          
          <Experience />
          
          <div className="h-[30vh]" />
          
          <Contact />
          
          <footer className="py-8 text-center text-white/30 text-sm font-light">
             © {new Date().getFullYear()} Nexus Dev. Built with React Three Fiber.
          </footer>
        </main>
      </div>
    </Lenis>
  );
}
