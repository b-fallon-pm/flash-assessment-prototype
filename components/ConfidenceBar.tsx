interface ConfidenceBarProps {
  centerPercent: number; // 0–100, maps to position along A1→B2 axis
  widthPercent: number;  // 0–100, how broad the confidence band is
  isHighConfidence: boolean;
}

const LEVELS = ['A1', 'A2', 'B1', 'B2'];
// Visual centre of each level zone on the 0–100 axis
const LEVEL_POSITIONS = [12.5, 37.5, 62.5, 87.5];

export default function ConfidenceBar({
  centerPercent,
  widthPercent,
  isHighConfidence,
}: ConfidenceBarProps) {
  const bandLeft = Math.max(0, centerPercent - widthPercent / 2);
  const bandRight = Math.min(100, centerPercent + widthPercent / 2);
  const bandWidth = bandRight - bandLeft;

  return (
    <div className="bg-white rounded-2xl shadow-sm px-6 py-5">
      {/* Header row */}
      <div className="flex items-center justify-between mb-4">
        <span className="text-xs font-semibold uppercase tracking-widest text-gray-400">
          Confidence Range
        </span>
        <span
          className="text-xs font-semibold transition-colors duration-500"
          style={{ color: isHighConfidence ? '#7AC000' : '#2D9CDB' }}
        >
          {isHighConfidence ? 'Placement confidence high.' : 'Estimating level…'}
        </span>
      </div>

      {/* Track */}
      <div className="relative h-9 rounded-full bg-gray-100 overflow-hidden">
        {/* Zone dividers */}
        {[25, 50, 75].map((pos) => (
          <div
            key={pos}
            className="absolute top-0 bottom-0 w-px bg-gray-300 z-10"
            style={{ left: `${pos}%` }}
          />
        ))}

        {/* Confidence band */}
        <div
          className="absolute top-1.5 bottom-1.5 rounded-full"
          style={{
            left: `${bandLeft}%`,
            width: `${bandWidth}%`,
            background: isHighConfidence
              ? 'linear-gradient(to right, #7AC000, #5aab00)'
              : 'linear-gradient(to right, #F5A800, #2D9CDB)',
            opacity: 0.9,
            transition: 'left 0.65s cubic-bezier(0.22,1,0.36,1), width 0.65s cubic-bezier(0.22,1,0.36,1), background 0.5s ease',
          }}
        />
      </div>

      {/* Level labels */}
      <div className="relative mt-2 h-5">
        {LEVELS.map((label, i) => (
          <span
            key={label}
            className="absolute text-xs font-bold text-gray-400 -translate-x-1/2 select-none"
            style={{ left: `${LEVEL_POSITIONS[i]}%` }}
          >
            {label}
          </span>
        ))}
      </div>
    </div>
  );
}
