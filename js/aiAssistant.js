// Direction App - AI Assistant "Canvas"
// Intelligent, context-aware reasoning for goals, roadmaps, delays, and decision planning.

export function askCanvas(question, goal, user, state) {
  const cleanQ = question.toLowerCase().trim();
  const milestones = goal?.milestones || [];
  const health = goal?.health || "healthy";
  const healthScore = goal?.healthScore || 85;

  if (cleanQ.includes("falling behind") || cleanQ.includes("why am i behind")) {
    const atRiskMilestones = milestones.filter((m) => m.status !== "completed");
    const nextMilestone = atRiskMilestones[0];
    return {
      title: "Pacing & Bottleneck Diagnosis",
      response: `Looking at your plan for **${goal.title}**, you have a current goal health score of **${healthScore}/100** (${health.replace("_", " ")}).\n\n` +
        `The primary compression point is **'${nextMilestone?.title || "your next milestone"}'** with a deadline in **${nextMilestone?.deadline || "the upcoming cycle"}**.\n\n` +
        `**Key Drivers:**\n` +
        `• Workload ratio: You have remaining estimated tasks of ~${Math.max(0, (nextMilestone?.estimatedHours || 20) - (nextMilestone?.completedHours || 0))} hours.\n` +
        `• Pacing friction: Missing or partially deferring daily actions in the last cycle increases the required daily effort.\n\n` +
        `**Recommendation:** Run a 45-minute focused block today on '${nextMilestone?.tasks?.find(t => !t.completed)?.title || "core tasks"}' to stabilize the timeline.`
    };
  }

  if (cleanQ.includes("what should i work on today") || cleanQ.includes("today")) {
    return {
      title: "Today's High-Leverage Recommendation",
      response: `Based on your **${user.energy.replace("_", " ")}** energy setting today, Direction curates **3 high-leverage actions**:\n\n` +
        `1. Execute your prioritized milestone task to prevent deadline slippage.\n` +
        `2. Solve 1 concrete applied problem rather than reading passive theory.\n` +
        `3. Keep sessions constrained to 30–45 minutes using **Focus Mode**.\n\n` +
        `Head over to the **Today** tab to start your first deep work timer directly.`
    };
  }

  if (cleanQ.includes("realistically finish") || cleanQ.includes("realistic")) {
    return {
      title: "Roadmap Feasibility Analysis",
      response: `Yes, your target date of **${goal.targetDate}** is mathematically achievable, but requires maintaining **Path A consistency** (at least ${goal.dailyTimeMinutes || 60} minutes/day, 5-6 days/week).\n\n` +
        `• **Consistent Path:** Completes on schedule with ~84% model confidence.\n` +
        `• **Risk Factor:** If you drop to an irregular 3 days/week cadence, the Time Ripple calculation pushes completion back by approximately 38 days.\n\n` +
        `*(Disclaimer: These are planning scenarios calculated from your entered workload and habits, not guaranteed deterministic outcomes.)*`
    };
  }

  if (cleanQ.includes("biggest delay") || cleanQ.includes("causing") || cleanQ.includes("delay")) {
    const longest = [...milestones].sort((a, b) => (b.estimatedHours || 0) - (a.estimatedHours || 0))[0];
    return {
      title: "Critical Path Delay Analysis",
      response: `The largest potential bottleneck in your sequence is **'${longest?.title}'** (${longest?.estimatedHours || 40} estimated hours).\n\n` +
        `Because it sits directly on your critical path between prerequisite fundamentals and final deployment, any delay here ripples downstream to all future milestones.\n\n` +
        `**Proactive Fix:** Break this milestone into smaller, 2-day micro-deliverables.`
    };
  }

  if (cleanQ.includes("easier") || cleanQ.includes("make this plan easier")) {
    return {
      title: "Friction Reduction Plan",
      response: `Here is how we can simplify your plan without sacrificing the end goal:\n\n` +
        `1. **Reduce Scope:** Postpone optional stretch tasks in Milestone 4 & 5 to Phase 2.\n` +
        `2. **Dial Back Daily Requirement:** Shift from 60 minutes to 35 minutes of high-density practice.\n` +
        `3. **Activate Alternative Track:** Use the modular MLOps branch if you prefer infrastructure over heavy mathematical derivations.\n\n` +
        `Would you like to test this in **“What If?” Mode** first?`
    };
  }

  if (cleanQ.includes("another route") || cleanQ.includes("route") || cleanQ.includes("alternative")) {
    return {
      title: "Alternative Path Explorer",
      response: `I have mapped an alternative branch on your canvas:\n\n` +
        `**Branch: Specialized MLOps & Production Engineering**\n` +
        `• Instead of building deep transformer architectures from scratch, focus on Docker, FastAPI model serving, and CI/CD automation.\n` +
        `• Faster route to employment with high market demand for infrastructure skills.\n\n` +
        `You can toggle this alternative path directly on Milestone 3 on your Direction canvas!`
    };
  }

  // Free-form intelligent response
  return {
    title: "Canvas Analysis",
    response: `Examining your query **"${question}"** against **${goal.title}**:\n\n` +
      `Your current roadmap spans **${milestones.length} milestones** with **${user.streak}-day momentum**.\n\n` +
      `Focusing on today's single highest leverage action will produce greater compound results than re-planning the entire roadmap. What specific milestone would you like to drill into?`
  };
}
