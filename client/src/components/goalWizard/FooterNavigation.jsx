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
    className={`px-8 py-3 rounded-xl transition
    ${
        nextDisabled
            ? "bg-gray-300 cursor-not-allowed"
            : "bg-[#243B6B] hover:bg-[#1c3159] text-white"
    }`}
>
    {step === 6 ? "Create Goal" : "Continue →"}
</button>

    </div>
  );
}

export default FooterNavigation;