import { Level } from '@/types';

interface PlacementResultProps {
  level: Level;
  isEarlyStop: boolean;
  questionsAnswered: number;
  onContinue: () => void;
}

const LEVEL_META: Record<Level, { color: string; description: string }> = {
  A1: {
    color: '#2D9CDB',
    description: 'Beginner — You understand basic words and simple phrases in familiar contexts.',
  },
  A2: {
    color: '#2D9CDB',
    description: 'Elementary — You can communicate in simple, routine tasks on familiar topics.',
  },
  B1: {
    color: '#F5A800',
    description: 'Intermediate — You can handle most situations likely to arise while travelling.',
  },
  B2: {
    color: '#7AC000',
    description: 'Upper Intermediate — You can understand complex text on a wide range of subjects.',
  },
};

export default function PlacementResult({
  level,
  isEarlyStop,
  questionsAnswered,
  onContinue,
}: PlacementResultProps) {
  const { color, description } = LEVEL_META[level];

  return (
    <div className="w-full max-w-lg animate-fade-in">
      <div className="bg-white rounded-3xl shadow-lg overflow-hidden">
        {/* Coloured top stripe */}
        <div className="h-2 w-full" style={{ backgroundColor: color }} />

        <div className="p-10 text-center">
          {/* Level badge */}
          <div
            className="w-28 h-28 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg animate-pop-in"
            style={{ backgroundColor: color }}
          >
            <span className="text-white font-bold text-4xl tracking-tight">{level}</span>
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Placement Determined
          </h2>

          <p className="text-gray-500 mb-6 leading-relaxed">{description}</p>

          {/* Early-stop notice */}
          {isEarlyStop ? (
            <div
              className="inline-block rounded-2xl px-5 py-3 mb-8 text-sm font-semibold"
              style={{ backgroundColor: '#f0fce4', color: '#4a8a00' }}
            >
              The system determined your placement early — after just{' '}
              <strong>{questionsAnswered} questions</strong> — once confidence was high.
            </div>
          ) : (
            <p className="text-sm text-gray-400 mb-8">
              All {questionsAnswered} questions completed.
            </p>
          )}

          {/* CTA */}
          <button
            onClick={onContinue}
            className="w-full py-4 px-8 rounded-2xl text-white font-semibold text-lg hover:opacity-90 active:scale-95 transition-all duration-150 shadow-md"
            style={{ backgroundColor: color }}
          >
            Continue to Learning Path
          </button>

          <p className="text-xs text-gray-400 mt-4">
            Your personalised path will be tailored to{' '}
            <span className="font-semibold">{level}</span> level.
          </p>
        </div>
      </div>
    </div>
  );
}
