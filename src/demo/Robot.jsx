// A simple robot: base, pole, two shelves and a screen on top.
// totes: { A, B } each 'empty' (not on the robot) | 'loaded' | 'exception'
const toteFill = { loaded: 'var(--tote)', exception: 'var(--warn)' }

function Tote({ y, letter, state }) {
  if (!toteFill[state]) return null
  return (
    <g>
      <path d={`M22 ${y}h56l-4 24H26z`} fill={toteFill[state]} />
      <rect x="20" y={y - 3} width="60" height="5" rx="1.5" fill={toteFill[state]} stroke="var(--bg)" strokeWidth="0.8" />
      <text x="50" y={y + 17} textAnchor="middle" fontSize="13" fontWeight="700" fill="#10161a">{letter}</text>
    </g>
  )
}

export default function Robot({ totes = { A: 'loaded', B: 'loaded' }, moving = false, className = '' }) {
  return (
    <svg className={className} viewBox="0 0 100 170" aria-hidden="true">
      {/* pole and screen */}
      <rect x="47" y="26" width="6" height="106" fill="var(--robot-frame)" />
      <rect x="30" y="4" width="40" height="26" rx="3" fill="var(--robot-frame)" />
      <rect x="33" y="7" width="34" height="20" rx="1.5" fill="#eef3f5" />
      <rect x="36" y="10" width="18" height="4" rx="1" fill="#1d2b33" />
      <rect x="36" y="17" width="28" height="2.5" rx="1" fill="#9fb0b8" />
      <rect x="36" y="21.5" width="22" height="2.5" rx="1" fill="#9fb0b8" />
      {/* shelves */}
      <rect x="16" y="70" width="68" height="4" rx="2" fill="var(--robot-frame)" />
      <rect x="16" y="112" width="68" height="4" rx="2" fill="var(--robot-frame)" />
      <Tote y={46} letter="A" state={totes.A} />
      <Tote y={88} letter="B" state={totes.B} />
      {/* base */}
      <rect x="14" y="124" width="72" height="34" rx="9" fill="var(--robot-body)" />
      <rect x="22" y="140" width="14" height="5" rx="2" fill={moving ? '#7fc4ff' : '#8fd6a5'} />
      <rect x="64" y="140" width="14" height="5" rx="2" fill={moving ? '#7fc4ff' : '#8fd6a5'} />
      <circle cx="30" cy="160" r="6" fill="var(--robot-frame)" />
      <circle cx="70" cy="160" r="6" fill="var(--robot-frame)" />
    </svg>
  )
}
