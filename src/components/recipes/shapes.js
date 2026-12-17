// Flat ingredient drawings on a 100×100 grid. Names match src/lib/cover.js.
const INK = "#3b2424";
const CREAM = "#fffbf5";

export const SHAPES = {
  pulses: (
    <g>
      <ellipse cx="30" cy="34" rx="19" ry="15" fill="#c4472d" transform="rotate(-18 30 34)" />
      <ellipse cx="68" cy="28" rx="18" ry="14" fill="#d9662f" transform="rotate(22 68 28)" />
      <ellipse cx="50" cy="58" rx="20" ry="15" fill="#a9361f" transform="rotate(8 50 58)" />
      <ellipse cx="20" cy="70" rx="16" ry="12" fill="#d9662f" transform="rotate(30 20 70)" />
      <ellipse cx="80" cy="68" rx="17" ry="13" fill="#c4472d" transform="rotate(-28 80 68)" />
      <ellipse cx="50" cy="86" rx="15" ry="11" fill="#d9662f" />
    </g>
  ),
  chickpeas: (
    <g>
      {[
        [28, 30, 19],
        [68, 26, 18],
        [50, 56, 20],
        [17, 68, 15],
        [82, 64, 17],
        [52, 88, 12],
      ].map(([x, y, r]) => (
        <g key={`${x}-${y}`}>
          <circle cx={x} cy={y} r={r} fill="#f3d08c" />
          <path
            d={`M${x - 5} ${y - r + 6}q5 6 10 0`}
            fill="none"
            stroke="#b98a3c"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </g>
      ))}
    </g>
  ),
  onion: (
    <g>
      <path
        d="M50 8c4 16 40 20 40 48 0 22-18 34-40 34S10 78 10 56C10 28 46 24 50 8Z"
        fill="#8c2f4a"
      />
      <path
        d="M50 22c-12 14-24 18-24 36 0 14 8 24 18 28M50 22c12 14 24 18 24 36 0 14-8 24-18 28M50 22v66"
        fill="none"
        stroke="#e9b9c2"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </g>
  ),
  garlic: (
    <g>
      <path
        d="M46 6h9c0 18 33 26 33 52 0 20-16 32-38 32S12 78 12 58C12 32 46 24 46 6Z"
        fill={CREAM}
      />
      <path
        d="M49 30c-14 12-18 36-8 58M52 30c14 12 18 36 8 58"
        fill="none"
        stroke="#d8b9c6"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </g>
  ),
  lemon: (
    <g>
      <circle cx="50" cy="50" r="43" fill="#f4b942" />
      <circle cx="50" cy="50" r="36" fill={CREAM} />
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <path
          key={a}
          d="M50 45 37 22a30 30 0 0 1 26 0Z"
          fill="#f7cf63"
          transform={`rotate(${a} 50 50)`}
        />
      ))}
    </g>
  ),
  tomato: (
    <g>
      <path
        d="M50 22c24-10 43 4 43 30 0 25-19 40-43 40S7 77 7 52c0-26 19-40 43-30Z"
        fill="#d6492f"
      />
      <path d="M50 24 34 12l6 13-20 2 18 8-4 14 16-12 16 12-4-14 18-8-20-2 6-13Z" fill="#3f7046" />
    </g>
  ),
  leaf: (
    <g>
      <path d="M12 88C4 40 34 10 90 10c2 54-26 86-78 78Z" fill="#3f7046" />
      <path
        d="M12 88 72 28M34 66V44M34 66h24M50 50V32M50 50h20"
        fill="none"
        stroke="#9bc59d"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </g>
  ),
  chilli: (
    <g>
      <path
        d="M66 24c14 4 18 20 10 36C66 80 38 92 10 88c24-8 34-22 36-40 1-16 8-27 20-24Z"
        fill="#d6492f"
      />
      <path
        d="M52 30c4-12 24-14 30 0-8-3-20-4-30 0ZM68 20c0-8 4-12 10-14"
        fill="#3f7046"
        stroke="#3f7046"
        strokeWidth="5"
        strokeLinecap="round"
      />
    </g>
  ),
  carrot: (
    <g>
      <path
        d="M62 30c-8-16 0-24 4-26 2 8 4 12 2 18 6-10 14-10 20-8-2 8-8 14-18 18Z"
        fill="#3f7046"
      />
      <path d="M44 26c14-6 32 10 28 26C64 72 36 88 10 92c4-26 16-58 34-66Z" fill="#e07a2c" />
      <path
        d="m40 40 12 6M30 58l12 6M48 62l10 4"
        stroke="#b5561a"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </g>
  ),
  potato: (
    <g>
      <path
        d="M22 26c20-20 54-12 66 14 10 24-4 48-30 50C28 92 8 78 8 56c0-12 6-22 14-30Z"
        fill="#c99a5b"
      />
      <g fill="#9a6f38">
        <ellipse cx="36" cy="42" rx="5" ry="3" />
        <ellipse cx="62" cy="34" rx="5" ry="3" />
        <ellipse cx="68" cy="62" rx="5" ry="3" />
        <ellipse cx="38" cy="70" rx="5" ry="3" />
      </g>
    </g>
  ),
  egg: (
    <g>
      <path
        d="M46 8c24-4 46 14 46 38 0 12-6 16-8 26-4 18-24 22-40 18C24 86 6 78 8 54 10 30 24 12 46 8Z"
        fill={CREAM}
      />
      <circle cx="50" cy="50" r="19" fill="#f4b942" />
    </g>
  ),
  cheese: (
    <g>
      <path d="M6 52 70 14c14 4 24 18 24 34v4Z" fill="#f7cf63" />
      <path d="M6 52h88v32H6Z" fill="#f4b942" />
      <circle cx="28" cy="68" r="7" fill="#d99a2b" />
      <circle cx="62" cy="72" r="5" fill="#d99a2b" />
      <circle cx="70" cy="38" r="6" fill="#d99a2b" />
    </g>
  ),
  chicken: (
    <g>
      <path d="M60 8c24 0 36 20 32 38-5 22-30 28-44 30L34 62C36 40 38 8 60 8Z" fill="#c36f4e" />
      <path d="m40 58 12 12-22 22c-5 5-13 2-13-5-7 0-10-8-5-13Z" fill={CREAM} />
      <path
        d="M62 20c12 0 19 10 18 20"
        fill="none"
        stroke="#e7a98f"
        strokeWidth="5"
        strokeLinecap="round"
      />
    </g>
  ),
  grain: (
    <g>
      <path d="M50 96V30" stroke="#a9741e" strokeWidth="5" strokeLinecap="round" />
      <g fill="#d99a2b">
        <ellipse cx="50" cy="16" rx="8" ry="14" />
        {[34, 54, 74].map((y) => (
          <g key={y}>
            <ellipse cx="34" cy={y} rx="8" ry="14" transform={`rotate(-38 34 ${y})`} />
            <ellipse cx="66" cy={y} rx="8" ry="14" transform={`rotate(38 66 ${y})`} />
          </g>
        ))}
      </g>
    </g>
  ),
  noodles: (
    <g fill="none" stroke="#f7cf63" strokeWidth="8" strokeLinecap="round">
      <path d="M50 50c0-6 9-6 9 2 0 11-20 11-20-3 0-19 33-19 33 4 0 27-46 27-46-5 0-35 59-35 59 6 0 43-72 43-72-8" />
      <path d="M50 94c14 2 32-2 42-14" />
    </g>
  ),
  berry: (
    <g>
      <circle cx="34" cy="62" r="25" fill="#34466f" />
      <circle cx="68" cy="66" r="23" fill="#4a5f92" />
      <circle cx="54" cy="32" r="23" fill="#3d5182" />
      <g fill="none" stroke="#b9c6e4" strokeWidth="4" strokeLinejoin="round">
        <path d="m34 54 3 5 6 1-4 4 1 6-6-3-6 3 1-6-4-4 6-1ZM54 24l3 5 6 1-4 4 1 6-6-3-6 3 1-6-4-4 6-1Z" />
      </g>
    </g>
  ),
  olive: (
    <g>
      <ellipse cx="36" cy="56" rx="26" ry="32" fill="#5d3350" transform="rotate(-20 36 56)" />
      <ellipse cx="72" cy="46" rx="20" ry="26" fill="#6b7a2f" transform="rotate(16 72 46)" />
      <circle cx="30" cy="32" r="6" fill={INK} />
      <circle cx="78" cy="28" r="6" fill="#d6492f" />
    </g>
  ),
  cucumber: (
    <g>
      <circle cx="50" cy="50" r="43" fill="#3f7046" />
      <circle cx="50" cy="50" r="36" fill="#d5e6b5" />
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <ellipse
          key={a}
          cx="50"
          cy="32"
          rx="4"
          ry="8"
          fill="#8fb070"
          transform={`rotate(${a} 50 50)`}
        />
      ))}
    </g>
  ),
  jar: (
    <g>
      <path d="M26 8h48v14H26Z" fill="#a9553a" />
      <path
        d="M24 24h52c10 6 12 12 12 22v36c0 6-4 10-10 10H22c-6 0-10-4-10-10V46c0-10 2-16 12-22Z"
        fill={CREAM}
      />
      <path d="M12 54h76v28c0 6-4 10-10 10H22c-6 0-10-4-10-10Z" fill="#e9c77b" />
    </g>
  ),
  cup: (
    <g>
      <path d="M72 40h10c16 0 16 28-4 28h-8" fill="none" stroke={CREAM} strokeWidth="8" />
      <path d="M10 32h66v26c0 20-12 30-33 30S10 78 10 58Z" fill={CREAM} />
      <ellipse cx="43" cy="32" rx="33" ry="9" fill="#8e5a3a" />
      <path
        d="M34 18c-4-5 4-8 0-14M50 18c-4-5 4-8 0-14"
        fill="none"
        stroke={CREAM}
        strokeWidth="4"
        strokeLinecap="round"
      />
    </g>
  ),
  bowl: (
    <g>
      <path d="M6 48h88c0 26-16 42-44 42S6 74 6 48Z" fill="#a9553a" />
      <ellipse cx="50" cy="48" rx="44" ry="11" fill={CREAM} />
      <path
        d="M36 28c-5-7 5-10 0-18M52 28c-5-7 5-10 0-18M68 28c-5-7 5-10 0-18"
        fill="none"
        stroke={INK}
        strokeWidth="4"
        strokeLinecap="round"
      />
    </g>
  ),
};

export function Shape({ name, className }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 100 100" className={className}>
      {SHAPES[name]}
    </svg>
  );
}
