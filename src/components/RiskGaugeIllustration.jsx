// Signature visual motif: an abstract "assessment dial" representing the
// four-level risk classification (Low -> Moderate -> High -> Critical) that
// sits at the center of how the project supports early identification.
export default function RiskGaugeIllustration() {
  return (
    <svg
      viewBox="0 0 480 420"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Illustration of a four-level assessment scale, representing the project's risk classification approach, with a figure supported at the center."
    >
      <defs>
        <clipPath id="dialClip">
          <path d="M 60 300 A 180 180 0 0 1 420 300 L 380 300 A 140 140 0 0 0 100 300 Z" />
        </clipPath>
      </defs>

      {/* base card */}
      <rect x="20" y="20" width="440" height="380" rx="10" fill="#FFFFFF" stroke="#E3DCEE" strokeWidth="1.5" />

      {/* dial arcs, four levels */}
      <g clipPath="url(#dialClip)">
        <path d="M 60 300 A 180 180 0 0 1 420 300" fill="none" stroke="#F4EEFA" strokeWidth="80" />
        <path d="M 60 300 A 180 180 0 0 1 155 138" fill="none" stroke="#2E7D5B" strokeWidth="40" strokeLinecap="butt" opacity="0.9" />
        <path d="M 152 136 A 180 180 0 0 1 240 120" fill="none" stroke="#B98900" strokeWidth="40" opacity="0.9" />
        <path d="M 238 120 A 180 180 0 0 1 326 136" fill="none" stroke="#C1541F" strokeWidth="40" opacity="0.9" />
        <path d="M 324 138 A 180 180 0 0 1 420 300" fill="none" stroke="#B0212E" strokeWidth="40" opacity="0.9" />
      </g>

      {/* needle */}
      <g transform="rotate(-18 240 300)">
        <line x1="240" y1="300" x2="240" y2="165" stroke="#3D1A5B" strokeWidth="4" strokeLinecap="round" />
      </g>
      <circle cx="240" cy="300" r="10" fill="#3D1A5B" />

      {/* base line */}
      <line x1="60" y1="300" x2="420" y2="300" stroke="#E3DCEE" strokeWidth="1.5" />

      {/* labels */}
      <text x="82" y="330" fontFamily="Source Sans 3, sans-serif" fontSize="13" fontWeight="600" fill="#2E7D5B">Low</text>
      <text x="168" y="112" fontFamily="Source Sans 3, sans-serif" fontSize="13" fontWeight="600" fill="#B98900">Moderate</text>
      <text x="300" y="112" fontFamily="Source Sans 3, sans-serif" fontSize="13" fontWeight="600" fill="#C1541F">High</text>
      <text x="358" y="330" fontFamily="Source Sans 3, sans-serif" fontSize="13" fontWeight="600" fill="#B0212E">Critical</text>

      {/* simple supported figure below the dial, representing referral / support */}
      <g transform="translate(240 300)">
        <circle cx="0" cy="55" r="16" fill="#5B2C83" />
        <path d="M -22 100 Q 0 70 22 100 L 26 128 Q 0 118 -26 128 Z" fill="#5B2C83" />
        <path d="M -40 108 Q -20 88 0 108" fill="none" stroke="#7A4AA3" strokeWidth="5" strokeLinecap="round" />
        <path d="M 40 108 Q 20 88 0 108" fill="none" stroke="#7A4AA3" strokeWidth="5" strokeLinecap="round" />
      </g>

      {/* <text x="240" y="405" textAnchor="middle" fontFamily="Source Sans 3, sans-serif" fontSize="12" fill="#5B5866">
        Screening supports early identification and referral
      </text> */}
    </svg>
  )
}
