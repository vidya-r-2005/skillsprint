import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

import GoalWizardLayout from "../components/goalWizard/GoalWizardLayout";

import GoalInputStep from "../components/goalWizard/GoalInputStep";
import GoalTypeStep from "../components/goalWizard/GoalTypeStep";
import CurrentLevelStep from "../components/goalWizard/CurrentLevelStep";
import TimelineStep from "../components/goalWizard/TimelineStep";
import LearningStyleStep from "../components/goalWizard/LearningStyleStep";
import ReviewStep from "../components/goalWizard/ReviewStep";

import { wizardSteps } from "../data/wizardConfig";

function GoalWizard() {
  const navigate = useNavigate();

  // Current Step
  const [step, setStep] = useState(1);

  // Goal Data
  const [goalData, setGoalData] = useState({
    title: "",
    goalType: "",
    currentLevel: "",
    targetDate: "",
    dailyStudyHours: 2,
    learningStyle: "",
  });

  // Validation
  const canProceed = () => {
    switch (step) {
      case 1:
        return goalData.title.trim().length >= 3;

      case 2:
        return goalData.goalType !== "";

      case 3:
        return goalData.currentLevel !== "";

      case 4:
        return (
          goalData.targetDate !== "" &&
          goalData.dailyStudyHours > 0
        );

      case 5:
        return goalData.learningStyle !== "";

      case 6:
        return true;

      default:
        return false;
    }
  };

  // Create Goal
  const createGoal = async () => {
    try {
      // Create Goal
      const goalResponse = await API.post(
        "/goals",
        goalData
      );

      const createdGoal = goalResponse.data.goal;

      console.log("Goal Created:", createdGoal);

      // Create Roadmap for the Goal
      const roadmapResponse = await API.post(
        "/roadmaps",
        {
          goalId: createdGoal._id,
          title: createdGoal.title,
          description: `Learning roadmap for ${createdGoal.title}`,
        }
      );

      console.log(
        "Roadmap Created:",
        roadmapResponse.data
      );

      navigate("/dashboard");

    } catch (error) {
      console.error(
        "Goal/Roadmap creation error:",
        error
      );

      alert(
        error.response?.data?.message ||
        "Failed to create goal."
      );
    }
  };

  // Continue
  const nextStep = async () => {
    if (step < 6) {
      setStep(step + 1);
      return;
    }

    await createGoal();
  };

  // Back
  const prevStep = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  // Render Step
  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <GoalInputStep
            goalData={goalData}
            setGoalData={setGoalData}
          />
        );

      case 2:
        return (
          <GoalTypeStep
            goalData={goalData}
            setGoalData={setGoalData}
          />
        );

      case 3:
        return (
          <CurrentLevelStep
            goalData={goalData}
            setGoalData={setGoalData}
          />
        );

      case 4:
        return (
          <TimelineStep
            goalData={goalData}
            setGoalData={setGoalData}
          />
        );

      case 5:
        return (
          <LearningStyleStep
            goalData={goalData}
            setGoalData={setGoalData}
          />
        );

      case 6:
        return (
          <ReviewStep
            goalData={goalData}
          />
        );

      default:
        return null;
    }
  };

  return (
    <GoalWizardLayout
      step={step}
      title={wizardSteps[step].title}
      subtitle={wizardSteps[step].subtitle}
      onNext={nextStep}
      onBack={prevStep}
      nextDisabled={!canProceed()}
    >
      {renderStep()}
    </GoalWizardLayout>
  );
}

export default GoalWizard;