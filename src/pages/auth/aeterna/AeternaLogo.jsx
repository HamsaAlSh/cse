const OUTER = 'M 28 242 L 157 53 C 174 28, 207 25, 226 51 L 371 242 L 286 242 C 270 242, 260 235, 250 220 L 235 198 L 256 183 L 276 211 C 281 218, 287 222, 296 222 L 326 222 L 220 77 C 211 64, 197 63, 188 76 L 75 242 Z';
const INNER = 'M 112 242 L 187 137 C 199 120, 221 119, 234 137 L 252 163 L 229 180 L 214 159 C 210 153, 203 153, 198 160 L 151 229 C 147 237, 139 242, 126 242 Z';

// تُعرَّف التدرجات مرة واحدة حتى تبقى متاحة بعد إزالة شاشة البداية
export function LogoDefs() {
  return (
    <svg className="ae-defs" aria-hidden="true" focusable="false">
      <defs>
    {/* Outer ribbon: silver-white left leg flowing into saturated electric violet */}
    <linearGradient id="ae-outerBase" gradientUnits="userSpaceOnUse" x1="28" y1="150" x2="371" y2="150">
      <stop offset="0%"  stopColor="#8F89D4"/>
      <stop offset="16%" stopColor="#C4BFF0"/>
      <stop offset="31%" stopColor="#F8F7FF"/>
      <stop offset="40%" stopColor="#D4C6FF"/>
      <stop offset="49%" stopColor="#8A5BFF"/>
      <stop offset="64%" stopColor="#6C36FF"/>
      <stop offset="84%" stopColor="#5A24F0"/>
      <stop offset="100%" stopColor="#4A1AD8"/>
    </linearGradient>
    {/* Bottom depth so the ribbon reads as metal, not flat */}
    <linearGradient id="ae-outerShade" gradientUnits="userSpaceOnUse" x1="0" y1="30" x2="0" y2="242">
      <stop offset="0%"  stopColor="#FFFFFF" stopOpacity=".10"/>
      <stop offset="45%" stopColor="#1A0A55" stopOpacity="0"/>
      <stop offset="100%" stopColor="#1A0A55" stopOpacity=".42"/>
    </linearGradient>
    {/* Soft specular highlight on the upper left leg */}
    <radialGradient id="ae-outerSpec" gradientUnits="userSpaceOnUse" cx="128" cy="110" r="70">
      <stop offset="0%"  stopColor="#FFFFFF" stopOpacity=".75"/>
      <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0"/>
    </radialGradient>

    {/* Inner ribbon: deep indigo to vivid violet */}
    <linearGradient id="ae-innerBase" gradientUnits="userSpaceOnUse" x1="112" y1="242" x2="252" y2="137">
      <stop offset="0%"  stopColor="#3A16B4"/>
      <stop offset="28%" stopColor="#6A35FF"/>
      <stop offset="50%" stopColor="#7C4DFF"/>
      <stop offset="70%" stopColor="#5E3CF5"/>
      <stop offset="100%" stopColor="#4A1FD6"/>
    </linearGradient>
    {/* Cyan-blue energy glow at the heart of the inner ribbon */}
    <radialGradient id="ae-innerGlow" gradientUnits="userSpaceOnUse" cx="176" cy="172" r="38">
      <stop offset="0%"  stopColor="#8BE6FF" stopOpacity="1"/>
      <stop offset="35%" stopColor="#4FA8FF" stopOpacity=".85"/>
      <stop offset="100%" stopColor="#4F7BFF" stopOpacity="0"/>
    </radialGradient>

    <linearGradient id="ae-shineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%"  stopColor="#FFFFFF" stopOpacity="0"/>
      <stop offset="48%" stopColor="#FFFFFF" stopOpacity=".7"/>
      <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0"/>
    </linearGradient>
  </defs>
    </svg>
  );
}

export function Logo() {
  return (
    <svg className="brand-mark" viewBox="0 0 400 270" role="img" aria-label="AETERNA geometric symbol">
      {['outerBase', 'outerShade', 'outerSpec'].map((id) => (
        <path key={id} fill={`url(#ae-${id})`} d={OUTER} />
      ))}
      {['innerBase', 'innerGlow'].map((id) => (
        <path key={id} fill={`url(#ae-${id})`} d={INNER} />
      ))}
      <path
        className="shine-trail"
        d="M 34 235 L 160 55 C 175 33, 203 29, 220 52"
        fill="none"
        stroke="url(#ae-shineGradient)"
        strokeWidth="7"
        strokeLinecap="round"
        opacity=".9"
      />
    </svg>
  );
}

export function Wordmark({ className }) {
  return (
    <div className={className} aria-label="AETERNA">
      <span className="open-a">Λ</span>ETERN<span className="open-a">Λ</span>
    </div>
  );
}
