function App() {
  return (
    <div className="min-h-screen flex items-center justify-center 
                    bg-gradient-to-tr from-black via-gray-900 to-slate-800
                    p-6">

      {/* Glow Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_#22d3ee,_transparent_40%)] opacity-30"></div>

      {/* Card */}
      <div className="relative bg-gray-900 text-white
                      rounded-2xl shadow-[0_0_40px_rgba(34,211,238,0.3)]
                      w-full max-w-md p-8
                      animate-fade-in">

        {/* Header */}
        <h1 className="text-3xl font-bold tracking-wide mb-2 text-cyan-400">
          Neon UI
        </h1>

        <p className="text-sm text-gray-400 mb-6">
          Modern animated UI using Tailwind CSS ✨
        </p>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-gray-800 rounded-lg p-3 text-center hover:scale-105 transition">
            <p className="text-xl font-bold text-cyan-400">⚡</p>
            <p className="text-xs text-gray-400">Fast</p>
          </div>
          <div className="bg-gray-800 rounded-lg p-3 text-center hover:scale-105 transition">
            <p className="text-xl font-bold text-pink-400">🎨</p>
            <p className="text-xs text-gray-400">Creative</p>
          </div>
          <div className="bg-gray-800 rounded-lg p-3 text-center hover:scale-105 transition">
            <p className="text-xl font-bold text-purple-400">🚀</p>
            <p className="text-xs text-gray-400">Modern</p>
          </div>
        </div>

        {/* Input */}
        <div className="mb-5">
          <label className="block text-sm mb-1 text-gray-400">
            Username
          </label>
          <input
            type="text"
            placeholder="Enter username"
            className="w-full bg-gray-800 text-white rounded-lg px-4 py-2
                       border border-gray-700
                       focus:outline-none focus:ring-2 focus:ring-cyan-400
                       transition"
          />
        </div>

        {/* Actions */}
        <div className="flex flex-col gap-3">
          <button
            className="bg-cyan-500 hover:bg-cyan-400 text-black font-semibold
                       py-3 rounded-lg transition
                       hover:shadow-[0_0_20px_rgba(34,211,238,0.8)]
                       animate-pulse">
            Sign In
          </button>

          <button
            className="border border-pink-500 text-pink-400
                       py-3 rounded-lg transition
                       hover:bg-pink-500 hover:text-black
                       hover:shadow-[0_0_20px_rgba(236,72,153,0.8)]">
            Create Account
          </button>
        </div>

        {/* Footer */}
        <p className="text-xs text-gray-500 text-center mt-6">
          Powered by Tailwind CSS ⚡
        </p>
      </div>
    </div>
  );
}

export default App;
