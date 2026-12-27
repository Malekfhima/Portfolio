/** Static board drawing, shown while 3D loads and on devices without WebGL. */
export function FallbackBoard({ label, className = "" }: { label: string; className?: string }) {
  const lines = [0, 1, 2, 3, 4];
  return (
    <svg viewBox="0 0 600 420" className={className} role="img" aria-label={label} direction="ltr">
      <rect x="20" y="20" width="560" height="380" rx="10" fill="#0c2230" stroke="#708397" strokeOpacity="0.4" />
      <g fill="none" stroke="#39d5ff" strokeOpacity="0.5" strokeWidth="1.5">
        {lines.map((i) => (
          <g key={i}>
            <path d={`M360 ${180 + i * 15}H${400 + i * 8}l30 ${-60 + i * 6}H550`} />
            <path d={`M240 ${180 + i * 15}H${200 - i * 8}l-30 ${50 - i * 4}H50`} />
            <path d={`M${270 + i * 15} 150V${120 - i * 6}l-40 -40H90`} />
            <path d={`M${270 + i * 15} 270V${300 + i * 6}l40 40H500`} />
          </g>
        ))}
      </g>
      <rect x="240" y="150" width="120" height="120" fill="#0b0e13" stroke="#39d5ff" />
      <text x="300" y="207" textAnchor="middle" fill="#eaf4fc" fontFamily="monospace" fontSize="15" fontWeight="700">CIRCUIT.OS</text>
      <text x="300" y="228" textAnchor="middle" fill="#95a8bc" fontFamily="monospace" fontSize="10">MCU · REV A</text>
      <circle cx="256" cy="166" r="4" fill="#ff7438" />
    </svg>
  );
}
