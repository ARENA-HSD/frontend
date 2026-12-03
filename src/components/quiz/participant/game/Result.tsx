/**
 * HSD Arena - Participant Result Component
 *
 * Shows correct/wrong feedback, points earned, and streak after each question.
 */

import { Check, X, TrendingUp, BarChart3 } from 'lucide-react';
import QuizStrikeLogo from './QuizStrikeLogo';

interface ResultProps {
    isCorrect: boolean;
    pointsEarned: number;
    streak: number;
    /** POLL only: vote counts per option index. null for scored questions. */
    pollStats?: Record<string, number> | null;
    options?: Array<{ text: string; color: string }>;
    selectedAnswer?: number;
}

/** POLL result: no right/wrong, just the vote distribution. */
const PollResult = ({ pollStats, options, selectedAnswer }: { pollStats: Record<string, number>; options: Array<{ text: string; color: string }>; selectedAnswer: number }) => {
    const total = options.reduce((sum, _o, idx) => sum + Number(pollStats[String(idx)] || 0), 0);
    return (
        <div
            className="min-h-screen flex flex-col items-center p-4 bg-gradient-to-b from-sky-500 to-indigo-600"
            style={{ fontFamily: '"Fredoka", sans-serif' }}
        >
            <QuizStrikeLogo className="my-10" />
            <div className="flex flex-col items-center w-full max-w-md">
                <BarChart3 className="text-white" size={72} strokeWidth={3} />
                <div className="text-4xl text-white mt-2 text-center">Oyun kaydedildi!</div>
                <div className="text-white/80 text-sm mb-6">{total} oy</div>

                <div className="w-full flex flex-col gap-3">
                    {options.map((opt, idx) => {
                        const count = Number(pollStats[String(idx)] || 0);
                        const pct = total > 0 ? Math.round((count / total) * 100) : 0;
                        const mine = idx === selectedAnswer;
                        return (
                            <div key={idx} className={`relative w-full rounded-2xl overflow-hidden bg-white/20 ${mine ? 'ring-4 ring-white' : ''}`}>
                                <div className="absolute inset-y-0 left-0 bg-white/40 transition-all duration-700" style={{ width: `${pct}%` }} />
                                <div className="relative flex justify-between items-center px-4 py-3 text-white font-bold text-lg">
                                    <span className="min-w-0 break-words pr-2">{opt.text || String.fromCharCode(65 + idx)}{mine ? ' ✓' : ''}</span>
                                    <span className="shrink-0">%{pct}</span>
                                </div>
                            </div>
                        );
                    })}
                </div>

                <div className="mt-6 text-white/60 text-sm animate-pulse">
                    Waiting for leaderboard...
                </div>
            </div>
        </div>
    );
};

const Result = ({ isCorrect, pointsEarned, streak, pollStats, options = [], selectedAnswer = -1 }: ResultProps) => pollStats ? (
    <PollResult pollStats={pollStats} options={options} selectedAnswer={selectedAnswer} />
) : (
    <div
        className={`min-h-screen flex flex-col items-center p-4 bg-cover bg-center ${isCorrect
            ? 'bg-[url(../assets/images/correct.png)]'
            : 'bg-[url(../assets/images/wrong.png)]'
            }`}
        style={{ fontFamily: '"Fredoka", sans-serif' }}
    >
        <QuizStrikeLogo className="my-16" />

        <div className="flex flex-col items-center justify-center">
            {isCorrect ? (
                <Check className="text-white" size={100} strokeWidth={5} />
            ) : (
                <X className="text-white" size={100} strokeWidth={5} />
            )}

            <div className="text-6xl text-white">
                {isCorrect ? 'Correct!' : 'Wrong!'}
            </div>

            {isCorrect && pointsEarned > 0 && (
                <span
                    className="text-[7rem] text-white font-[800]"
                    style={{
                        textShadow: `
            0 0 4px #ccff66,
            0 0 10px #aaee33,
            0 0 23px #88dd00,
            0 0 45px #55aa00,
            0 0 80px #338800
          `,
                    }}
                >
                    +{pointsEarned}
                </span>
            )}

            {streak >= 3 && (
                <div className="bg-white/20 backdrop-blur rounded-full px-6 py-2 inline-flex items-center gap-2 mb-4">
                    <TrendingUp className="w-5 h-5 text-white" />
                    <span className="text-white font-bold">
                        {streak}x Streak!
                        {streak >= 7 ? ' 🔥🔥🔥' : streak >= 5 ? ' 🔥🔥' : ' 🔥'}
                    </span>
                </div>
            )}

            <div className="mt-4 text-white/50 text-sm animate-pulse">
                Waiting for leaderboard...
            </div>
        </div>
    </div>
);

export default Result;
