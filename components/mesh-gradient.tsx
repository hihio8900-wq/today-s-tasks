"use client"

import { motion } from "framer-motion"

export function MeshGradient() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      {/* Base gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-rose-100 via-violet-100 to-teal-100" />
      
      {/* Animated orbs */}
      <motion.div
        className="absolute top-[-20%] left-[-10%] h-[60vh] w-[60vh] rounded-full bg-gradient-to-br from-pink-200/60 to-purple-200/60 blur-3xl"
        animate={{
          x: [0, 100, 50, 0],
          y: [0, 50, 100, 0],
          scale: [1, 1.1, 0.95, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      
      <motion.div
        className="absolute top-[20%] right-[-15%] h-[50vh] w-[50vh] rounded-full bg-gradient-to-br from-blue-200/50 to-cyan-200/50 blur-3xl"
        animate={{
          x: [0, -80, -40, 0],
          y: [0, 80, 40, 0],
          scale: [1, 0.9, 1.05, 1],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      
      <motion.div
        className="absolute bottom-[-10%] left-[30%] h-[45vh] w-[45vh] rounded-full bg-gradient-to-br from-amber-100/50 to-orange-200/40 blur-3xl"
        animate={{
          x: [0, 60, -30, 0],
          y: [0, -60, 30, 0],
          scale: [1, 1.08, 0.92, 1],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.div
        className="absolute top-[50%] left-[10%] h-[35vh] w-[35vh] rounded-full bg-gradient-to-br from-emerald-100/40 to-teal-200/40 blur-3xl"
        animate={{
          x: [0, 40, -20, 0],
          y: [0, -40, 60, 0],
          scale: [1, 0.95, 1.1, 1],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Noise overlay for texture */}
      <div className="absolute inset-0 opacity-30 mix-blend-overlay" 
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />
    </div>
  )
}
