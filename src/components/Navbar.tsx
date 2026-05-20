export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full backdrop-blur-md bg-black/30 border-b border-white/10 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="font-bold text-xl">YD</h1>

        <div className="flex gap-6 text-sm text-gray-300">
          <a href="#">About</a>
          <a href="#">Projects</a>
          <a href="#">Music</a>
          <a href="#">Contact</a>
        </div>
      </div>
    </nav>
  )
}