export default function GoldDivider({ className = '' }) {
  return (
    <div className={`flex items-center justify-center gap-3 my-6 ${className}`}>
      <div className="h-px w-12 bg-gradient-to-r from-transparent to-gold/40" />
      <div className="h-1.5 w-1.5 rotate-45 border border-gold/50" />
      <div className="h-px w-12 bg-gradient-to-l from-transparent to-gold/40" />
    </div>
  );
}
