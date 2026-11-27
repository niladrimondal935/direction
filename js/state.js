// Direction App - Unified Multi-User Reactive State Store & Persistence Layer
// Every user starts from ZERO with private isolated roadmaps, goals, and customized profiles.

const STORAGE_ACCOUNTS_KEY = "direction_accounts_v3";
const STORAGE_SESSION_KEY = "direction_session_v3";

export function createZeroUserState(userName = "Explorer", userEmail = "explorer@direction.app", userTitle = "Future Architect", avatarPhoto = null) {
  const userId = "usr_" + Date.now().toString(36) + "_" + Math.random().toString(36).substring(2, 6);
  const initials = userName.split(" ").filter(Boolean).map(w => w[0]).join("").toUpperCase().slice(0, 2) || "D";

  return {
    version: "3.0",
    theme: "dark",
    user: {
      id: userId,
      name: userName,
      email: userEmail,
      title: userTitle,
      avatar: avatarPhoto, // base64 data URL or null
      initials,
      energy: "high", // very_low, low, medium, high, very_high
      streak: 0, // Starts from ZERO!
      totalHoursInvested: 0, // Starts from ZERO!
      level: "Level 1 • Initiate",
      joinedDate: new Date().toISOString().split("T")[0],
      onboarded: false
    },
    activeGoalId: null,
    goals: [], // Starts from ZERO!
    vault: [], // Starts from ZERO!
    reflections: [], // Starts from ZERO!
    activityLog: [], // Starts from ZERO!
    achievements: [
      {
        id: "ach_1",
        title: "First Step",
        description: "Completed your first pivotal roadmap milestone.",
        icon: "target",
        unlocked: false,
        unlockedDate: null,
        progress: 0,
        counterText: "0 / 1 completed"
      },
      {
        id: "ach_2",
        title: "Momentum",
        description: "Maintained consistent high-velocity progress across 7 consecutive days.",
        icon: "flame",
        unlocked: false,
        unlockedDate: null,
        progress: 0,
        counterText: "0 / 7 days"
      },
      {
        id: "ach_3",
        title: "Path Builder",
        description: "Architected a complete end-to-end future roadmap from NOW to FUTURE.",
        icon: "branch",
        unlocked: false,
        unlockedDate: null,
        progress: 0,
        counterText: "0 / 4 milestones"
      },
      {
        id: "ach_4",
        title: "Deep Work",
        description: "Completed 20 focused deep work sessions without interruption.",
        icon: "zap",
        unlocked: false,
        unlockedDate: null,
        progress: 0,
        counterText: "0 / 20 sessions"
      },
      {
        id: "ach_5",
        title: "Comeback",
        description: "Re-engaged and closed a milestone after encountering real-world delays.",
        icon: "activity",
        unlocked: false,
        unlockedDate: null,
        progress: 0,
        counterText: "0 / 5 recoveries"
      },
      {
        id: "ach_6",
        title: "Ripple Navigator",
        description: "Used Time Ripple simulations to proactively prevent deadline compression.",
        icon: "ripple",
        unlocked: false,
        unlockedDate: null,
        progress: 0,
        counterText: "0 / 1 simulation"
      }
    ],
    simulationSettings: {
      dailyMinutes: 60,
      irregularityFactor: 0.35,
      accelerationBonus: 1.45,
      activeScenario: null
    }
  };
}

class StateStore {
  constructor() {
    this.listeners = new Set();
    this.accounts = this.loadAccounts();
    this.activeEmail = this.loadActiveSession();
    this.state = this.initActiveUserState();
  }

  loadAccounts() {
    try {
      const stored = localStorage.getItem(STORAGE_ACCOUNTS_KEY);
      return stored ? JSON.parse(stored) : {};
    } catch (e) {
      console.warn("Could not load accounts:", e);
      return {};
    }
  }

  saveAccounts() {
    try {
      localStorage.setItem(STORAGE_ACCOUNTS_KEY, JSON.stringify(this.accounts));
    } catch (e) {
      console.error("Failed to save accounts to storage:", e);
    }
  }

  loadActiveSession() {
    try {
      return localStorage.getItem(STORAGE_SESSION_KEY) || null;
    } catch (e) {
      return null;
    }
  }

  saveActiveSession(email) {
    this.activeEmail = email;
    try {
      if (email) {
        localStorage.setItem(STORAGE_SESSION_KEY, email);
      } else {
        localStorage.removeItem(STORAGE_SESSION_KEY);
      }
    } catch (e) {}
  }

