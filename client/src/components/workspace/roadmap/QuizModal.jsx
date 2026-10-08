import { useState, useEffect } from "react";
import { Brain, X, CheckCircle2, XCircle, Sparkles, Trophy } from "lucide-react";
import API from "../../../services/api";

function QuizModal({ goalId, milestone, onClose }) {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [quizData, setQuizData] = useState(null);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [score, setScore] = useState(0);
  const [showExplanation, setShowExplanation] = useState(false);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    const fetchQuiz = async () => {
      try {
        setLoading(true);
        setError("");
        const res = await API.post("/ai/generate-quiz", {
          goalId,
          milestoneId: milestone._id,
        });
        setQuizData(res.data.quiz);
      } catch (err) {
        console.error("Quiz fetch failed:", err);
        setError(
          err.response?.data?.message ||
          "Failed to generate AI quiz. Please try again."
        );
      } finally {
        setLoading(false);
      }
    };

    if (goalId && milestone?._id) {
      fetchQuiz();
    }
  }, [goalId, milestone?._id]);

  const handleSelectOption = (index) => {
    if (selectedOption !== null || !quizData) return;
    setSelectedOption(index);
    setShowExplanation(true);

    const currentQ = quizData.questions[currentIndex];
    if (index === currentQ.correctOptionIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    if (!quizData) return;
    if (currentIndex + 1 < quizData.questions.length) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
      setShowExplanation(false);
    } else {
      setIsFinished(true);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm px-4">
      <div className="w-full max-w-xl rounded-3xl bg-white p-7 shadow-2xl relative overflow-hidden">
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div className="flex items-center gap-2 text-indigo-600">
            <Brain size={22} />
            <span className="font-bold text-lg text-slate-900">
              AI Milestone Quiz
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-xl p-2 text-slate-400 hover:bg-slate-100 transition"
          >
            <X size={20} />
          </button>
        </div>

        {/* Milestone Subtitle */}
        <div className="mt-3 bg-indigo-50/60 rounded-2xl p-3 border border-indigo-100 flex items-center gap-2 text-sm text-indigo-800 font-medium">
          <Sparkles size={16} /> Testing knowledge for: <strong>{milestone?.title}</strong>
        </div>

        {/* Content */}
        {loading && (
          <div className="py-16 text-center">
            <div className="w-14 h-14 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <h3 className="font-bold text-slate-800 text-lg">
              Generating Quiz Questions with AI...
            </h3>
            <p className="text-slate-500 text-sm mt-1">
              Crafting multiple-choice questions tailored to your level.
            </p>
          </div>
        )}

        {!loading && error && (
          <div className="py-12 text-center">
            <div className="mx-auto w-12 h-12 rounded-full bg-red-100 text-red-600 flex items-center justify-center text-xl font-bold mb-3">
              ⚠️
            </div>
            <p className="text-red-600 font-medium">{error}</p>
            <button
              type="button"
              onClick={onClose}
              className="mt-5 rounded-2xl border border-slate-300 px-6 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              Close
            </button>
          </div>
        )}

        {!loading && !error && quizData && !isFinished && (
          <div className="mt-6">
            {/* Question Counter */}
            <div className="flex items-center justify-between text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
              <span>Question {currentIndex + 1} of {quizData.questions.length}</span>
              <span>Score: {score}</span>
            </div>

            {/* Question Title */}
            <h3 className="text-lg font-bold text-slate-900 leading-snug">
              {quizData.questions[currentIndex].question}
            </h3>

            {/* Options */}
            <div className="mt-5 space-y-3">
              {quizData.questions[currentIndex].options.map((opt, idx) => {
                const isSelected = selectedOption === idx;
                const isCorrect = idx === quizData.questions[currentIndex].correctOptionIndex;

                let btnClass = "border-slate-200 bg-slate-50/70 text-slate-800 hover:border-indigo-400 hover:bg-indigo-50/50";
                if (selectedOption !== null) {
                  if (isCorrect) {
                    btnClass = "border-green-500 bg-green-50 text-green-800 font-semibold";
                  } else if (isSelected) {
                    btnClass = "border-red-500 bg-red-50 text-red-800";
                  } else {
                    btnClass = "border-slate-200 bg-white text-slate-400 opacity-60";
                  }
                }

                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleSelectOption(idx)}
                    disabled={selectedOption !== null}
                    className={`w-full text-left p-4 rounded-2xl border transition flex items-center justify-between text-sm md:text-base ${btnClass}`}
                  >
                    <span>{opt}</span>
                    {selectedOption !== null && isCorrect && (
                      <CheckCircle2 size={20} className="text-green-600 flex-shrink-0 ml-2" />
                    )}
                    {selectedOption !== null && isSelected && !isCorrect && (
                      <XCircle size={20} className="text-red-600 flex-shrink-0 ml-2" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Explanation */}
            {showExplanation && (
              <div className="mt-5 p-4 rounded-2xl bg-indigo-50/80 border border-indigo-100 text-sm text-indigo-900 leading-relaxed">
                <strong>💡 Explanation:</strong> {quizData.questions[currentIndex].explanation}
              </div>
            )}

            {/* Next Button */}
            {selectedOption !== null && (
              <div className="mt-6 flex justify-end">
                <button
                  type="button"
                  onClick={handleNextQuestion}
                  className="rounded-2xl bg-indigo-600 px-7 py-3 font-semibold text-white hover:bg-indigo-700 transition shadow-md"
                >
                  {currentIndex + 1 < quizData.questions.length ? "Next Question →" : "Finish Quiz"}
                </button>
              </div>
            )}
          </div>
        )}

        {/* Finished Screen */}
        {isFinished && quizData && (
          <div className="py-10 text-center">
            <div className="mx-auto w-16 h-16 rounded-full bg-yellow-100 text-yellow-600 flex items-center justify-center text-3xl mb-4 shadow-sm">
              <Trophy size={36} />
            </div>

            <h3 className="text-2xl font-bold text-slate-900">
              Quiz Completed!
            </h3>

            <p className="mt-2 text-slate-600 text-base">
              You scored <strong>{score} out of {quizData.questions.length}</strong> on <em>{milestone?.title}</em>.
            </p>

            <div className="mt-6 flex justify-center gap-3">
              <button
                type="button"
                onClick={onClose}
                className="rounded-2xl bg-indigo-600 px-8 py-3 font-semibold text-white hover:bg-indigo-700 transition shadow-md"
              >
                Done
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default QuizModal;
