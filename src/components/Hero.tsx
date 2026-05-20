import { useState } from "react"
import MatrixRain from "./MatrixRain"
import { motion, AnimatePresence }
  from "framer-motion"

export default function Hero() {

  const [activeMode, setActiveMode] =
    useState("")

  return (

    <section className="
      relative
      h-screen
      bg-black
      overflow-hidden
      text-white
    ">

      <AnimatePresence>

  {activeMode === "developer" && (

    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      className="absolute inset-0"
    >
      <MatrixRain />
    </motion.div>

  )}

</AnimatePresence>

      {/* CONTENT */}
      <div className="
        relative
        z-10
        grid
        grid-cols-3
        h-full
      ">

        <div
          onMouseEnter={() =>
            setActiveMode("developer")
          }
          className="
            flex
            items-center
            justify-center
            text-5xl
            font-bold
            cursor-pointer
            hover:drop-shadow-[0_0_20px_#00ff88]
          "
        >
          Developer
        </div>

        <div
          onMouseEnter={() =>
            setActiveMode("musician")
          }
          className="
            flex
            items-center
            justify-center
            text-5xl
            font-bold
            cursor-pointer
          "
        >
          Musician
        </div>

        <div
          onMouseEnter={() =>
            setActiveMode("artist")
          }
          className="
            flex
            items-center
            justify-center
            text-5xl
            font-bold
            cursor-pointer
          "
        >
          Artist
        </div>

      </div>

    </section>
  )
}