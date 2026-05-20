import { motion } from 'framer-motion'

export default function Hero() {
  return (
    <section className="h-screen flex flex-col items-center justify-center relative overflow-hidden">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        className="absolute w-[500px] h-[500px] rounded-full bg-purple-500 blur-[140px] opacity-20"
      />

      <motion.h1
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1 }}
        className="text-6xl md:text-8xl font-bold z-10"
      >
        Yash Deshpande
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="mt-6 text-gray-400 text-xl z-10"
      >
        Developer • Musician • Creator
      </motion.p>

      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="mt-10 px-6 py-3 bg-white text-black rounded-full font-semibold z-10"
      >
        Explore
      </motion.button>
    </section>
  )
}