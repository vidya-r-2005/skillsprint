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

  // Loading / Generation state
  const [loading, setLoading] = useState(false);
  const [loadingStatus, setLoadingStatus] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [createdGoalId, setCreatedGoalId] = useState(null);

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
        return !loading;

      default:
        return false;
    }
  };

  // Create Goal + Generate AI Roadmap
  const createGoalAndGenerateRoadmap = async () => {
    if (loading) return;

    try {
      setLoading(true);
      setErrorMsg("");
      setLoadingStatus("Saving your learning goal...");

      let goalId = createdGoalId;

      if (!goalId) {
        // Step 1: Create Goal
        const goalResponse = await API.post("/goals", goalData);
        const createdGoal = goalResponse.data.goal;
        goalId = createdGoal._id;
        setCreatedGoalId(goalId);
      }

      // Step 2: Generate AI Roadmap with Gemini
      setLoadingStatus("AI is crafting your personalized roadmap, milestones & daily tasks...");
      
      await API.post("/ai/generate-roadmap", {
        goalId: goalId,
      });

      setLoadingStatus("Roadmap created! Loading workspace...");
      
      // Navigate directly to Goal Workspace
      navigate(`/goal/${goalId}`);

    } catch (error) {
      console.error("AI Roadmap generation error:", error);

      let message =
        error.response?.data?.message ||
        error.message ||
        "Failed to generate AI roadmap.";

      if (
        message.includes("high demand") ||
        message.includes("503") ||
        message.includes("UNAVAILABLE") ||
        message.includes("experiencing high demand")
      ) {
        message = "Roadmap generation is temporarily experiencing high demand. Please click 'Retry Generation' below.";
      }

      setErrorMsg(message);
      setLoading(false);
    }
  };


  // Continue
  const nextStep = async () => {
    if (step < 6) {
      setStep(step + 1);
      return;
    }

    await createGoalAndGenerateRoadmap();
  };

  // Back
  const prevStep = () => {
    if (step > 1 && !loading) {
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
    <>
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

      {/* Loading Overlay */}
      {loading && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm px-4">
          <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-2xl text-center">
            <div className="relative mx-auto w-20 h-20 flex items-center justify-center">
              <div className="absolute inset-0 rounded-full border-4 border-blue-100 border-t-blue-600 animate-spin"></div>
              <span className="text-3xl">✨</span>
            </div>

            <h3 className="mt-6 text-xl font-bold text-slate-900">
              Generating AI Roadmap
            </h3>

            <p className="mt-2 text-sm text-slate-600">
              {loadingStatus}
            </p>

            <div className="mt-6 flex justify-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-blue-600 animate-bounce" style={{ animationDelay: '0ms' }}></span>
              <span className="h-2 w-2 rounded-full bg-blue-600 animate-bounce" style={{ animationDelay: '150ms' }}></span>
              <span className="h-2 w-2 rounded-full bg-blue-600 animate-bounce" style={{ animationDelay: '300ms' }}></span>
            </div>
          </div>
        </div>
      )}

      {/* Error Modal */}
      {errorMsg && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm px-4">
          <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-2xl text-center">
            <div className="mx-auto w-16 h-16 rounded-full bg-red-100 text-red-600 flex items-center justify-center text-2xl font-bold">
              ⚠️
            </div>

            <h3 className="mt-5 text-xl font-bold text-slate-900">
              Roadmap Generation Error
            </h3>

            <p className="mt-2 text-sm text-slate-600">
              {errorMsg}
            </p>

            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={createGoalAndGenerateRoadmap}
                className="flex-1 rounded-2xl bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700 transition"
              >
                Retry Generation
              </button>

              {createdGoalId && (
                <button
                  type="button"
                  onClick={() => navigate(`/goal/${createdGoalId}`)}
                  className="rounded-2xl border border-slate-300 px-5 py-3 font-semibold text-slate-700 hover:bg-slate-50 transition"
                >
                  Open Workspace
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default GoalWizard;