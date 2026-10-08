import { Layers, X, ChevronLeft, ChevronRight, RotateCcw, HelpCircle } from "lucide-react";
import { useState } from "react";

function FlashcardModal({ isOpen, onClose, flashcards }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  if (!isOpen || !flashcards || flashcards.length === 0) return null;

  const currentCard = flashcards[currentIndex];

  const handleNext = () => {
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev + 1) % flashcards.length);
  };

  const handlePrev = () => {
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev - 1 + flashcards.length) % flashcards.length);
  };

  const handleRestart = () => {
    setIsFlipped(false);
    setCurrentIndex(0);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm animate-fadeIn">
      <div className="w-full max-w-xl rounded-3xl bg-white p-7 shadow-2xl border border-indigo-100">

        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-indigo-100 text-indigo-600">
              <Layers size={20} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900">AI Flashcards</h2>
              <p className="text-xs text-slate-500">Active Recall Study Mode</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-xl p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
          >
            <X size={20} />
          </button>
        </div>

        {/* Progress & Counter */}
        <div className="mt-4 flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-slate-400">
          <span>Card {currentIndex + 1} of {flashcards.length}</span>
          <span>Click card to flip</span>
        </div>

        {/* Flashcard Area */}
        <div
          onClick={() => setIsFlipped(!isFlipped)}
          className={`mt-4 flex min-h-[260px] cursor-pointer flex-col items-center justify-center rounded-3xl p-8 text-center transition-all duration-300 shadow-md border ${
            isFlipped
              ? "bg-gradient-to-br from-indigo-50 to-purple-50 border-indigo-200 text-indigo-950"
              : "bg-gradient-to-br from-slate-900 to-slate-800 border-slate-700 text-white"
          }`}
        >
          <div className="mb-3 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider opacity-75">
            <HelpCircle size={14} />
            {isFlipped ? "ANSWER" : "QUESTION"}
          </div>

          <p className="text-lg font-semibold leading-relaxed max-w-md">
            {isFlipped ? currentCard.answer : currentCard.question}
          </p>

          <span className="mt-6 inline-block rounded-full bg-white/20 px-3 py-1 text-xs font-medium backdrop-blur-sm">
            {isFlipped ? "✨ Tap to see Question" : "💡 Tap to reveal Answer"}
          </span>
        </div>

        {/* Navigation Controls */}
        <div className="mt-6 flex items-center justify-between">
          <button
            onClick={handleRestart}
            className="flex items-center gap-1.5 rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50"
          >
            <RotateCcw size={14} /> Restart
          </button>

          <div className="flex items-center gap-3">
            <button
              onClick={handlePrev}
              className="flex items-center gap-1 rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              <ChevronLeft size={18} /> Prev
            </button>

            <button
              onClick={handleNext}
              className="flex items-center gap-1 rounded-xl bg-indigo-600 px-5 py-2 text-sm font-semibold text-white hover:bg-indigo-700 shadow-md shadow-indigo-500/20"
            >
              Next <ChevronRight size={18} />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}

export default FlashcardModal;
