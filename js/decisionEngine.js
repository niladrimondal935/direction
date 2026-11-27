// Direction App - Daily Decision Engine
// Selects the 3 most valuable actions instead of 20 tasks, with explanations & energy matching

export function getDailyThreeActions(goal, userEnergy = "high") {
  if (!goal || !goal.milestones) return [];

  // Energy rankings: very_low (1), low (2), medium (3), high (4), very_high (5)
  const energyScale = {
    very_low: 1,
    low: 2,
    medium: 3,
    high: 4,
    very_high: 5
  };
  const currentEnergyNum = energyScale[userEnergy] || 3;

  // Flatten all uncompleted tasks across milestones
  const candidateTasks = [];

  // Prioritize active in_progress milestones first, then next pending
  const sortedMilestones = [...goal.milestones].sort((a, b) => {
    if (a.status === "in_progress" && b.status !== "in_progress") return -1;
    if (b.status === "in_progress" && a.status !== "in_progress") return 1;
    return new Date(a.deadline) - new Date(b.deadline);
  });

  sortedMilestones.forEach((m) => {
    if (m.status === "completed") return;

    m.tasks.forEach((t) => {
      if (t.completed || t.skipped) return;

      const taskEnergyNum = energyScale[t.energy] || 3;
      // Energy match score: closest to current user energy gets higher bonus
      const energyDelta = Math.abs(currentEnergyNum - taskEnergyNum);
      const energySuitabilityScore = 10 - energyDelta * 3;

      // Deadline urgency score
      const daysLeft = Math.ceil((new Date(m.deadline) - new Date()) / (1000 * 60 * 60 * 24));
      const urgencyScore = daysLeft <= 7 ? 25 : daysLeft <= 14 ? 15 : 5;

      // In-progress milestone bonus
      const stageBonus = m.stage === "now" ? 20 : m.stage === "next" ? 15 : 10;

      const totalScore = energySuitabilityScore + urgencyScore + stageBonus;

      // Construct contextual explanation
      let explanation = "";
      if (t.priorityReason) {
        explanation = t.priorityReason;
      } else if (daysLeft <= 0) {
        explanation = `Addresses today's active milestone deadline for '${m.title}' to maintain scheduled velocity.`;
      } else if (daysLeft <= 10) {
        explanation = `This task moves you closer to '${m.title}' and prevents your ${daysLeft}-day deadline from becoming compressed.`;
      } else if (taskEnergyNum <= 2 && currentEnergyNum <= 2) {
        explanation = `Tailored for your current lower energy level to maintain daily momentum without cognitive fatigue.`;
      } else if (taskEnergyNum >= 4) {
        explanation = `High-leverage milestone driver that unblocks downstream deliverables for '${m.title}'.`;
      } else {
        explanation = `Directly advances your current roadmap stage with high retention impact.`;
      }

      candidateTasks.push({
        task: t,
        milestone: m,
        score: totalScore,
        explanation
      });
    });
  });

  // Sort candidate tasks by score descending
  candidateTasks.sort((a, b) => b.score - a.score);

  // Return the top 3 highest leverage actions
  return candidateTasks.slice(0, 3).map((item, index) => ({
    rank: index + 1,
    id: item.task.id,
    title: item.task.title,
    duration: item.task.duration || 45,
    energy: item.task.energy || "medium",
    milestoneId: item.milestone.id,
    milestoneTitle: item.milestone.title,
    milestoneDeadline: item.milestone.deadline,
    explanation: item.explanation,
    completed: item.task.completed || false,
    partialPercent: item.task.partialPercent || 0
  }));
}
