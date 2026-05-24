export default function GlassCard({ children, className = "" }) {
  return (
    <div
      className={`
        glass
        rounded-[40px]
        ${className}
      `}
    >
      {children}
    </div>
  );
}
