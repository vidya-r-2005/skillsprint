import Navbar from "../layout/Navbar";
import LeftPanel from "./LeftPanel";
import ProgressHeader from "./ProgressHeader";
import FooterNavigation from "./FooterNavigation";

function GoalWizardLayout({
  step,
  title,
  subtitle,
  children,
  onNext,
  onBack,
  nextDisabled = false,
}) {
  return (
    <div className="min-h-screen bg-[#F7F5F2]">
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="bg-white rounded-[28px] shadow-xl overflow-hidden flex min-h-[720px]">

          {/* Left Side */}
          <LeftPanel />

          {/* Right Side */}
          <div className="flex-1 flex flex-col px-10 py-8">

            <ProgressHeader
              step={step}
            />

            <div className="flex-1 mt-8">

              <h1 className="text-[54px] leading-[58px] font-bold text-[#151923]">
                {title}
              </h1>

              <p className="text-[#7A7F89] mt-4 text-lg">
                {subtitle}
              </p>

              <div className="mt-10">
                {children}
              </div>

            </div>

            <FooterNavigation
              step={step}
              onNext={onNext}
              onBack={onBack}
              nextDisabled={nextDisabled}
            />

          </div>

        </div>
      </div>
    </div>
  );
}

export default GoalWizardLayout;