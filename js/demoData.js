// Direction App - Default Demo Seed Data: "Become a Data Scientist"

export function getDemoData() {
  const today = new Date();
  const formatDate = (daysOffset) => {
    const d = new Date(today);
    d.setDate(d.getDate() + daysOffset);
    return d.toISOString().split("T")[0];
  };

  return {
    version: "1.0",
    theme: "dark",
    user: {
      name: "Alex Rivers",
      title: "Aspiring AI & Data Scientist",
      energy: "high", // very_low, low, medium, high, very_high
      streak: 14,
      totalHoursInvested: 68.5,
      level: "Intermediate Learner",
      onboarded: true
    },
    activeGoalId: "goal_ds_1",
    goals: [
      {
        id: "goal_ds_1",
        title: "Become a Full-Stack Data Scientist",
        category: "Career",
        lifeAreas: ["Career", "Skills", "Education"],
        targetDate: formatDate(150),
        startDate: formatDate(-30),
        dailyTimeMinutes: 60,
        importance: 9, // 1 to 10
        currentLevel: "Intermediate Python, basic statistics",
        obstacles: "Time compression from day job, mathematical friction with linear algebra, analysis paralysis",
        motivation: "Transition into high-impact autonomous AI research and build intelligent data applications",
        health: "healthy", // healthy, at_risk, falling_behind
        healthScore: 88,
        healthReason: "Consistent 85% weekly velocity; Milestone 2 is on track for completion before the 12-day window.",
        momentum: 82, // 0 - 100
        milestones: [
          {
            id: "m_1",
            title: "Learn Python Fundamentals & Tooling",
            stage: "now", // now, next, milestone, future
            description: "Master OOP, virtual environments, NumPy, Pandas vectorization, and clean software architecture.",
            x: 80,
            y: 180,
            deadline: formatDate(-10),
            status: "completed", // completed, in_progress, pending, delayed
            progress: 100,
            estimatedHours: 25,
            completedHours: 26,
            tasks: [
              { id: "t_101", title: "Setup VS Code, Pyenv & Git workflow", completed: true, energy: "low", duration: 45 },
              { id: "t_102", title: "Complete NumPy multi-dimensional array drills", completed: true, energy: "high", duration: 90 },
              { id: "t_103", title: "Build Pandas data cleaning pipeline script", completed: true, energy: "high", duration: 120 }
            ],
            notes: "Finished ahead of schedule. Vectorized operations are intuitive now.",
            resourcesCount: 4,
            obstacles: "Initial friction with pointer-like reference bugs in pandas copy vs view.",
            alternativePath: null
          },
          {
            id: "m_2",
            title: "Data Analysis & Advanced SQL Mastery",
            stage: "next",
            description: "Exploratory data analysis, window functions, statistical hypothesis testing, and interactive visualization.",
            x: 360,
            y: 180,
            deadline: formatDate(12),
            status: "in_progress",
            progress: 68,
            estimatedHours: 35,
            completedHours: 24,
            tasks: [
              { id: "t_201", title: "Complex SQL window functions (LEAD, LAG, NTILE, DENSE_RANK)", completed: true, energy: "high", duration: 75 },
              { id: "t_202", title: "Synthesize exploratory visual report on customer churn", completed: true, energy: "medium", duration: 60 },
              { id: "t_203", title: "Run A/B test hypothesis validation with Welch's t-test", completed: false, energy: "high", duration: 45, isDailyAction: true, priorityReason: "Prevents milestone compression and unlocks statistical modeling stage." },
              { id: "t_204", title: "Write executive analytical summary with key insights", completed: false, energy: "medium", duration: 30, isDailyAction: true, priorityReason: "Direct communication asset required for portfolio proof." },
              { id: "t_205", title: "Review SQL query optimization and indexing cheatsheet", completed: false, energy: "low", duration: 25, isDailyAction: true, priorityReason: "Low-energy retention drill reinforcing today's core skills." }
            ],
            notes: "Need to make sure A/B testing logic accounts for minimum detectable effect sample sizing.",
            resourcesCount: 6,
            obstacles: "Dense statistical theorems can cause hesitation; stick to empirical code simulations.",
            alternativePath: null
          },
          {
            id: "m_3",
            title: "Build 3 Applied Machine Learning Models",
            stage: "milestone",
            description: "Supervised classification, gradient boosted trees (XGBoost), model evals (ROC-AUC), and hyperparameter tuning.",
            x: 640,
            y: 180,
            deadline: formatDate(48),
            status: "pending",
            progress: 15,
            estimatedHours: 40,
            completedHours: 6,
            tasks: [
              { id: "t_301", title: "Build credit risk scoring pipeline with scikit-learn", completed: false, energy: "high", duration: 90 },
              { id: "t_302", title: "Fine-tune XGBoost model with Optuna Bayesian optimization", completed: false, energy: "high", duration: 120 },
              { id: "t_303", title: "Deploy REST inference endpoint via FastAPI & Docker", completed: false, energy: "medium", duration: 60 }
            ],
            notes: "Focus on clean test/train splits and preventing data leakage.",
            resourcesCount: 5,
            obstacles: "Over-tuning hyperparameters without solid cross-validation.",
            alternativePath: {
              title: "Branch: Specialized MLOps Track",
              description: "Pivot deeper into CI/CD pipelines, Docker, Kubernetes, and model registry (MLflow) instead of pure modeling.",
              active: false,
              xOffset: 40,
              yOffset: 140
            }
          },
          {
            id: "m_4",
            title: "Deep Learning & LLM Integration",
            stage: "milestone",
            description: "PyTorch embeddings, Transformers, retrieval augmented generation (RAG) architecture, and vector databases.",
            x: 920,
            y: 180,
            deadline: formatDate(85),
            status: "pending",
            progress: 0,
            estimatedHours: 45,
            completedHours: 0,
            tasks: [
              { id: "t_401", title: "Implement PyTorch tensor operations & neural net from scratch", completed: false, energy: "high", duration: 90 },
              { id: "t_402", title: "Build RAG pipeline over technical research papers using ChromaDB", completed: false, energy: "high", duration: 120 },
              { id: "t_403", title: "Implement semantic evaluation & latency benchmarking", completed: false, energy: "medium", duration: 60 }
            ],
            notes: "Keep cost low by using local quantized embeddings.",
            resourcesCount: 3,
            obstacles: "GPU memory management and CUDA version mismatches.",
            alternativePath: null
          },
          {
            id: "m_5",
            title: "Deploy Interactive Production Portfolio",
            stage: "milestone",
            description: "Ship 3 live web apps with interactive dashboards, GitHub documentation, benchmarks, and walkthrough videos.",
            x: 1200,
            y: 180,
            deadline: formatDate(120),
            status: "pending",
            progress: 0,
            estimatedHours: 30,
            completedHours: 0,
            tasks: [
              { id: "t_501", title: "Deploy live demo app to Cloudflare Workers / Streamlit Cloud", completed: false, energy: "medium", duration: 60 },
              { id: "t_502", title: "Write deep-dive technical articles explaining architectural choices", completed: false, energy: "medium", duration: 90 },
              { id: "t_503", title: "Record 3-minute video demos showing live decision outputs", completed: false, energy: "low", duration: 45 }
            ],
            notes: "Recruiters evaluate live demo URLs over code repositories alone.",
            resourcesCount: 4,
            obstacles: "Perfectionism preventing shipping the first public demo.",
            alternativePath: null
          },
          {
            id: "m_6",
            title: "Secure Senior Applied Data Scientist Position",
            stage: "future",
            description: "Technical interviews, system design discussions, portfolio walkthroughs, and targeted company matches.",
            x: 1480,
            y: 180,
            deadline: formatDate(150),
            status: "pending",
            progress: 0,
            estimatedHours: 25,
            completedHours: 0,
            tasks: [
              { id: "t_601", title: "Mock ML system design interview with senior peer", completed: false, energy: "high", duration: 60 },
              { id: "t_602", title: "Submit 5 bespoke applications with personalized demo links", completed: false, energy: "medium", duration: 75 },
              { id: "t_603", title: "Negotiate offer structure, equity, and remote conditions", completed: false, energy: "medium", duration: 45 }
            ],
            notes: "Target applied AI teams solving high-leverage business automation.",
            resourcesCount: 2,
            obstacles: "Interview fatigue.",
            alternativePath: null
          }
        ],
        connections: [
          { from: "m_1", to: "m_2" },
          { from: "m_2", to: "m_3" },
          { from: "m_3", to: "m_4" },
          { from: "m_4", to: "m_5" },
          { from: "m_5", to: "m_6" }
        ]
      }
    ],
    vault: [
      {
        id: "res_1",
        title: "Pandas Vectorization vs Apply Benchmark Notes",
        type: "note", // note, link, video, doc, book, idea
        url: "",
        category: "Skills",
        milestoneId: "m_1",
        tags: ["python", "pandas", "performance"],
        content: "Always prefer native NumPy ufuncs or pandas vectorized operations. Series.apply() is essentially a Python-level for-loop with high overhead.",
        dateAdded: formatDate(-15)
      },
      {
        id: "res_2",
        title: "Modern SQL Window Functions Masterclass",
        type: "video",
        url: "https://youtube.com/watch?v=sql-mastery",
        category: "Education",
        milestoneId: "m_2",
        tags: ["sql", "window-functions", "analytics"],
        content: "Comprehensive visual breakdown of partition by, order by, rows between unbounded preceding and current row.",
        dateAdded: formatDate(-5)
      },
      {
        id: "res_3",
        title: "Hands-On Machine Learning with Scikit-Learn & PyTorch",
        type: "book",
        url: "https://oreilly.com/ml-book",
        category: "Career",
        milestoneId: "m_3",
        tags: ["ml", "scikit-learn", "deep-learning"],
        content: "Chapters 2, 4, and 7 are gold standard for regression pipelines and tree ensembles.",
        dateAdded: formatDate(-8)
      },
      {
        id: "res_4",
        title: "FastAPI Production Deployment Architecture Blueprint",
        type: "doc",
        url: "https://fastapi.tiangolo.com/deployment",
        category: "Personal projects",
        milestoneId: "m_3",
        tags: ["docker", "fastapi", "deployment"],
        content: "Single-worker containers behind an async reverse proxy for sub-20ms inference latency.",
        dateAdded: formatDate(-2)
      },
      {
        id: "res_5",
        title: "RAG Triad Metrics: Groundedness, Answer Relevance, Context Recall",
        type: "link",
        url: "https://trulens.org/evals",
        category: "Skills",
        milestoneId: "m_4",
        tags: ["rag", "evaluation", "llm"],
        content: "Evaluation metrics framework to prevent hallucinations before presenting LLM applications to stakeholders.",
        dateAdded: formatDate(-1)
      },
      {
        id: "res_6",
        title: "Idea: Automated Financial Filing Summarizer with Live Streamlit App",
        type: "idea",
        url: "",
        category: "Personal projects",
        milestoneId: "m_5",
        tags: ["portfolio", "finance", "nlp"],
        content: "Extract 10-K risk factors and plot delta changes year-over-year. High commercial relevance for finance recruiters.",
        dateAdded: formatDate(0)
      }
    ],
    reflections: [
      {
        date: formatDate(-1),
        accomplished: "Finished SQL partition queries and completed two test datasets.",
        blocked: "Spent 40 minutes debugging a grouping syntax error that was just an unescaped reserved word.",
        changeTomorrow: "Write queries iteratively in DBeaver before pasting into python scripts."
      },
      {
        date: formatDate(-2),
        accomplished: "Completed churn analysis correlation matrix in Seaborn.",
        blocked: "Slight fatigue in the evening after work.",
        changeTomorrow: "Do the 45-minute deep focus block early morning at 7:30 AM before emails."
      }
    ],
    achievements: [
      {
        id: "ach_1",
        title: "First Step",
        description: "Completed your first pivotal roadmap milestone.",
        icon: "target",
        unlocked: true,
        unlockedDate: formatDate(-10),
        progress: 100
      },
      {
        id: "ach_2",
        title: "Momentum",
        description: "Maintained consistent high-velocity progress across 14 consecutive days.",
        icon: "flame",
        unlocked: true,
        unlockedDate: formatDate(-2),
        progress: 100
      },
      {
        id: "ach_3",
        title: "Path Builder",
        description: "Architected a complete end-to-end future roadmap from NOW to FUTURE.",
        icon: "branch",
        unlocked: true,
        unlockedDate: formatDate(-28),
        progress: 100
      },
      {
        id: "ach_4",
        title: "Deep Work",
        description: "Completed 20 focused deep work sessions without interruption.",
        icon: "zap",
        unlocked: false,
        unlockedDate: null,
        progress: 75, // 15 / 20
        counterText: "15 / 20 sessions"
      },
      {
        id: "ach_5",
        title: "Comeback",
        description: "Re-engaged and closed a milestone after encountering real-world delays.",
        icon: "activity",
        unlocked: false,
        unlockedDate: null,
        progress: 40,
        counterText: "2 / 5 recovery sprints"
      },
      {
        id: "ach_6",
        title: "Ripple Navigator",
        description: "Used Time Ripple simulations to proactively prevent deadline compression.",
        icon: "ripple",
        unlocked: true,
        unlockedDate: formatDate(-4),
        progress: 100
      }
    ],
    activityLog: [
      // 28 days of simulated activity for the heatmap (0 to 4 commits/hours)
      { date: formatDate(-27), intensity: 2, hours: 1.2 },
      { date: formatDate(-26), intensity: 3, hours: 2.0 },
      { date: formatDate(-25), intensity: 1, hours: 0.5 },
      { date: formatDate(-24), intensity: 0, hours: 0 },
      { date: formatDate(-23), intensity: 2, hours: 1.5 },
      { date: formatDate(-22), intensity: 4, hours: 2.8 },
      { date: formatDate(-21), intensity: 3, hours: 2.2 },
      { date: formatDate(-20), intensity: 2, hours: 1.0 },
      { date: formatDate(-19), intensity: 1, hours: 0.7 },
      { date: formatDate(-18), intensity: 3, hours: 2.1 },
      { date: formatDate(-17), intensity: 4, hours: 3.0 },
      { date: formatDate(-16), intensity: 2, hours: 1.4 },
      { date: formatDate(-15), intensity: 3, hours: 2.0 },
      { date: formatDate(-14), intensity: 2, hours: 1.5 },
      { date: formatDate(-13), intensity: 3, hours: 2.0 },
      { date: formatDate(-12), intensity: 4, hours: 2.5 },
      { date: formatDate(-11), intensity: 3, hours: 1.8 },
      { date: formatDate(-10), intensity: 4, hours: 3.2 },
      { date: formatDate(-9), intensity: 2, hours: 1.2 },
      { date: formatDate(-8), intensity: 3, hours: 2.0 },
      { date: formatDate(-7), intensity: 4, hours: 2.6 },
      { date: formatDate(-6), intensity: 2, hours: 1.1 },
      { date: formatDate(-5), intensity: 3, hours: 2.0 },
      { date: formatDate(-4), intensity: 4, hours: 2.7 },
      { date: formatDate(-3), intensity: 3, hours: 2.1 },
      { date: formatDate(-2), intensity: 2, hours: 1.5 },
      { date: formatDate(-1), intensity: 4, hours: 2.8 },
      { date: formatDate(0), intensity: 3, hours: 2.0 }
    ],
    simulationSettings: {
      dailyMinutes: 60,
      irregularityFactor: 0.35,
      accelerationBonus: 1.45,
      activeScenario: null // null or what-if scenario object
    }
  };
}
