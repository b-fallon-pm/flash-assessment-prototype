import { Question } from '@/types';

interface QuestionCardProps {
  question: Question;
  selectedAnswer: number | null;
  onAnswer: (index: number) => void;
}

const OPTION_LABELS = ['A', 'B', 'C', 'D'];

export default function QuestionCard({
  question,
  selectedAnswer,
  onAnswer,
}: QuestionCardProps) {
  const isAnswered = selectedAnswer !== null;

  const getOptionClasses = (index: number): string => {
    const base =
      'w-full flex items-center gap-4 px-5 py-4 rounded-2xl text-left font-medium transition-all duration-200 ';

    if (!isAnswered) {
      return base + 'bg-white border-2 border-gray-200 text-gray-800 hover:border-[#F5A800] hover:bg-orange-50 cursor-pointer shadow-sm';
    }

    if (index === question.correct) {
      return base + 'bg-[#7AC000] border-2 border-[#7AC000] text-white shadow-md';
    }

    if (index === selectedAnswer) {
      return base + 'bg-red-400 border-2 border-red-400 text-white';
    }

    return base + 'bg-white border-2 border-gray-100 text-gray-300 opacity-50';
  };

  const getLabelClasses = (index: number): string => {
    const base = 'w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 ';

    if (!isAnswered) return base + 'bg-gray-100 text-gray-500';

    if (index === question.correct || index === selectedAnswer) {
      return base + 'bg-white/25 text-white';
    }

    return base + 'bg-gray-100 text-gray-300';
  };

  return (
    <div className="bg-white rounded-3xl shadow-lg p-8">
      <p className="text-gray-900 text-xl font-semibold mb-8 leading-relaxed">
        {question.text}
      </p>

      <div className="space-y-3">
        {question.options.map((option, index) => (
          <button
            key={index}
            onClick={() => !isAnswered && onAnswer(index)}
            className={getOptionClasses(index)}
            disabled={isAnswered}
          >
            <span className={getLabelClasses(index)}>
              {OPTION_LABELS[index]}
            </span>

            <span className="flex-1">{option}</span>

            {isAnswered && index === question.correct && (
              <span className="text-white text-lg font-bold">✓</span>
            )}
            {isAnswered && index === selectedAnswer && index !== question.correct && (
              <span className="text-white text-lg font-bold">✗</span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