  initActiveUserState() {
    if (this.activeEmail && this.accounts[this.activeEmail]) {
      return this.accounts[this.activeEmail].state;
    }
    // Default to clean zero state for guest or first user
    return createZeroUserState("Explorer", "explorer@direction.app", "Future Architect");
  }

  isLoggedIn() {
    return !!(this.activeEmail && this.accounts[this.activeEmail]);
  }

  getCurrentUser() {
    return this.state.user;
  }

  // --- Authentication System ---
  signUp(name, email, password, title = "Future Architect", avatarPhoto = null) {
    const cleanEmail = email.toLowerCase().trim();
    if (!cleanEmail || !password) {
      return { success: false, message: "Email and password are required." };
    }
    if (this.accounts[cleanEmail]) {
      return { success: false, message: "An account with this email already exists. Please log in." };
    }

    const newUserState = createZeroUserState(name || "Navigator", cleanEmail, title || "Future Architect", avatarPhoto);
    this.accounts[cleanEmail] = {
      password,
      state: newUserState
    };

    this.saveAccounts();
    this.saveActiveSession(cleanEmail);
    this.state = newUserState;
    this.save();
    return { success: true, user: this.state.user };
  }

  logIn(email, password) {
    const cleanEmail = email.toLowerCase().trim();
    if (!cleanEmail || !password) {
      return { success: false, message: "Please provide both email and password." };
    }

    const record = this.accounts[cleanEmail];
    if (!record) {
      // Auto-create for seamless test / demo access if requested, or prompt registration
      return { success: false, message: "No account found with this email. Click 'Create Account' to join." };
    }

    if (record.password !== password) {
      return { success: false, message: "Incorrect password. Please verify and try again." };
    }

    this.saveActiveSession(cleanEmail);
    this.state = record.state;
    this.save();
    return { success: true, user: this.state.user };
  }

  logOut() {
    this.saveActiveSession(null);
    this.state = createZeroUserState("Explorer", "explorer@direction.app", "Future Architect");
    this.save();
  }

  updateUserProfile(updates = {}) {
    if (!this.state.user) return;
    this.state.user = { ...this.state.user, ...updates };
    if (updates.name) {
      this.state.user.initials = updates.name.split(" ").filter(Boolean).map(w => w[0]).join("").toUpperCase().slice(0, 2) || "D";
    }
    this.save();
  }

  setUserAvatar(dataUrl) {
    if (!this.state.user) return;
    this.state.user.avatar = dataUrl;
    this.save();
  }

  removeUserAvatar() {
    if (!this.state.user) return;
    this.state.user.avatar = null;
    this.save();
  }

  save() {
    if (this.activeEmail && this.accounts[this.activeEmail]) {
      this.accounts[this.activeEmail].state = this.state;
      this.saveAccounts();
    }
    this.notify();
  }

  subscribe(listener) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  notify() {
    this.listeners.forEach((listener) => {
      try {
        listener(this.state);
      } catch (err) {
        console.error("Error in state subscriber:", err);
      }
    });
  }

  getState() {
    return this.state;
  }

  setTheme(theme) {
    this.state.theme = theme;
    document.documentElement.setAttribute("data-theme", theme);
    this.save();
  }

  getActiveGoal() {
    if (!this.state.goals || this.state.goals.length === 0) return null;
    return this.state.goals.find((g) => g.id === this.state.activeGoalId) || this.state.goals[0];
  }

  setActiveGoal(goalId) {
    this.state.activeGoalId = goalId;
    this.save();
  }

  setUserEnergy(energy) {
    this.state.user.energy = energy;
    this.save();
  }

