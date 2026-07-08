import { useState } from "react";

import GoalWizardLayout from "../components/goalWizard/GoalWizardLayout";

import GoalInputStep from "../components/goalWizard/GoalInputStep";
import GoalTypeStep from "../components/goalWizard/GoalTypeStep";
import CurrentLevelStep from "../components/goalWizard/CurrentLevelStep";
import TimelineStep from "../components/goalWizard/TimelineStep";
import LearningStyleStep from "../components/goalWizard/LearningStyleStep";
import ReviewStep from "../components/goalWizard/ReviewStep";

import { wizardSteps } from "../data/wizardConfig";

function GoalWizard() {

  const [step, setStep] = useState(1);

  const nextStep = () => {
    if (step < 6) {
      setStep(step + 1);
    }
  };

  const prevStep = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const renderStep = () => {

    switch (step) {

      case 1:
        return <GoalInputStep />;

      case 2:
        return <GoalTypeStep />;

      case 3:
        return <CurrentLevelStep />;

      case 4:
        return <TimelineStep />;

      case 5:
        return <LearningStyleStep />;

      case 6:
        return <ReviewStep />;

      default:
        return <GoalInputStep />;
    }

  };

  return (
    <GoalWizardLayout
      step={step}
      title={wizardSteps[step].title}
      subtitle={wizardSteps[step].subtitle}
      onNext={nextStep}
      onBack={prevStep}
    >
      {renderStep()}
    </GoalWizardLayout>
  );
}

export default GoalWizard;