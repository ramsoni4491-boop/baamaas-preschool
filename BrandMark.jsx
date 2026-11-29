import logoImg from './logo.png';

export function BrandMark({ className = 'h-11 w-11', darkSurface = false }) {
  return (
    <div
      className={`relative inline-flex items-center justify-center overflow-hidden rounded-2xl bg-[#F5F5F5] p-1 shadow-sm ${
        darkSurface ? 'ring-2 ring-white/20' : 'ring-1 ring-slate-200/80'
      } ${className}`}
    >
      <img
        src={logoImg}
        alt="BaaMaa’s Boutique Preschool logo"
        className="h-full w-full object-contain"
        loading="eager"
        decoding="async"
      />
    </div>
  );
}