  // --- Milestones & Direction Canvas ---
  addMilestone(goalId, milestoneData) {
    let goal = this.state.goals.find((g) => g.id === goalId) || this.getActiveGoal();
    
    // If no goal exists yet, create first goal automatically
    if (!goal) {
      const newGoalId = "goal_" + Date.now().toString(36);
      goal = {
        id: newGoalId,
        title: milestoneData.goalTitle || "My First Direction",
        category: "Personal",
        lifeAreas: ["Skills"],
        targetDate: new Date(Date.now() + 90 * 86400000).toISOString().split("T")[0],
        startDate: new Date().toISOString().split("T")[0],
        dailyTimeMinutes: 45,
        importance: 8,
        health: "healthy",
        healthScore: 90,
        healthReason: "Initial milestone established.",
        momentum: 70,
        milestones: [],
        connections: []
      };
      this.state.goals.push(goal);
      this.state.activeGoalId = newGoalId;
    }

    const id = "m_" + Date.now().toString(36);
    const count = goal.milestones.length;
    const newMilestone = {
      id,
      title: milestoneData.title || "New Milestone",
      stage: milestoneData.stage || "milestone",
      description: milestoneData.description || "",
      x: milestoneData.x ?? (80 + count * 280),
      y: milestoneData.y ?? 180,
      deadline: milestoneData.deadline || new Date(Date.now() + 30 * 86400000).toISOString().split("T")[0],
      status: "pending",
      progress: 0,
      estimatedHours: Number(milestoneData.estimatedHours) || 20,
      completedHours: 0,
      tasks: milestoneData.tasks || [
        { id: "t_" + Date.now() + "_1", title: "Complete initial execution step", completed: false, energy: "low", duration: 30 }
      ],
      notes: milestoneData.notes || "",
      resourcesCount: 0,
      obstacles: milestoneData.obstacles || "",
      alternativePath: milestoneData.alternativePath || null
    };

    goal.milestones.push(newMilestone);

    // Automatically connect previous node to new node if no connections exist
    if (goal.milestones.length > 1) {
      const prev = goal.milestones[goal.milestones.length - 2];
      goal.connections.push({ from: prev.id, to: id });
    }

    this.recalculateGoalHealth(goal.id);
    this.checkAchievements();
    this.save();
    return newMilestone;
  }

  updateMilestone(goalId, milestoneId, updates) {
    const goal = this.state.goals.find((g) => g.id === goalId) || this.getActiveGoal();
    if (!goal) return;

    const index = goal.milestones.findIndex((m) => m.id === milestoneId);
    if (index === -1) return;

    goal.milestones[index] = { ...goal.milestones[index], ...updates };

    if (goal.milestones[index].tasks && goal.milestones[index].tasks.length > 0) {
      const completed = goal.milestones[index].tasks.filter((t) => t.completed).length;
      goal.milestones[index].progress = Math.round((completed / goal.milestones[index].tasks.length) * 100);
      if (goal.milestones[index].progress === 100) {
        goal.milestones[index].status = "completed";
      } else if (goal.milestones[index].progress > 0) {
        goal.milestones[index].status = "in_progress";
      }
    }

    this.recalculateGoalHealth(goal.id);
    this.checkAchievements();
    this.save();
  }

  deleteMilestone(goalId, milestoneId) {
    const goal = this.state.goals.find((g) => g.id === goalId) || this.getActiveGoal();
    if (!goal) return;

    goal.milestones = goal.milestones.filter((m) => m.id !== milestoneId);
    goal.connections = goal.connections.filter((c) => c.from !== milestoneId && c.to !== milestoneId);
    this.recalculateGoalHealth(goal.id);
    this.save();
  }

  updateMilestonePosition(goalId, milestoneId, x, y) {
    const goal = this.state.goals.find((g) => g.id === goalId) || this.getActiveGoal();
    if (!goal) return;
    const m = goal.milestones.find((node) => node.id === milestoneId);
    if (m) {
      m.x = Math.max(20, Math.round(x));
      m.y = Math.max(20, Math.round(y));
      this.save();
    }
  }

  connectMilestones(goalId, fromId, toId) {
    const goal = this.state.goals.find((g) => g.id === goalId) || this.getActiveGoal();
    if (!goal || fromId === toId) return;

    const exists = goal.connections.some((c) => c.from === fromId && c.to === toId);
    if (!exists) {
      goal.connections.push({ from: fromId, to: toId });
      this.save();
    }
  }

  toggleAlternativePath(goalId, milestoneId) {
    const goal = this.state.goals.find((g) => g.id === goalId) || this.getActiveGoal();
    if (!goal) return;
    const m = goal.milestones.find((node) => node.id === milestoneId);
    if (m && m.alternativePath) {
      m.alternativePath.active = !m.alternativePath.active;
      this.save();
    }
  }

