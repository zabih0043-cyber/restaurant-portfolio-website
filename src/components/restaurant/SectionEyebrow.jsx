export default function SectionEyebrow({ text, className = '' }) {
  return (
    <span className={`inline-block font-body text-xs tracking-[0.3em] uppercase text-gold-light mb-4 ${className}`}>
      {text}
    </span>
  );
}
