
function Logo({ width = 100 }) {
  return (
    <div
      style={{ width }}
      className="flex items-center gap-2 font-extrabold tracking-tight text-gray-900"
    >
      <span className="flex items-center justify-center w-9 h-9 rounded-xl bg-indigo-600 text-white text-lg shadow-md">
        B
      </span>
      <span className="text-xl">
        Blog<span className="text-indigo-600">Space</span>
      </span>
    </div>
  )
}

export default Logo