  // --- Task Management & Daily Decision Engine ---
  completeTask(taskId) {
    let targetTask = null;
    let targetMilestone = null;
    const goal = this.getActiveGoal();
    if (!goal) return;

    for (const m of goal.milestones) {
      const t = m.tasks.find((task) => task.id === taskId);
      if (t) {
        targetTask = t;
        targetMilestone = m;
        break;
      }
    }

    if (!targetTask) return;

    targetTask.completed = true;
    const taskHours = (targetTask.duration || 45) / 60;
    this.state.user.totalHoursInvested = Math.round((this.state.user.totalHoursInvested + taskHours) * 10) / 10;
    targetMilestone.completedHours = Math.round((targetMilestone.completedHours + taskHours) * 10) / 10;

    const totalTasks = targetMilestone.tasks.length;
    const completedTasks = targetMilestone.tasks.filter((t) => t.completed).length;
    targetMilestone.progress = Math.round((completedTasks / totalTasks) * 100);
    if (targetMilestone.progress === 100) {
      targetMilestone.status = "completed";
    } else if (targetMilestone.progress > 0) {
      targetMilestone.status = "in_progress";
    }

    goal.momentum = Math.min(100, (goal.momentum || 60) + 5);

    const todayStr = new Date().toISOString().split("T")[0];
    const logEntry = this.state.activityLog.find((entry) => entry.date === todayStr);
    if (logEntry) {
      logEntry.intensity = Math.min(4, logEntry.intensity + 1);
      logEntry.hours = Math.round((logEntry.hours + taskHours) * 10) / 10;
    } else {
      this.state.activityLog.push({ date: todayStr, intensity: 2, hours: taskHours });
    }

    // Increment streak on task completion if today is a new active day
    this.state.user.streak = Math.max(1, (this.state.user.streak || 0) + 1);

    this.recalculateGoalHealth(goal.id);
    this.checkAchievements();
    this.save();
  }

  skipTask(taskId) {
    const goal = this.getActiveGoal();
    if (!goal) return;

    for (const m of goal.milestones) {
      const t = m.tasks.find((task) => task.id === taskId);
      if (t) {
        t.skipped = true;
        t.isDailyAction = false;
        goal.momentum = Math.max(10, (goal.momentum || 60) - 6);
        break;
      }
    }

    this.recalculateGoalHealth(goal.id);
    this.save();
  }

  rescheduleTask(taskId, daysToAdd = 2) {
    const goal = this.getActiveGoal();
    if (!goal) return;

    for (const m of goal.milestones) {
      const t = m.tasks.find((task) => task.id === taskId);
      if (t) {
        t.rescheduledDate = new Date(Date.now() + daysToAdd * 86400000).toISOString().split("T")[0];
        t.isDailyAction = false;
        break;
      }
    }
    this.save();
  }

  replaceTask(taskId, newTitle) {
    const goal = this.getActiveGoal();
    if (!goal) return;

    for (const m of goal.milestones) {
      const t = m.tasks.find((task) => task.id === taskId);
      if (t) {
        t.title = newTitle;
        t.completed = false;
        break;
      }
    }
    this.save();
  }

  setTaskPartial(taskId, percent = 50) {
    const goal = this.getActiveGoal();
    if (!goal) return;

    for (const m of goal.milestones) {
      const t = m.tasks.find((task) => task.id === taskId);
      if (t) {
        t.partialPercent = percent;
        t.completed = percent >= 100;
        break;
      }
    }
    this.save();
  }

  // --- Vault / Resources ---
  addVaultResource(resource) {
    const newRes = {
      id: "res_" + Date.now().toString(36),
      title: resource.title || "Untitled Resource",
      type: resource.type || "link",
      url: resource.url || "",
      category: resource.category || "Skills",
      milestoneId: resource.milestoneId || "",
      tags: resource.tags || [],
      content: resource.content || "",
      dateAdded: new Date().toISOString().split("T")[0]
    };

    this.state.vault.unshift(newRes);
    if (newRes.milestoneId) {
      const goal = this.getActiveGoal();
      const m = goal?.milestones.find((node) => node.id === newRes.milestoneId);
      if (m) m.resourcesCount = (m.resourcesCount || 0) + 1;
    }
    this.save();
    return newRes;
  }

  deleteVaultResource(resourceId) {
    const item = this.state.vault.find((r) => r.id === resourceId);
    if (item && item.milestoneId) {
      const goal = this.getActiveGoal();
      const m = goal?.milestones.find((node) => node.id === item.milestoneId);
      if (m && m.resourcesCount > 0) m.resourcesCount -= 1;
    }
    this.state.vault = this.state.vault.filter((r) => r.id !== resourceId);
    this.save();
  }

  // --- End of Day Reflection ---
  addReflection(reflection) {
    const entry = {
      date: new Date().toISOString().split("T")[0],
      accomplished: reflection.accomplished || "",
      blocked: reflection.blocked || "",
      changeTomorrow: reflection.changeTomorrow || ""
    };
    this.state.reflections.unshift(entry);
    this.state.user.streak = (this.state.user.streak || 0) + 1;
    this.checkAchievements();
    this.save();
  }

