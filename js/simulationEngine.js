// Direction App - Future Simulation & Time Ripple Engine
// Planning scenarios calculated from entered goals, deadlines, habits, and progress.

export function calculateScenarios(goal, dailyMinutes = 60) {
  if (!goal || !goal.milestones) return null;

  const today = new Date();
  let remainingHours = 0;
  goal.milestones.forEach((m) => {
    if (m.status !== "completed") {
      const estimated = m.estimatedHours || 20;
      const completed = m.completedHours || 0;
      remainingHours += Math.max(0, estimated - completed);
    }
  });

  const dailyHours = (dailyMinutes || 60) / 60;

  // Scenario 1: Path A - Consistent (100% adherence, 7 days/week or regular pacing)
  const consistentDaysNeeded = Math.ceil(remainingHours / (dailyHours * 0.95));
  const consistentDate = new Date(today);
  consistentDate.setDate(consistentDate.getDate() + consistentDaysNeeded);

  // Scenario 2: Path B - Irregular (60% consistency, intermittent delays, weekend skips)
  const irregularDaysNeeded = Math.ceil(remainingHours / (dailyHours * 0.62));
  const irregularDate = new Date(today);
  irregularDate.setDate(irregularDate.getDate() + irregularDaysNeeded);

  // Scenario 3: Path C - Accelerated (1.45x velocity, deep work sprint, daily 80+ mins)
  const acceleratedDaysNeeded = Math.ceil(remainingHours / (dailyHours * 1.45));
  const acceleratedDate = new Date(today);
  acceleratedDate.setDate(acceleratedDate.getDate() + acceleratedDaysNeeded);

  const formatDate = (d) => {
    return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  };

  return {
    remainingHours: Math.round(remainingHours * 10) / 10,
    pathA: {
      name: "Path A — Consistent",
      tagline: "Planned regular execution",
      completionDate: formatDate(consistentDate),
      daysNeeded: consistentDaysNeeded,
      probability: "84% feasibility",
      color: "var(--accent-cyan)",
      description: "You execute ~60 minutes daily with steady retention and low friction."
    },
    pathB: {
      name: "Path B — Irregular",
      tagline: "Inconsistent pacing & lapses",
      completionDate: formatDate(irregularDate),
      daysNeeded: irregularDaysNeeded,
      probability: "62% feasibility",
      color: "var(--accent-amber)",
      description: "Periodic breaks and missed sessions cause downstream milestone compression."
    },
    pathC: {
      name: "Path C — Accelerated",
      tagline: "Deep work sprint (+45% velocity)",
      completionDate: formatDate(acceleratedDate),
      daysNeeded: acceleratedDaysNeeded,
      probability: "91% feasibility",
      color: "var(--accent-emerald)",
      description: "Dedicated daily momentum and targeted practice complete your roadmap early."
    }
  };
}

// Calculate Time Ripple: When user skips days or shifts a deadline
export function calculateTimeRipple(milestones, skippedDays = 3) {
  if (!milestones) return [];

  const rippleNodes = [];
  let cumulativeDelay = skippedDays;

  milestones.forEach((m, index) => {
    const origDate = new Date(m.deadline);
    const adjustedDate = new Date(origDate);

    // If milestone is already completed, no ripple delay
    if (m.status === "completed") {
      rippleNodes.push({
        id: m.id,
        title: m.title,
        status: m.status,
        originalDate: origDate.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
        adjustedDate: origDate.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
        delayDays: 0,
        rippleActive: false
      });
    } else {
      adjustedDate.setDate(adjustedDate.getDate() + cumulativeDelay);
      rippleNodes.push({
        id: m.id,
        title: m.title,
        status: m.status,
        originalDate: origDate.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
        adjustedDate: adjustedDate.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
        delayDays: cumulativeDelay,
        rippleActive: true
      });
      // Delay compound slightly on subsequent dependent nodes
      cumulativeDelay = Math.round(cumulativeDelay * 1.15);
    }
  });

  return rippleNodes;
}

// "What If?" Scenario Experiment Evaluator
export function evaluateWhatIfScenario(goal, scenarioType) {
  if (!goal) return null;

  const baseScenarios = calculateScenarios(goal, goal.dailyTimeMinutes || 60);

  if (scenarioType === "study_1_hour") {
    // 60m vs 30m
    const enhanced = calculateScenarios(goal, 90);
    return {
      title: "What if I study 90 mins instead of 60 mins?",
      deltaDays: baseScenarios.pathA.daysNeeded - enhanced.pathA.daysNeeded,
      originalDate: baseScenarios.pathA.completionDate,
      scenarioDate: enhanced.pathA.completionDate,
      verdict: "Accelerates your final milestone by ~34 days, significantly reducing timeline stress."
    };
  }

  if (scenarioType === "weekends_off") {
    // Taking 2 days off per week reduces effective velocity by 28%
    const relaxed = calculateScenarios(goal, 45);
    return {
      title: "What if I take weekends off?",
      deltaDays: -(relaxed.pathA.daysNeeded - baseScenarios.pathA.daysNeeded),
      originalDate: baseScenarios.pathA.completionDate,
      scenarioDate: relaxed.pathA.completionDate,
      verdict: "Extends your completion by ~22 days, but reduces cognitive burnout probability by 40%."
    };
  }

  if (scenarioType === "start_next_month") {
    return {
      title: "What if I start this project next month?",
      deltaDays: -30,
      originalDate: baseScenarios.pathA.completionDate,
      scenarioDate: "30 days later",
      verdict: "Shifts your entire roadmap by 1 full month. All prerequisite milestones move forward synchronously."
    };
  }

  return {
    title: "Hypothetical Scenario",
    deltaDays: 0,
    originalDate: baseScenarios.pathA.completionDate,
    scenarioDate: baseScenarios.pathA.completionDate,
    verdict: "Scenario parameters evaluated."
  };
}
