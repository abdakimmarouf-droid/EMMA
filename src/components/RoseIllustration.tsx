import React from 'react';

interface RoseClusterProps {
  className?: string;
}

/**
 * Hand-drawn botanical garden rose with organic overlapping curved petals.
 * Pure vector SVG — zero photographic images.
 */
export function RoseBlossom({
  size = 80,
  className = '',
  outer = '#FAD2DE',
  mid = '#EE99B5',
  inner = '#D45680',
  core = '#9A1F46',
  leaf = '#86A48A',
}: {
  size?: number;
  className?: string;
  outer?: string;
  mid?: string;
  inner?: string;
  core?: string;
  leaf?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Graceful pointed rose leaves */}
      <path
        d="M22 86 C4 74, 4 50, 26 44 C32 60, 30 76, 22 86 Z"
        fill={leaf}
        fillOpacity="0.72"
      />
      <path
        d="M22 86 C18 70, 20 56, 26 44"
        stroke="#5E7B62"
        strokeWidth="1"
        strokeOpacity="0.45"
      />
      <path
        d="M98 80 C116 66, 114 42, 92 38 C86 54, 88 70, 98 80 Z"
        fill={leaf}
        fillOpacity="0.68"
      />
      <path
        d="M98 80 C100 64, 98 50, 92 38"
        stroke="#5E7B62"
        strokeWidth="1"
        strokeOpacity="0.45"
      />

      {/* Outer scalloped garden rose petals */}
      <path
        d="M60 12 C76 12, 86 24, 84 40 C98 42, 106 58, 98 72 C100 88, 86 102, 70 98 C64 110, 46 110, 40 98 C24 102, 12 88, 18 72 C10 58, 18 42, 34 40 C32 24, 44 12, 60 12 Z"
        fill={outer}
      />

      {/* Layered outer petal curves */}
      <path
        d="M60 20 C75 20, 88 31, 86 46 C84 62, 74 72, 60 72 C46 72, 34 62, 32 46 C30 31, 45 20, 60 20 Z"
        fill={mid}
        fillOpacity="0.82"
      />
      <path
        d="M26 58 C28 42, 46 38, 56 50 C62 60, 58 80, 44 86 C30 88, 22 74, 26 58 Z"
        fill={outer}
        stroke={mid}
        strokeWidth="1.2"
        strokeOpacity="0.55"
      />
      <path
        d="M94 58 C92 42, 74 38, 64 50 C58 60, 62 80, 76 86 C90 88, 98 74, 94 58 Z"
        fill={outer}
        stroke={mid}
        strokeWidth="1.2"
        strokeOpacity="0.55"
      />
      <path
        d="M42 84 C44 68, 76 68, 78 84 C74 96, 46 96, 42 84 Z"
        fill={mid}
        fillOpacity="0.9"
      />

      {/* Mid cupped velvety petals */}
      <path
        d="M60 30 C74 30, 82 40, 79 54 C76 68, 67 74, 60 74 C53 74, 44 68, 41 54 C38 40, 46 30, 60 30 Z"
        fill={inner}
        fillOpacity="0.86"
      />
      <path
        d="M44 48 C48 35, 68 35, 74 47 C79 58, 72 70, 58 70 C47 70, 40 59, 44 48 Z"
        fill={mid}
      />
      <path
        d="M60 38 C70 38, 75 46, 72 56 C69 65, 60 68, 52 63 C45 58, 45 48, 50 42 C53 39, 57 38, 60 38 Z"
        fill={inner}
      />

      {/* Delicate inner spiral folds */}
      <path
        d="M60 44 C66 44, 69 49, 67 55 C65 60, 58 62, 53 58 C49 54, 50 48, 54 45 C56 44, 58 44, 60 44 Z"
        fill={core}
      />
      <path
        d="M55 50 C58 46, 64 47, 64 52 C64 56, 58 58, 55 54"
        stroke="#FCE4EC"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeOpacity="0.9"
      />
      <path
        d="M45 50 C49 38, 67 37, 74 48"
        stroke="#FDEBF1"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeOpacity="0.65"
      />
      <path
        d="M36 62 C38 78, 54 88, 72 82"
        stroke="#FDEBF1"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeOpacity="0.55"
      />
    </svg>
  );
}

/**
 * Corner botanical spray of pink garden roses framing the blush canvas.
 */