  // --- What If? Scenarios ---
  applyWhatIfScenario(scenario) {
    this.state.simulationSettings.activeScenario = scenario;
    if (scenario.applyPermanently) {
      const goal = this.getActiveGoal();
      if (scenario.type === "study_1_hour" || scenario.type === "extra_time") {
        goal.dailyTimeMinutes = (goal.dailyTimeMinutes || 60) + 30;
      } else if (scenario.type === "weekends_off") {
        goal.milestones.forEach((m) => {
          if (m.status !== "completed") {
            const current = new Date(m.deadline);
            current.setDate(current.getDate() + 14);
            m.deadline = current.toISOString().split("T")[0];
          }
        });
      }
    }
    this.recalculateGoalHealth(this.getActiveGoal()?.id);
    this.save();
  }

  discardWhatIfScenario() {
    this.state.simulationSettings.activeScenario = null;
    this.recalculateGoalHealth(this.getActiveGoal()?.id);
    this.save();
  }

  // --- Goal Health Calculation ---
  recalculateGoalHealth(goalId) {
    const goal = this.state.goals.find((g) => g.id === goalId) || this.getActiveGoal();
    if (!goal) return;

    const today = new Date();
    let totalEstimated = 0;
    let totalCompleted = 0;
    let anyDelayed = false;
    let minDaysLeft = 9999;

    goal.milestones.forEach((m) => {
      totalEstimated += m.estimatedHours || 20;
      totalCompleted += m.completedHours || 0;
      const deadlineDate = new Date(m.deadline);
      const diffDays = Math.ceil((deadlineDate - today) / (1000 * 60 * 60 * 24));
      if (m.status !== "completed" && diffDays < minDaysLeft) {
        minDaysLeft = diffDays;
      }
      if (m.status !== "completed" && diffDays < 0) {
        anyDelayed = true;
      }
    });

    const completionRate = totalEstimated > 0 ? (totalCompleted / totalEstimated) * 100 : 0;

    let health = "healthy";
    let score = 88;
    let reason = "Workload pacing aligns with your target deadlines.";

    if (anyDelayed || (minDaysLeft < 5 && completionRate < 50)) {
      health = "falling_behind";
      score = 42;
      reason = `Critical deadline proximity: A milestone has only ${Math.max(1, minDaysLeft)} days remaining with ${Math.round(100 - completionRate)}% remaining workload.`;
    } else if (minDaysLeft < 14 && completionRate < 70) {
      health = "at_risk";
      score = 64;
      reason = `Approaching milestone window in ${minDaysLeft} days. Pacing requires daily focused execution to prevent compression.`;
    } else {
      health = "healthy";
      score = Math.min(96, Math.max(75, Math.round(completionRate * 0.4 + 55)));
      reason = `Healthy trajectory. Current momentum provides sufficient buffer before the next milestone.`;
    }

    goal.health = health;
    goal.healthScore = score;
    goal.healthReason = reason;
  }

  checkAchievements() {
    const goal = this.getActiveGoal();
    if (!goal) return;

    const completedMilestones = goal.milestones.filter((m) => m.status === "completed").length;
    const nowStr = new Date().toISOString().split("T")[0];

    this.state.achievements.forEach((ach) => {
      if (ach.id === "ach_1") {
        ach.progress = completedMilestones >= 1 ? 100 : 0;
        if (completedMilestones >= 1) {
          ach.unlocked = true;
          if (!ach.unlockedDate) ach.unlockedDate = nowStr;
        }
      }
      if (ach.id === "ach_2") {
        ach.progress = Math.min(100, Math.round(((this.state.user.streak || 0) / 7) * 100));
        if (this.state.user.streak >= 7) {
          ach.unlocked = true;
          if (!ach.unlockedDate) ach.unlockedDate = nowStr;
        }
      }
      if (ach.id === "ach_3") {
        ach.progress = Math.min(100, Math.round((goal.milestones.length / 4) * 100));
        if (goal.milestones.length >= 4) {
          ach.unlocked = true;
          if (!ach.unlockedDate) ach.unlockedDate = nowStr;
        }
      }
    });
  }

  exportJSON() {
    return JSON.stringify(this.state, null, 2);
  }

  importJSON(jsonString) {
    try {
      const parsed = JSON.parse(jsonString);
      if (parsed && (parsed.goals || parsed.user)) {
        this.state = parsed;
        this.save();
        return true;
      }
    } catch (e) {
      console.error("Invalid import JSON:", e);
    }
    return false;
  }
}

export const store = new StateStore();
