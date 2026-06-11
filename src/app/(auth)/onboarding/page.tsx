"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Flame, ArrowRight, ArrowLeft, Code2, GraduationCap,
  Briefcase, Trophy, Rocket, CheckCircle2,
} from "lucide-react";

type Step = "skill" | "language" | "goal" | "experience" | "complete";

const steps: Step[] = ["skill", "language", "goal", "experience", "complete"];

const skillLevels = [
  { id: "beginner", label: "Complete Beginner", desc: "I've never written code before", icon: "🌱" },
  { id: "basics", label: "Know the Basics", desc: "I can write simple programs", icon: "📝" },
  { id: "intermediate", label: "Intermediate", desc: "I understand loops, functions, and basic concepts", icon: "⚡" },
  { id: "advanced", label: "Advanced", desc: "I'm comfortable with OOP and common patterns", icon: "🔥" },
];

const languages = [
  { id: "python", label: "Python", icon: "🐍", color: "from-blue-500 to-yellow-500" },
  { id: "javascript", label: "JavaScript", icon: "💛", color: "from-yellow-400 to-yellow-600" },
  { id: "java", label: "Java", icon: "☕", color: "from-red-500 to-orange-500" },
  { id: "cpp", label: "C++", icon: "⚙️", color: "from-blue-500 to-blue-700" },
  { id: "go", label: "Go", icon: "🐹", color: "from-cyan-400 to-cyan-600" },
];

const goals = [
  { id: "placement", label: "Placement Preparation", desc: "Campus placements & job interviews", icon: GraduationCap },
  { id: "faang", label: "FAANG Preparation", desc: "Target top tech companies", icon: Rocket },
  { id: "competitive", label: "Competitive Programming", desc: "Contests & competitions", icon: Trophy },
  { id: "skill", label: "Skill Improvement", desc: "Become a better developer", icon: Code2 },
  { id: "career", label: "Career Switch", desc: "Transition into software engineering", icon: Briefcase },
];

const experiences = [
  { id: "student", label: "College Student", desc: "Currently pursuing a degree" },
  { id: "fresher", label: "Fresh Graduate", desc: "Recently graduated, looking for first job" },
  { id: "working", label: "Working Professional", desc: "1-3 years of experience" },
  { id: "senior", label: "Senior Developer", desc: "3+ years, want to strengthen fundamentals" },
  { id: "selflearner", label: "Self-Taught Learner", desc: "Learning on my own through online resources" },
];

