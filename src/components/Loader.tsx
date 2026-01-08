const Loader = () => {
  return (
    <div className="flex justify-center items-center py-20">
      <div className="flex items-center gap-3">
        <div className="w-4 h-4 rounded-full bg-blue-600 animate-bounce [animation-delay:-0.3s]" />
        <div className="w-4 h-4 rounded-full bg-blue-600 animate-bounce [animation-delay:-0.15s]" />
        <div className="w-4 h-4 rounded-full bg-blue-600 animate-bounce" />
      </div>
    </div>
  )
}

export default Loader
