function FooterNavigation({
  step,
  onBack,
  onNext,
  nextDisabled,
}) {
  return (
    <div className="flex justify-between mt-12">

      <button
        onClick={onBack}
        disabled={step === 1}
        className="border px-6 py-3 rounded-xl disabled:opacity-40"
      >
        ← Back
      </button>

      <button
        onClick={onNext}
        disabled={nextDisabled}
        className="bg-[#213A6A] text-white px-8 py-3 rounded-xl disabled:opacity-40"
      >
        Continue →
      </button>

    </div>
  );
}

export default FooterNavigation;