export function CornerRoseGarland({ className = '' }: RoseClusterProps) {
  return (
    <div className={className} aria-hidden="true">
      <svg viewBox="0 0 280 240" fill="none" className="h-auto w-full">
        {/* Graceful botanical vines */}
        <path
          d="M-8 10 C68 28, 128 74, 186 142"
          stroke="#7E9C82"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeOpacity="0.48"
        />
        <path
          d="M16 -6 C82 14, 152 28, 232 42"
          stroke="#7E9C82"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeOpacity="0.42"
        />
        <path
          d="M8 38 C32 96, 50 156, 64 218"
          stroke="#7E9C82"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeOpacity="0.42"
        />

        {/* Delicate foliage */}
        <path d="M126 74 C146 50, 178 52, 182 74 C162 84, 142 84, 126 74 Z" fill="#8AA88E" fillOpacity="0.52" />
        <path d="M98 98 C76 116, 78 148, 102 150 C112 132, 108 114, 98 98 Z" fill="#7D9B81" fillOpacity="0.46" />
        <path d="M180 34 C198 14, 224 14, 230 34 C210 44, 192 44, 180 34 Z" fill="#9BB79F" fillOpacity="0.48" />
        <path d="M44 142 C20 148, 8 176, 26 188 C44 178, 52 160, 44 142 Z" fill="#9BB79F" fillOpacity="0.46" />

        {/* Small floating blush petals */}
        <path
          d="M214 96 C222 86, 238 92, 232 104 C226 112, 212 106, 214 96 Z"
          fill="#F5B8CB"
          fillOpacity="0.72"
        />
        <path
          d="M116 172 C126 164, 140 172, 134 184 C126 192, 112 184, 116 172 Z"
          fill="#F2A7BF"
          fillOpacity="0.65"
        />
      </svg>

      {/* Layered garden roses positioned along the vine */}
      <RoseBlossom
        size={132}
        outer="#FAD5E0"
        mid="#EE9CB7"
        inner="#D45780"
        core="#961D42"
        className="absolute -top-3 -left-3 w-[48%]"
      />
      <RoseBlossom
        size={88}
        outer="#FBE0E8"
        mid="#F3B3C7"
        inner="#DE6F93"
        core="#A8244B"
        className="absolute top-[4%] left-[34%] w-[30%] rotate-[22deg]"
      />
      <RoseBlossom
        size={80}
        outer="#F9D0DD"
        mid="#EBA1B9"
        inner="#CF587F"
        core="#921C40"
        className="absolute top-[30%] left-[4%] w-[28%] -rotate-[18deg]"
      />
    </div>
  );
}

/**
 * Refined embossed rose emblem inside the crimson wax seal (zero lollipop stick!).
 */
export function WaxSealRoseEmblem({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Subtle outer embossed wax rim */}
      <circle
        cx="50"
        cy="50"
        r="44"
        stroke="#E6C994"
        strokeWidth="1.2"
        strokeOpacity="0.58"
      />
      <circle
        cx="50"
        cy="50"
        r="38"
        stroke="#620D26"
        strokeWidth="2"
        strokeOpacity="0.55"
      />

      {/* Full sculpted rose head embossed in warm rose-gold & crimson */}
      <path
        d="M50 18 C62 18, 70 27, 68 39 C80 41, 84 55, 76 66 C76 78, 63 85, 50 81 C37 85, 24 78, 24 66 C16 55, 20 41, 32 39 C30 27, 38 18, 50 18 Z"
        fill="#7E1333"
        stroke="#F2D4DC"
        strokeWidth="1.3"
        strokeOpacity="0.72"
      />
      <path
        d="M50 28 C61 28, 69 36, 67 48 C65 60, 58 66, 50 66 C42 66, 35 60, 33 48 C31 36, 39 28, 50 28 Z"
        fill="#981D42"
        stroke="#F6DEE4"
        strokeWidth="1.25"
        strokeOpacity="0.78"
      />
      <path
        d="M36 49 C39 39, 53 35, 62 44 C68 51, 63 63, 51 64 C41 64, 34 57, 36 49 Z"
        fill="#B52751"
        stroke="#FCE8EE"
        strokeWidth="1.2"
        strokeOpacity="0.82"
      />
      <path
        d="M44 48 C46 42, 56 41, 58 48 C60 54, 52 58, 46 54"
        stroke="#FDEEF3"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeOpacity="0.92"
      />
      <path
        d="M31 61 C36 72, 51 77, 66 71"
        stroke="#F2D4DC"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeOpacity="0.58"
      />
    </svg>
  );
}
