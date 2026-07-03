import Image from 'next/image';

interface BrandLogoProps {
  markSize?: number;
  showText?: boolean;
  subtitle?: boolean;
  className?: string;
  textClassName?: string;
}

export default function BrandLogo({
  markSize = 40,
  showText = true,
  subtitle = true,
  className = '',
  textClassName = '',
}: BrandLogoProps) {
  return (
    <span className={`flex items-center gap-2.5 ${className}`}>
      <span
        className="relative flex-shrink-0 rounded-xl overflow-hidden ring-1 ring-white/10"
        style={{ width: markSize, height: markSize }}
      >
        <Image
          src="/miytech-logo.png"
          alt="miytech logo"
          width={markSize}
          height={markSize}
          className="object-cover"
          priority
        />
      </span>
      {showText && (
        <span className="leading-tight">
          <span className={`block font-extrabold tracking-tight ${textClassName || 'text-lg'}`}>
            <span className="text-foreground">miy</span>
            <span className="gradient-text-blue">tech</span>
          </span>
          {subtitle && (
            <span className="block text-[9px] text-muted uppercase tracking-[0.18em]">
              Software Training Institute
            </span>
          )}
        </span>
      )}
    </span>
  );
}
