export default function Button({ children, className = "" }) {
  return (
    <button
      className={`
        h-12
        px-8
        rounded-xl
        border
        border-white/20
        hover:bg-white
        hover:text-black
        transition-all
        duration-300
        active:scale-95
        ${className}
      `}
    >
      {children}
    </button>
  );
}