export default function OnboardingPage() {
  const [currentStep, setCurrentStep] = useState<Step>("skill");
  const [selections, setSelections] = useState({
    skill: "",
    language: "",
    goal: "",
    experience: "",
  });

  const stepIndex = steps.indexOf(currentStep);
  const progress = ((stepIndex) / (steps.length - 1)) * 100;

  const handleSelect = (key: string, value: string) => {
    setSelections((prev) => ({ ...prev, [key]: value }));
  };

  const nextStep = () => {
    const idx = steps.indexOf(currentStep);
    if (idx < steps.length - 1) setCurrentStep(steps[idx + 1]);
  };

  const prevStep = () => {
    const idx = steps.indexOf(currentStep);
    if (idx > 0) setCurrentStep(steps[idx - 1]);
  };

  const canProceed = currentStep === "complete" || selections[currentStep as keyof typeof selections] !== "";

  const handleComplete = () => {
    window.location.href = "/dashboard";
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden px-4">
      {/* Background */}
      <div className="absolute inset-0 bg-slate-950">
        <div className="absolute top-1/4 left-1/3 w-[500px] h-[500px] bg-violet-500/8 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/3 w-[500px] h-[500px] bg-cyan-500/8 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 w-full max-w-2xl">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-cyan-500 flex items-center justify-center shadow-lg shadow-violet-500/25">
              <Flame className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold text-white">
              Code<span className="gradient-text-primary">Forge</span> AI
            </span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between text-xs text-slate-500 mb-2">
            <span>Step {stepIndex + 1} of {steps.length}</span>
            <span>{Math.round(progress)}% complete</span>
          </div>
          <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-violet-500 to-cyan-500 rounded-full"
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
            />
          </div>
        </div>

        {/* Step Content */}
        <div className="glass-strong rounded-2xl p-8 shadow-2xl shadow-black/20 min-h-[400px]">
          <AnimatePresence mode="wait">
            {currentStep === "skill" && (
              <StepContent key="skill" title="What's your current skill level?" subtitle="We'll personalize your learning path based on this">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {skillLevels.map((level) => (
                    <OptionCard
                      key={level.id}
                      selected={selections.skill === level.id}
                      onClick={() => handleSelect("skill", level.id)}
                    >
                      <span className="text-2xl">{level.icon}</span>
                      <div>
                        <p className="font-semibold text-white">{level.label}</p>
                        <p className="text-sm text-slate-400">{level.desc}</p>
                      </div>
                    </OptionCard>
                  ))}
                </div>
              </StepContent>
            )}

            {currentStep === "language" && (
              <StepContent key="language" title="Choose your preferred language" subtitle="You can always switch later or learn multiple languages">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {languages.map((lang) => (
                    <OptionCard
                      key={lang.id}
                      selected={selections.language === lang.id}
                      onClick={() => handleSelect("language", lang.id)}
                    >
                      <span className="text-2xl">{lang.icon}</span>
                      <p className="font-semibold text-white">{lang.label}</p>
                    </OptionCard>
                  ))}
                </div>
              </StepContent>
            )}

            {currentStep === "goal" && (
              <StepContent key="goal" title="What's your primary goal?" subtitle="This helps us recommend the right learning path">
                <div className="grid grid-cols-1 gap-3">
                  {goals.map((goal) => (
                    <OptionCard
                      key={goal.id}
                      selected={selections.goal === goal.id}
                      onClick={() => handleSelect("goal", goal.id)}
                    >
                      <goal.icon className="w-6 h-6 text-violet-400 shrink-0" />
                      <div>
                        <p className="font-semibold text-white">{goal.label}</p>
                        <p className="text-sm text-slate-400">{goal.desc}</p>
                      </div>
                    </OptionCard>
                  ))}
                </div>
              </StepContent>
            )}

            {currentStep === "experience" && (
              <StepContent key="experience" title="Tell us about yourself" subtitle="This helps us calibrate problem difficulty">
                <div className="grid grid-cols-1 gap-3">
                  {experiences.map((exp) => (
                    <OptionCard
                      key={exp.id}
                      selected={selections.experience === exp.id}
                      onClick={() => handleSelect("experience", exp.id)}
                    >
                      <div>
                        <p className="font-semibold text-white">{exp.label}</p>
                        <p className="text-sm text-slate-400">{exp.desc}</p>
                      </div>
                    </OptionCard>
                  ))}
                </div>
              </StepContent>
            )}

            {currentStep === "complete" && (
              <StepContent key="complete" title="You're all set! 🎉" subtitle="Your personalized roadmap is ready">
                <div className="text-center py-8">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200, damping: 10 }}
                    className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-br from-violet-500 to-cyan-500 flex items-center justify-center shadow-xl shadow-violet-500/30"
                  >
                    <CheckCircle2 className="w-12 h-12 text-white" />
                  </motion.div>
                  <h3 className="text-xl font-bold text-white mb-2">Your Roadmap</h3>
                  <p className="text-slate-400 mb-6">Based on your selections, here&apos;s your personalized plan:</p>

                  <div className="grid grid-cols-3 gap-3 text-left max-w-lg mx-auto">
                    {["Week 1: Arrays", "Week 2: Strings", "Week 3: HashMaps", "Week 4: Linked Lists", "Week 5: Stacks & Queues", "Week 6: Trees"].map((week, i) => (
                      <motion.div
                        key={week}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="p-3 bg-slate-800/50 rounded-xl border border-slate-700"
                      >
                        <p className="text-xs text-violet-400 font-medium">{week.split(":")[0]}</p>
                        <p className="text-sm text-white font-semibold">{week.split(":")[1]}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </StepContent>
            )}
          </AnimatePresence>
        </div>

        {/* Navigation */}
        <div className="flex justify-between mt-6">
          <button
            onClick={prevStep}
            disabled={stepIndex === 0}
            className="flex items-center gap-2 px-5 py-2.5 text-slate-400 hover:text-white disabled:opacity-0 disabled:pointer-events-none transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>

          {currentStep === "complete" ? (
            <motion.button
              onClick={handleComplete}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-violet-600 to-cyan-600 hover:from-violet-500 hover:to-cyan-500 text-white font-semibold rounded-xl shadow-lg shadow-violet-500/25 hover:shadow-violet-500/40 transition-all"
            >
              Start Learning
              <Rocket className="w-5 h-5" />
            </motion.button>
          ) : (
            <motion.button
              onClick={nextStep}
              disabled={!canProceed}
              whileHover={{ scale: canProceed ? 1.02 : 1 }}
              whileTap={{ scale: canProceed ? 0.98 : 1 }}
              className="flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-violet-600 to-cyan-600 hover:from-violet-500 hover:to-cyan-500 text-white font-semibold rounded-xl shadow-lg shadow-violet-500/25 hover:shadow-violet-500/40 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Continue
              <ArrowRight className="w-5 h-5" />
            </motion.button>
          )}
        </div>
      </div>
    </div>
  );
}

function StepContent({
  children,
  title,
  subtitle,
}: {
  children: React.ReactNode;
  title: string;
  subtitle: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.3 }}
    >
      <h2 className="text-2xl font-bold text-white mb-1">{title}</h2>
      <p className="text-slate-400 mb-6">{subtitle}</p>
      {children}
    </motion.div>
  );
}

function OptionCard({
  children,
  selected,
  onClick,
}: {
  children: React.ReactNode;
  selected: boolean;
  onClick: () => void;
}) {
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`flex items-center gap-3 p-4 rounded-xl border text-left transition-all ${
        selected
          ? "border-violet-500 bg-violet-500/10 shadow-lg shadow-violet-500/10"
          : "border-slate-700 bg-slate-800/30 hover:border-slate-600 hover:bg-slate-800/50"
      }`}
    >
      {children}
      {selected && (
        <CheckCircle2 className="w-5 h-5 text-violet-400 ml-auto shrink-0" />
      )}
    </motion.button>
  );
}
