const SPARKLES = [
  { left: '8%', top: '14%', delay: '0s', size: 6, gold: true },
  { left: '22%', top: '26%', delay: '1.6s', size: 4, gold: false },
  { left: '44%', top: '12%', delay: '2.8s', size: 5, gold: true },
  { left: '66%', top: '19%', delay: '0.9s', size: 4, gold: false },
  { left: '81%', top: '15%', delay: '2.1s', size: 6, gold: true },
  { left: '92%', top: '34%', delay: '3.4s', size: 4, gold: false },
];

export function SnowSparkles() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {SPARKLES.map((dot, idx) => (
        <span
          key={idx}
          style={{
            left: dot.left,
            top: dot.top,
            width: `${dot.size}px`,
            height: `${dot.size}px`,
            animationDelay: dot.delay,
          }}
          className={[
            'animate-snow absolute rounded-full',
            dot.gold
              ? 'bg-[#FFC94A] shadow-[0_0_8px_rgba(255,201,74,0.85)]'
              : 'bg-[#FFF1D2]/80',
          ].join(' ')}
        />
      ))}
    </div>
  );
}
