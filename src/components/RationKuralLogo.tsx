interface Props {
  size?: number;
  showText?: boolean;
  className?: string;
}

export const RationKuralLogo = ({ size = 48, showText = true, className = "" }: Props) => {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Hexagon background */}
        <path d="M50 5L93.3 27.5V72.5L50 95L6.7 72.5V27.5L50 5Z" fill="hsl(var(--primary))" />
        {/* Inner gold ring */}
        <path d="M50 15L83.3 32.5V67.5L50 85L16.7 67.5V32.5L50 15Z" fill="none" stroke="hsl(var(--accent))" strokeWidth="1.5" />
        {/* Rice stalk center */}
        <line x1="50" y1="30" x2="50" y2="75" stroke="hsl(var(--accent))" strokeWidth="2" />
        {/* Grain kernels */}
        <ellipse cx="50" cy="35" rx="3" ry="5" fill="hsl(var(--accent))" transform="rotate(-15 50 35)" />
        <ellipse cx="50" cy="35" rx="3" ry="5" fill="hsl(var(--accent))" transform="rotate(15 50 35)" />
        <ellipse cx="50" cy="43" rx="3" ry="5" fill="hsl(var(--accent))" transform="rotate(-20 50 43)" />
        <ellipse cx="50" cy="43" rx="3" ry="5" fill="hsl(var(--accent))" transform="rotate(20 50 43)" />
        <ellipse cx="50" cy="51" rx="2.5" ry="4" fill="hsl(var(--accent))" transform="rotate(-25 50 51)" />
        <ellipse cx="50" cy="51" rx="2.5" ry="4" fill="hsl(var(--accent))" transform="rotate(25 50 51)" />
        {/* Sound wave arcs — left */}
        <path d="M25 42C20 47 20 53 25 58" stroke="hsl(var(--primary-foreground))" strokeWidth="1.5" fill="none" strokeLinecap="round" opacity="0.7" />
        <path d="M30 45C27 48 27 52 30 55" stroke="hsl(var(--primary-foreground))" strokeWidth="1.5" fill="none" strokeLinecap="round" opacity="0.5" />
        {/* Sound wave arcs — right */}
        <path d="M75 42C80 47 80 53 75 58" stroke="hsl(var(--primary-foreground))" strokeWidth="1.5" fill="none" strokeLinecap="round" opacity="0.7" />
        <path d="M70 45C73 48 73 52 70 55" stroke="hsl(var(--primary-foreground))" strokeWidth="1.5" fill="none" strokeLinecap="round" opacity="0.5" />
        {/* Leaf on stalk */}
        <path d="M50 62Q42 58 44 65Q46 72 50 68" fill="hsl(var(--secondary))" opacity="0.8" />
        <path d="M50 62Q58 58 56 65Q54 72 50 68" fill="hsl(var(--secondary))" opacity="0.6" />
      </svg>
      {showText && (
        <div className="flex flex-col">
          <span className="text-lg font-bold leading-tight tracking-tight">
            <span className="text-primary-foreground">Ration</span>
            <span className="text-accent">Kural</span>
          </span>
          <span className="font-tamil text-[10px] text-primary-foreground/70">ரேஷன்குரல்</span>
        </div>
      )}
    </div>
  );
};
