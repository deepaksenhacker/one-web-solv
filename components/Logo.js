export default function Logo({ height = 40 }) {
  return (
    <svg viewBox="0 0 232 62" height={height} role="img" aria-label="OneWebSolv Pali" style={{ display: "block" }}>
      <defs>
        <linearGradient id="owsg" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#2f7bff" />
          <stop offset="1" stopColor="#5cc8ff" />
        </linearGradient>
      </defs>
      <path d="M14 26 C52 6 112 -2 150 9 C156 11 158 6 152 4" fill="none" stroke="url(#owsg)" strokeWidth="3" strokeLinecap="round" />
      <path d="M4 41 C8 56 60 52 96 38" fill="none" stroke="url(#owsg)" strokeWidth="3" strokeLinecap="round" />
      <text x="4" y="44" fontFamily="var(--display)" fontWeight="700" fontSize="31" letterSpacing="-1.2" fill="#eaf0ff">
        OneWeb<tspan fill="#4aa8ff">Solv</tspan>
      </text>
      <text x="112" y="59" fontFamily="var(--body)" fontWeight="600" fontSize="9" letterSpacing="7" fill="#94a3c9">PALI</text>
    </svg>
  );
}
