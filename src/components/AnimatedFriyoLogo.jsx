/**
 * Live stroke-drawing animated Friyo circular emblem:
 * Stage 1 draws the outer gold ring clockwise, then Stage 2 draws the cone,
 * swirl ribs, and signature serif "f" sequentially in a smooth loop.
 */
export default function AnimatedFriyoLogo({ size = 84, className = '' }) {
  return (
    <div
      className={`friyo-logo-animated ${className}`.trim()}
      style={{ '--friyo-logo-size': `${size}px` }}
      aria-label="Friyo animated brand emblem"
    >
      <svg
        viewBox="0 0 200 200"
        width="100%"
        height="100%"
        role="img"
        aria-hidden="true"
      >
        {/* Outer dark espresso medallion base */}
        <circle cx="100" cy="100" r="97" fill="#231109" />
        <circle
          cx="100"
          cy="100"
          r="96"
          fill="none"
          stroke="rgba(230, 186, 113, 0.3)"
          strokeWidth="1.5"
        />

        {/* Subtle engraved underlay so medallion never renders as an empty dark disc */}
        <g opacity="0.16" aria-hidden="true">
          <circle cx="100" cy="100" r="84" fill="none" stroke="#C89858" strokeWidth="3.5" />
          <path
            d="M 92 98 L 72 98 L 89 151 L 94 139"
            fill="none"
            stroke="#C89858"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M 73 98 C 68 90, 71 82, 85 79 C 102 76, 121 70, 118 57 C 117 53, 114 50, 111 49"
            fill="none"
            stroke="#C89858"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d="M 75 79 C 71 70, 76 62, 89 59 C 103 56, 114 51, 111 41 C 109 37, 104 35, 99 34"
            fill="none"
            stroke="#FAF7F2"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d="M 87 167 C 92 164, 95 156, 95 144 L 95 103 C 95 88, 105 81, 117 82 C 124 83, 129 88, 128 94 C 127 97, 124 99, 121 98 C 118 97, 117 94, 118 92 C 115 88, 105 89, 104 103 L 104 146 C 104 159, 98 168, 87 169 Z"
            fill="#FAF7F2"
          />
          <rect x="87" y="111.3" width="31" height="5.4" fill="#FAF7F2" />
        </g>

        {/* Stage 1: Gold circular ring draws clockwise from 12 o'clock */}
        <circle
          className="friyo-anim-ring"
          cx="100"
          cy="100"
          r="84"
          fill="none"
          stroke="#C89858"
          strokeWidth="4.2"
          strokeLinecap="round"
          pathLength="1"
          transform="rotate(-90 100 100)"
        />

        {/* Stage 2a: Gold waffle cone rim + angled wall */}
        <path
          className="friyo-anim-cone"
          d="M 92 98 L 72 98 L 89 151 L 94 139"
          fill="none"
          stroke="#C89858"
          strokeWidth="4.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          pathLength="1"
        />

        {/* Stage 2b: Gold soft-serve swirl ribs */}
        <path
          className="friyo-anim-swirl-gold"
          d="M 73 98 C 68 90, 71 82, 85 79 C 102 76, 121 70, 118 57 C 117 53, 114 50, 111 49"
          fill="none"
          stroke="#C89858"
          strokeWidth="4.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          pathLength="1"
        />
        <path
          className="friyo-anim-swirl-gold friyo-anim-swirl-gold--right"
          d="M 111 73 C 123 73, 129 81, 125 90"
          fill="none"
          stroke="#C89858"
          strokeWidth="4.6"
          strokeLinecap="round"
          pathLength="1"
        />

        {/* Stage 3: Cream-white upper soft-serve swirls & tip */}
        <path
          className="friyo-anim-swirl-white"
          d="M 75 79 C 71 70, 76 62, 89 59 C 103 56, 114 51, 111 41 C 109 37, 104 35, 99 34"
          fill="none"
          stroke="#FAF7F2"
          strokeWidth="4.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          pathLength="1"
        />
        <path
          className="friyo-anim-swirl-white friyo-anim-swirl-white--peak"
          d="M 83 62 C 79 54, 84 48, 93 44 C 98 41, 100 37, 99 34"
          fill="none"
          stroke="#FAF7F2"
          strokeWidth="4.6"
          strokeLinecap="round"
          pathLength="1"
        />

        {/* Stage 4: Dark cutout halo keeps crisp separation behind serif "f" */}
        <path
          className="friyo-anim-f-stroke"
          d="M 89 165 C 96 164, 99 156, 99 144 L 99 102 C 99 90, 107 84, 116 85 C 121 86, 124 89, 123 93"
          fill="none"
          stroke="#231109"
          strokeWidth="12"
          strokeLinecap="round"
          pathLength="1"
        />

        {/* Calligraphic stroke draw of signature "f" */}
        <path
          className="friyo-anim-f-stroke"
          d="M 89 165 C 96 164, 99 156, 99 144 L 99 102 C 99 90, 107 84, 116 85 C 121 86, 124 89, 123 93"
          fill="none"
          stroke="#FAF7F2"
          strokeWidth="7.4"
          strokeLinecap="round"
          pathLength="1"
        />
        <path
          className="friyo-anim-f-stroke friyo-anim-f-cross"
          d="M 87 114 L 118 114"
          fill="none"
          stroke="#FAF7F2"
          strokeWidth="5.4"
          strokeLinecap="butt"
          pathLength="1"
        />

        {/* Refined serif silhouette & ball terminal lock-in */}
        <g className="friyo-anim-f-fill">
          <path
            d="M 87 167 C 92 164, 95 156, 95 144 L 95 103 C 95 88, 105 81, 117 82 C 124 83, 129 88, 128 94 C 127 97, 124 99, 121 98 C 118 97, 117 94, 118 92 C 115 88, 105 89, 104 103 L 104 146 C 104 159, 98 168, 87 169 Z"
            fill="#FAF7F2"
          />
          <rect x="87" y="111.3" width="31" height="5.4" fill="#FAF7F2" />
          <circle cx="122.5" cy="92.5" r="5.3" fill="#FAF7F2" />
        </g>
      </svg>
    </div>
  );
}
