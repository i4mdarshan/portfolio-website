import { motion } from "framer-motion";
import { ShaderAnimation } from "@/components/ui/shader-animation";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-0 mt-0">
      {/* WebGL Shader Animation Background */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <ShaderAnimation className="w-full h-full" />
        {/* Soft edge-blending gradients to merge seamlessly into black canvas */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,rgba(0,0,0,0.6)_100%)] pointer-events-none" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <motion.h1
            className="font-display text-5xl md:text-7xl lg:text-8xl font-bold mb-6 tracking-tight text-white drop-shadow-lg"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15, ease: "easeOut" }}
          >
            Darshan Mahajan
          </motion.h1>

          <motion.p
            className="text-xl md:text-2xl lg:text-3xl text-zinc-300 mb-8 max-w-3xl mx-auto font-light drop-shadow"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3, ease: "easeOut" }}
          >
            Developer by trade
            <br />
            <span className="text-white font-medium">
              while blending logic and art.
            </span>
          </motion.p>

          <motion.div
            className="flex gap-4 justify-center items-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5, ease: [0.4, 0, 0.2, 1] }}
          >
            <motion.a
              href="#projects"
              className="px-8 py-3 glass text-white rounded-full font-medium hover:shadow-card hover:bg-white/10 border border-white/20 transition-all duration-200"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              View Work
            </motion.a>
            <motion.a
              href="#connect"
              className="px-8 py-3 bg-white text-zinc-950 rounded-full font-medium hover:bg-zinc-200 shadow-card transition-all duration-200"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Let's Connect
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
