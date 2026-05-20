import { motion } from 'framer-motion'

const projects = [
  {
    title: 'AI Music Visualizer',
    desc: 'Audio reactive visual effects',
  },
  {
    title: 'Quantum Simulator',
    desc: 'Interactive learning experiment',
  },
]

export default function Projects() {
  return (
    <section className="min-h-screen px-8 py-32">
      <h2 className="text-5xl font-bold mb-16">Projects</h2>

      <div className="grid md:grid-cols-2 gap-10">
        {projects.map((project, i) => (
          <motion.div
            key={i}
            whileHover={{
              scale: 1.03,
              rotateX: 5,
              rotateY: 5,
            }}
            className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-lg"
          >
            <h3 className="text-3xl font-semibold mb-4">
              {project.title}
            </h3>

            <p className="text-gray-400">
              {project.desc}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}