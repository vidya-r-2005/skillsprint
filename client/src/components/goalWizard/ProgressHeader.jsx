function ProgressHeader({ step }) {
  const percentage = (step / 6) * 100;

  return (
    <div>

      <div className="flex justify-between items-center">

        <div className="flex gap-4 items-center">

          <span className="uppercase text-xs tracking-[0.25em] font-semibold">
            Step {step} of 6
          </span>

        </div>

        <span className="text-sm text-gray-500">
          {Math.round(percentage)}%
        </span>

      </div>

      <div className="w-full h-[5px] bg-gray-200 rounded-full mt-4">

        <div
          className="h-full bg-[#2C5AF5] rounded-full transition-all duration-300"
          style={{
            width: `${percentage}%`,
          }}
        />

      </div>

    </div>
  );
}

export default ProgressHeader;