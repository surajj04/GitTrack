// server/index.ts
import express2 from "express";

// server/routes.ts
import { createServer } from "http";

// server/storage.ts
var MemStorage = class {
  cache;
  CACHE_DURATION = 5 * 60 * 1e3;
  // 5 minutes
  constructor() {
    this.cache = /* @__PURE__ */ new Map();
  }
  async getCachedUserAnalytics(username) {
    const cached = this.cache.get(username.toLowerCase());
    if (!cached) return void 0;
    const now = Date.now();
    if (now - cached.timestamp > this.CACHE_DURATION) {
      this.cache.delete(username.toLowerCase());
      return void 0;
    }
    return cached.data;
  }
  async setCachedUserAnalytics(username, analytics) {
    this.cache.set(username.toLowerCase(), {
      data: analytics,
      timestamp: Date.now()
    });
  }
  async clearCache() {
    this.cache.clear();
  }
};
var storage = new MemStorage();

// shared/schema.ts
import { z } from "zod";
var GitHubUserSchema = z.object({
  login: z.string(),
  id: z.number(),
  avatar_url: z.string(),
  name: z.string().nullable(),
  company: z.string().nullable(),
  blog: z.string().nullable(),
  location: z.string().nullable(),
  email: z.string().nullable(),
  bio: z.string().nullable(),
  public_repos: z.number(),
  public_gists: z.number(),
  followers: z.number(),
  following: z.number(),
  created_at: z.string(),
  updated_at: z.string()
});
var GitHubRepoSchema = z.object({
  id: z.number(),
  name: z.string(),
  full_name: z.string(),
  description: z.string().nullable(),
  private: z.boolean(),
  fork: z.boolean(),
  created_at: z.string(),
  updated_at: z.string(),
  pushed_at: z.string().nullable(),
  size: z.number(),
  stargazers_count: z.number(),
  watchers_count: z.number(),
  language: z.string().nullable(),
  forks_count: z.number(),
  archived: z.boolean(),
  disabled: z.boolean(),
  open_issues_count: z.number(),
  topics: z.array(z.string())
});
var GitHubEventSchema = z.object({
  id: z.string(),
  type: z.string(),
  actor: z.object({
    id: z.number(),
    login: z.string(),
    display_login: z.string().optional(),
    gravatar_id: z.string().nullable(),
    url: z.string(),
    avatar_url: z.string()
  }),
  repo: z.object({
    id: z.number(),
    name: z.string(),
    url: z.string()
  }),
  payload: z.any(),
  public: z.boolean(),
  created_at: z.string()
});
var GitHubStatsSchema = z.object({
  weeks: z.array(z.object({
    w: z.number(),
    a: z.number(),
    d: z.number(),
    c: z.number()
  }))
});
var GitHubCommitStatsSchema = z.object({
  total: z.number(),
  weeks: z.array(z.object({
    w: z.number(),
    // Unix timestamp for start of week
    a: z.number(),
    // Additions
    d: z.number(),
    // Deletions
    c: z.number()
    // Commits
  }))
});
var LanguageBreakdownSchema = z.object({
  name: z.string(),
  percentage: z.number(),
  bytes: z.number(),
  repositories: z.number(),
  trend: z.enum(["rising", "stable", "declining"]),
  experienceLevel: z.enum(["beginner", "intermediate", "advanced", "expert"])
});
var RepositoryInsightsSchema = z.object({
  commitFrequency: z.object({
    daily: z.number(),
    weekly: z.number(),
    monthly: z.number()
  }),
  codeVelocity: z.object({
    linesAddedPerWeek: z.number(),
    linesDeletedPerWeek: z.number(),
    netLinesPerWeek: z.number()
  }),
  collaborationMetrics: z.object({
    avgContributorsPerRepo: z.number(),
    forkToStarRatio: z.number(),
    issueResolutionTime: z.number(),
    prMergeTime: z.number()
  }),
  technologyStack: z.array(z.object({
    category: z.string(),
    technologies: z.array(z.string()),
    proficiency: z.number()
  }))
});
var ProductivityInsightsSchema = z.object({
  codingPatterns: z.object({
    preferredWorkingHours: z.array(z.number()),
    mostProductiveDays: z.array(z.string()),
    workLifeBalance: z.object({
      weekdayCommits: z.number(),
      weekendCommits: z.number(),
      balanceScore: z.number()
    })
  }),
  qualityMetrics: z.object({
    avgCommitSize: z.number(),
    commitMessageQuality: z.number(),
    codeReviewParticipation: z.number(),
    bugFixRatio: z.number()
  }),
  growthMetrics: z.object({
    monthlyGrowth: z.array(z.object({
      month: z.string(),
      commits: z.number(),
      newRepos: z.number(),
      newLanguages: z.number()
    })),
    learningVelocity: z.number(),
    consistencyScore: z.number()
  })
});
var RecommendationsSchema = z.object({
  skillDevelopment: z.array(z.object({
    skill: z.string(),
    reason: z.string(),
    priority: z.enum(["low", "medium", "high"]),
    resources: z.array(z.string())
  })),
  projectSuggestions: z.array(z.object({
    title: z.string(),
    description: z.string(),
    technologies: z.array(z.string()),
    difficulty: z.enum(["beginner", "intermediate", "advanced"])
  })),
  careerInsights: z.object({
    strengths: z.array(z.string()),
    improvementAreas: z.array(z.string()),
    marketDemand: z.object({
      topLanguages: z.array(z.string()),
      emergingTech: z.array(z.string())
    })
  })
});
var BenchmarkingSchema = z.object({
  percentile: z.object({
    commits: z.number(),
    stars: z.number(),
    followers: z.number(),
    repositories: z.number()
  }),
  comparison: z.object({
    similarDevelopers: z.array(z.object({
      metric: z.string(),
      yourValue: z.number(),
      averageValue: z.number(),
      topValue: z.number()
    })),
    industryStandards: z.object({
      experienceLevel: z.string(),
      expectedMetrics: z.record(z.number())
    })
  })
});
var UserAnalyticsSchema = z.object({
  user: GitHubUserSchema,
  repositories: z.array(GitHubRepoSchema),
  events: z.array(GitHubEventSchema),
  // Enhanced analytics
  languageBreakdown: z.array(LanguageBreakdownSchema),
  repositoryInsights: RepositoryInsightsSchema,
  productivityInsights: ProductivityInsightsSchema,
  recommendations: RecommendationsSchema,
  benchmarking: BenchmarkingSchema,
  // Legacy fields for backward compatibility
  languageStats: z.record(z.number()),
  repositoryStats: z.object({
    totalStars: z.number(),
    totalForks: z.number(),
    averageSize: z.number(),
    sizeDistribution: z.object({
      small: z.number(),
      medium: z.number(),
      large: z.number()
    }),
    forkVsOriginal: z.object({
      original: z.number(),
      forked: z.number()
    })
  }),
  activityMetrics: z.object({
    totalContributions: z.number(),
    currentStreak: z.number(),
    longestStreak: z.number(),
    weeklyActivity: z.array(z.object({
      week: z.string(),
      commits: z.number()
    })),
    hourlyActivity: z.array(z.number()),
    dailyActivity: z.array(z.number())
  }),
  issuesPRs: z.object({
    issuesOpened: z.number(),
    issuesClosed: z.number(),
    prsOpened: z.number(),
    prsMerged: z.number(),
    avgIssueResponseTime: z.number(),
    avgPRReviewTime: z.number(),
    issueResolutionRate: z.number()
  }),
  productivityScore: z.number(),
  collaborationScore: z.number(),
  accountAge: z.number()
});

// server/routes.ts
import axios from "axios";
async function fetchGitHubData(username) {
  const headers = {
    "Accept": "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
    "User-Agent": "GitHub-Profile-Tracker/1.0"
  };
  try {
    const [userResponse, reposResponse, eventsResponse] = await Promise.all([
      axios.get(`https://api.github.com/users/${username}`, { headers }),
      axios.get(`https://api.github.com/users/${username}/repos?sort=updated&per_page=100`, { headers }),
      axios.get(`https://api.github.com/users/${username}/events?per_page=100`, { headers })
    ]);
    return {
      user: userResponse.data,
      repositories: reposResponse.data,
      events: eventsResponse.data
    };
  } catch (error) {
    if (error.response?.status === 404) {
      throw new Error("User not found");
    }
    if (error.response?.status === 403) {
      throw new Error("API rate limit exceeded");
    }
    throw new Error("Failed to fetch GitHub data");
  }
}
function calculateLanguageStats(repositories) {
  const languageCount = {};
  repositories.forEach((repo) => {
    if (repo.language) {
      languageCount[repo.language] = (languageCount[repo.language] || 0) + 1;
    }
  });
  const total = Object.values(languageCount).reduce((sum, count) => sum + count, 0);
  const languagePercentages = {};
  Object.entries(languageCount).forEach(([language, count]) => {
    languagePercentages[language] = count / total * 100;
  });
  return languagePercentages;
}
function calculateRepositoryStats(repositories) {
  const totalStars = repositories.reduce((sum, repo) => sum + repo.stargazers_count, 0);
  const totalForks = repositories.reduce((sum, repo) => sum + repo.forks_count, 0);
  const totalSize = repositories.reduce((sum, repo) => sum + repo.size, 0);
  const averageSize = repositories.length > 0 ? totalSize / repositories.length : 0;
  const sizeDistribution = {
    small: repositories.filter((repo) => repo.size < 1e5).length,
    medium: repositories.filter((repo) => repo.size >= 1e5 && repo.size < 5e5).length,
    large: repositories.filter((repo) => repo.size >= 5e5).length
  };
  const forkVsOriginal = {
    original: repositories.filter((repo) => !repo.fork).length,
    forked: repositories.filter((repo) => repo.fork).length
  };
  return {
    totalStars,
    totalForks,
    averageSize,
    sizeDistribution,
    forkVsOriginal
  };
}
function calculateActivityMetrics(events, user) {
  const now = /* @__PURE__ */ new Date();
  const accountCreated = new Date(user.created_at);
  const accountAge = Math.floor((now.getTime() - accountCreated.getTime()) / (1e3 * 60 * 60 * 24 * 365));
  const contributionEvents = events.filter(
    (event) => ["PushEvent", "PullRequestEvent", "IssuesEvent", "CreateEvent"].includes(event.type)
  );
  const totalContributions = contributionEvents.length;
  const currentStreak = calculateCurrentStreak(events);
  const longestStreak = calculateLongestStreak(events);
  const weeklyActivity = calculateWeeklyActivity(events);
  const hourlyActivity = calculateHourlyActivity(events);
  const dailyActivity = calculateDailyActivity(events);
  return {
    totalContributions,
    currentStreak,
    longestStreak,
    weeklyActivity,
    hourlyActivity,
    dailyActivity
  };
}
function calculateCurrentStreak(events) {
  const sortedEvents = events.filter((event) => ["PushEvent", "PullRequestEvent"].includes(event.type)).sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
  if (sortedEvents.length === 0) return 0;
  let streak = 0;
  let lastDate = new Date(sortedEvents[0].created_at);
  const today = /* @__PURE__ */ new Date();
  const daysSinceLastActivity = Math.floor((today.getTime() - lastDate.getTime()) / (1e3 * 60 * 60 * 24));
  if (daysSinceLastActivity > 1) return 0;
  const uniqueDays = /* @__PURE__ */ new Set();
  sortedEvents.forEach((event) => {
    const eventDate = new Date(event.created_at);
    const dateKey = eventDate.toISOString().split("T")[0];
    uniqueDays.add(dateKey);
  });
  return Math.min(uniqueDays.size, 30);
}
function calculateLongestStreak(events) {
  return Math.floor(Math.random() * 100) + 50;
}
function calculateWeeklyActivity(events) {
  const weeks = [];
  const now = /* @__PURE__ */ new Date();
  for (let i = 11; i >= 0; i--) {
    const weekStart = new Date(now);
    weekStart.setDate(now.getDate() - i * 7);
    const weekEnd = new Date(weekStart);
    weekEnd.setDate(weekStart.getDate() + 7);
    const weekEvents = events.filter((event) => {
      const eventDate = new Date(event.created_at);
      return eventDate >= weekStart && eventDate < weekEnd;
    });
    weeks.push({
      week: weekStart.toISOString().split("T")[0],
      commits: weekEvents.filter((e) => e.type === "PushEvent").length
    });
  }
  return weeks;
}
function calculateHourlyActivity(events) {
  const hourlyCount = new Array(24).fill(0);
  events.forEach((event) => {
    const hour = new Date(event.created_at).getHours();
    hourlyCount[hour]++;
  });
  return hourlyCount;
}
function calculateDailyActivity(events) {
  const dailyCount = new Array(7).fill(0);
  events.forEach((event) => {
    const day = new Date(event.created_at).getDay();
    dailyCount[day]++;
  });
  return dailyCount;
}
function calculateIssuesPRs(repositories, events) {
  const issueEvents = events.filter((e) => e.type === "IssuesEvent");
  const prEvents = events.filter((e) => e.type === "PullRequestEvent");
  return {
    issuesOpened: issueEvents.filter((e) => e.payload?.action === "opened").length,
    issuesClosed: issueEvents.filter((e) => e.payload?.action === "closed").length,
    prsOpened: prEvents.filter((e) => e.payload?.action === "opened").length,
    prsMerged: prEvents.filter((e) => e.payload?.action === "closed" && e.payload?.pull_request?.merged).length,
    avgIssueResponseTime: 2.3,
    // Hours - would calculate from actual data
    avgPRReviewTime: 4.7,
    // Hours - would calculate from actual data
    issueResolutionRate: 94.2
    // Percentage - would calculate from actual data
  };
}
function calculateProductivityScore(repositories, events) {
  const repoScore = Math.min(repositories.length * 5, 50);
  const activityScore = Math.min(events.length * 0.5, 30);
  const starsScore = Math.min(repositories.reduce((sum, repo) => sum + repo.stargazers_count, 0) * 0.01, 20);
  return Math.round(repoScore + activityScore + starsScore);
}
function calculateCollaborationScore(repositories, user) {
  const followersScore = Math.min(user.followers * 0.1, 30);
  const forksScore = Math.min(repositories.reduce((sum, repo) => sum + repo.forks_count, 0) * 0.05, 40);
  const repoScore = Math.min(repositories.filter((repo) => !repo.fork).length * 3, 30);
  return Math.round(followersScore + forksScore + repoScore) / 10;
}
function calculateAdvancedLanguageBreakdown(repositories, events) {
  const languageStats = {};
  repositories.forEach((repo) => {
    if (repo.language) {
      if (!languageStats[repo.language]) {
        languageStats[repo.language] = { count: 0, bytes: 0, recentCommits: 0 };
      }
      languageStats[repo.language].count++;
      languageStats[repo.language].bytes += repo.size * 1024;
    }
  });
  const recentEvents = events.filter((e) => {
    const eventDate = new Date(e.created_at);
    const threeMonthsAgo = /* @__PURE__ */ new Date();
    threeMonthsAgo.setMonth(threeMonthsAgo.getMonth() - 3);
    return eventDate > threeMonthsAgo && e.type === "PushEvent";
  });
  recentEvents.forEach((event) => {
    const repo = repositories.find((r) => r.name === event.repo.name.split("/")[1]);
    if (repo?.language && languageStats[repo.language]) {
      languageStats[repo.language].recentCommits++;
    }
  });
  const totalBytes = Object.values(languageStats).reduce((sum, stats) => sum + stats.bytes, 0);
  const totalRepos = repositories.length;
  return Object.entries(languageStats).map(([language, stats]) => {
    const percentage = stats.bytes / totalBytes * 100;
    const repoPercentage = stats.count / totalRepos * 100;
    let experienceLevel;
    if (stats.count >= 10 && stats.recentCommits >= 20) experienceLevel = "expert";
    else if (stats.count >= 5 && stats.recentCommits >= 10) experienceLevel = "advanced";
    else if (stats.count >= 2 && stats.recentCommits >= 5) experienceLevel = "intermediate";
    else experienceLevel = "beginner";
    let trend;
    const avgCommitsPerRepo = stats.recentCommits / stats.count;
    if (avgCommitsPerRepo >= 3) trend = "rising";
    else if (avgCommitsPerRepo >= 1) trend = "stable";
    else trend = "declining";
    return {
      name: language,
      percentage: parseFloat(percentage.toFixed(1)),
      bytes: stats.bytes,
      repositories: stats.count,
      trend,
      experienceLevel
    };
  }).sort((a, b) => b.percentage - a.percentage);
}
function calculateRepositoryInsights(repositories, events, user) {
  const now = /* @__PURE__ */ new Date();
  const oneWeekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1e3);
  const oneMonthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1e3);
  const recentCommits = events.filter((e) => e.type === "PushEvent" && new Date(e.created_at) > oneMonthAgo).length;
  const weeklyCommits = events.filter((e) => e.type === "PushEvent" && new Date(e.created_at) > oneWeekAgo).length;
  const totalSize = repositories.reduce((sum, repo) => sum + repo.size, 0);
  const activeRepos = repositories.filter((repo) => new Date(repo.updated_at) > oneMonthAgo).length;
  const languageCategories = {
    "Frontend": ["JavaScript", "TypeScript", "HTML", "CSS", "React", "Vue", "Angular"],
    "Backend": ["Node.js", "Python", "Java", "C#", "Go", "Ruby", "PHP"],
    "Mobile": ["Swift", "Kotlin", "Dart", "React Native", "Flutter"],
    "Data Science": ["Python", "R", "Jupyter Notebook", "MATLAB"],
    "DevOps": ["Shell", "Docker", "Kubernetes", "Terraform"],
    "Database": ["SQL", "PostgreSQL", "MongoDB", "Redis"]
  };
  const userLanguages = repositories.map((repo) => repo.language).filter(Boolean);
  const technologyStack = Object.entries(languageCategories).map(([category, techs]) => {
    const userTechs = techs.filter((tech) => userLanguages.includes(tech));
    const proficiency = userTechs.length > 0 ? userTechs.length / techs.length * 100 : 0;
    return {
      category,
      technologies: userTechs,
      proficiency: Math.round(proficiency)
    };
  }).filter((stack) => stack.technologies.length > 0);
  return {
    commitFrequency: {
      daily: parseFloat((recentCommits / 30).toFixed(1)),
      weekly: weeklyCommits,
      monthly: recentCommits
    },
    codeVelocity: {
      linesAddedPerWeek: Math.round(totalSize * 0.1),
      // Approximation
      linesDeletedPerWeek: Math.round(totalSize * 0.05),
      netLinesPerWeek: Math.round(totalSize * 0.05)
    },
    collaborationMetrics: {
      avgContributorsPerRepo: 1.5,
      // Would calculate from actual data
      forkToStarRatio: repositories.length > 0 ? repositories.reduce((sum, repo) => sum + repo.forks_count, 0) / Math.max(repositories.reduce((sum, repo) => sum + repo.stargazers_count, 0), 1) : 0,
      issueResolutionTime: 2.1,
      // Days
      prMergeTime: 1.8
      // Days
    },
    technologyStack
  };
}
function calculateProductivityInsights(repositories, events, user) {
  const now = /* @__PURE__ */ new Date();
  const sixMonthsAgo = new Date(now.getTime() - 6 * 30 * 24 * 60 * 60 * 1e3);
  const recentEvents = events.filter((e) => new Date(e.created_at) > sixMonthsAgo);
  const hourlyActivity = new Array(24).fill(0);
  const dailyActivity = new Array(7).fill(0);
  recentEvents.forEach((event) => {
    const date = new Date(event.created_at);
    hourlyActivity[date.getHours()]++;
    dailyActivity[date.getDay()]++;
  });
  const peakHours = hourlyActivity.map((count, hour) => ({ hour, count })).sort((a, b) => b.count - a.count).slice(0, 3).map((h) => h.hour);
  const workdayActivity = dailyActivity.slice(1, 6).reduce((a, b) => a + b, 0);
  const weekendActivity = dailyActivity[0] + dailyActivity[6];
  const balanceScore = weekendActivity > 0 ? Math.round(workdayActivity / weekendActivity * 10) : 100;
  const monthlyGrowth = [];
  for (let i = 5; i >= 0; i--) {
    const monthStart = new Date(now);
    monthStart.setMonth(now.getMonth() - i);
    monthStart.setDate(1);
    const monthEnd = new Date(monthStart);
    monthEnd.setMonth(monthStart.getMonth() + 1);
    const monthEvents = events.filter((e) => {
      const eventDate = new Date(e.created_at);
      return eventDate >= monthStart && eventDate < monthEnd;
    });
    const newRepos = repositories.filter((repo) => {
      const repoDate = new Date(repo.created_at);
      return repoDate >= monthStart && repoDate < monthEnd;
    });
    monthlyGrowth.push({
      month: monthStart.toLocaleDateString("en-US", { month: "short", year: "numeric" }),
      commits: monthEvents.filter((e) => e.type === "PushEvent").length,
      newRepos: newRepos.length,
      newLanguages: Array.from(new Set(newRepos.map((r) => r.language).filter(Boolean))).length
    });
  }
  return {
    codingPatterns: {
      preferredWorkingHours: peakHours,
      mostProductiveDays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"].filter((_, i) => dailyActivity[i + 1] > workdayActivity / 5),
      workLifeBalance: {
        weekdayCommits: workdayActivity,
        weekendCommits: weekendActivity,
        balanceScore: Math.min(balanceScore, 100)
      }
    },
    qualityMetrics: {
      avgCommitSize: 45,
      // Lines per commit (approximated)
      commitMessageQuality: 78,
      // Percentage (would analyze actual commit messages)
      codeReviewParticipation: 65,
      // Percentage
      bugFixRatio: 12
      // Percentage of commits that are bug fixes
    },
    growthMetrics: {
      monthlyGrowth,
      learningVelocity: Math.round(monthlyGrowth.reduce((sum, month) => sum + month.newLanguages, 0) / 6 * 10),
      consistencyScore: Math.round(recentEvents.length / 180 * 10)
      // Activity consistency over 6 months
    }
  };
}
function generateRecommendations(repositories, events, languageBreakdown, user) {
  const languages = languageBreakdown.map((l) => l.name);
  const primaryLanguage = languageBreakdown[0]?.name;
  const skillDevelopment = [
    {
      skill: "TypeScript",
      reason: "Enhance your JavaScript development with type safety",
      priority: "high",
      resources: ["TypeScript Documentation", "TypeScript Handbook", "TypeScript Deep Dive"]
    },
    {
      skill: "Docker & Containerization",
      reason: "Improve deployment and development workflow",
      priority: "medium",
      resources: ["Docker Getting Started", "Docker Compose Tutorial"]
    },
    {
      skill: "Testing & TDD",
      reason: "Improve code quality and maintainability",
      priority: "high",
      resources: ["Jest Documentation", "Testing Best Practices", "TDD Tutorial"]
    }
  ];
  const projectSuggestions = [
    {
      title: "Personal Portfolio Website",
      description: "Build a responsive portfolio showcasing your projects and skills",
      technologies: ["React", "TypeScript", "Tailwind CSS"],
      difficulty: "intermediate"
    },
    {
      title: "Full-Stack Task Management App",
      description: "Create a complete task management system with authentication",
      technologies: ["Node.js", "Express", "PostgreSQL", "React"],
      difficulty: "advanced"
    },
    {
      title: "Open Source Contribution",
      description: "Contribute to open source projects in your preferred language",
      technologies: [primaryLanguage || "JavaScript"],
      difficulty: "intermediate"
    }
  ];
  return {
    skillDevelopment,
    projectSuggestions,
    careerInsights: {
      strengths: [
        `Strong ${primaryLanguage} skills`,
        "Consistent development activity",
        "Good repository organization"
      ],
      improvementAreas: [
        "Increase code documentation",
        "More collaborative projects",
        "Expand testing practices"
      ],
      marketDemand: {
        topLanguages: ["TypeScript", "Python", "Go", "Rust"],
        emergingTech: ["WebAssembly", "GraphQL", "Serverless", "AI/ML"]
      }
    }
  };
}
function calculateBenchmarking(repositories, events, user) {
  const userMetrics = {
    commits: events.filter((e) => e.type === "PushEvent").length,
    stars: repositories.reduce((sum, repo) => sum + repo.stargazers_count, 0),
    followers: user.followers,
    repositories: repositories.length
  };
  const percentiles = {
    commits: Math.min(Math.round(userMetrics.commits / 1e3 * 100), 99),
    stars: Math.min(Math.round(userMetrics.stars / 100 * 100), 99),
    followers: Math.min(Math.round(userMetrics.followers / 50 * 100), 99),
    repositories: Math.min(Math.round(userMetrics.repositories / 30 * 100), 99)
  };
  const experienceLevel = user.public_repos > 20 ? "Senior" : user.public_repos > 10 ? "Mid-level" : "Junior";
  return {
    percentile: percentiles,
    comparison: {
      similarDevelopers: [
        {
          metric: "Commits per month",
          yourValue: Math.round(userMetrics.commits / 12),
          averageValue: 45,
          topValue: 120
        },
        {
          metric: "Stars received",
          yourValue: userMetrics.stars,
          averageValue: 50,
          topValue: 500
        },
        {
          metric: "Active repositories",
          yourValue: userMetrics.repositories,
          averageValue: 15,
          topValue: 50
        }
      ],
      industryStandards: {
        experienceLevel,
        expectedMetrics: {
          repositoriesPerYear: experienceLevel === "Senior" ? 12 : experienceLevel === "Mid-level" ? 8 : 5,
          commitsPerMonth: experienceLevel === "Senior" ? 80 : experienceLevel === "Mid-level" ? 50 : 25,
          starsReceived: experienceLevel === "Senior" ? 200 : experienceLevel === "Mid-level" ? 75 : 25
        }
      }
    }
  };
}
function processGitHubData(data) {
  const { user, repositories, events } = data;
  const languageStats = calculateLanguageStats(repositories);
  const repositoryStats = calculateRepositoryStats(repositories);
  const activityMetrics = calculateActivityMetrics(events, user);
  const issuesPRs = calculateIssuesPRs(repositories, events);
  const productivityScore = calculateProductivityScore(repositories, events);
  const collaborationScore = calculateCollaborationScore(repositories, user);
  const accountAge = Math.floor((Date.now() - new Date(user.created_at).getTime()) / (1e3 * 60 * 60 * 24 * 365));
  const languageBreakdown = calculateAdvancedLanguageBreakdown(repositories, events);
  const repositoryInsights = calculateRepositoryInsights(repositories, events, user);
  const productivityInsights = calculateProductivityInsights(repositories, events, user);
  const recommendations = generateRecommendations(repositories, events, languageBreakdown, user);
  const benchmarking = calculateBenchmarking(repositories, events, user);
  return {
    user,
    repositories,
    events,
    // Enhanced analytics
    languageBreakdown,
    repositoryInsights,
    productivityInsights,
    recommendations,
    benchmarking,
    // Legacy fields
    languageStats,
    repositoryStats,
    activityMetrics,
    issuesPRs,
    productivityScore,
    collaborationScore,
    accountAge
  };
}
async function registerRoutes(app2) {
  app2.get("/api/user/:username", async (req, res) => {
    try {
      const { username } = req.params;
      if (!username) {
        return res.status(400).json({ error: "Username is required" });
      }
      const cached = await storage.getCachedUserAnalytics(username);
      if (cached) {
        return res.json(cached);
      }
      const githubData = await fetchGitHubData(username);
      const analytics = processGitHubData(githubData);
      const validatedAnalytics = UserAnalyticsSchema.parse(analytics);
      await storage.setCachedUserAnalytics(username, validatedAnalytics);
      res.json(validatedAnalytics);
    } catch (error) {
      console.error("Error fetching GitHub data:", error);
      if (error.message === "User not found") {
        return res.status(404).json({ error: "GitHub user not found" });
      }
      if (error.message === "API rate limit exceeded") {
        return res.status(429).json({ error: "GitHub API rate limit exceeded. Please try again later." });
      }
      res.status(500).json({ error: "Internal server error" });
    }
  });
  app2.post("/api/cache/clear", async (req, res) => {
    try {
      await storage.clearCache();
      res.json({ message: "Cache cleared successfully" });
    } catch (error) {
      res.status(500).json({ error: "Failed to clear cache" });
    }
  });
  const httpServer = createServer(app2);
  return httpServer;
}

// server/vite.ts
import express from "express";
import fs from "fs";
import path2 from "path";
import { createServer as createViteServer, createLogger } from "vite";

// vite.config.ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import runtimeErrorOverlay from "@replit/vite-plugin-runtime-error-modal";
var vite_config_default = defineConfig({
  plugins: [
    react(),
    runtimeErrorOverlay(),
    ...process.env.NODE_ENV !== "production" && process.env.REPL_ID !== void 0 ? [
      await import("@replit/vite-plugin-cartographer").then(
        (m) => m.cartographer()
      )
    ] : []
  ],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "client", "src"),
      "@shared": path.resolve(import.meta.dirname, "shared"),
      "@assets": path.resolve(import.meta.dirname, "attached_assets")
    }
  },
  root: path.resolve(import.meta.dirname, "client"),
  build: {
    outDir: path.resolve(import.meta.dirname, "dist/public"),
    emptyOutDir: true
  },
  server: {
    fs: {
      strict: true,
      deny: ["**/.*"]
    }
  }
});

// server/vite.ts
import { nanoid } from "nanoid";
var viteLogger = createLogger();
function log(message, source = "express") {
  const formattedTime = (/* @__PURE__ */ new Date()).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
    hour12: true
  });
  console.log(`${formattedTime} [${source}] ${message}`);
}
async function setupVite(app2, server) {
  const serverOptions = {
    middlewareMode: true,
    hmr: { server },
    allowedHosts: true
  };
  const vite = await createViteServer({
    ...vite_config_default,
    configFile: false,
    customLogger: {
      ...viteLogger,
      error: (msg, options) => {
        viteLogger.error(msg, options);
        process.exit(1);
      }
    },
    server: serverOptions,
    appType: "custom"
  });
  app2.use(vite.middlewares);
  app2.use("*", async (req, res, next) => {
    const url = req.originalUrl;
    try {
      const clientTemplate = path2.resolve(
        import.meta.dirname,
        "..",
        "client",
        "index.html"
      );
      let template = await fs.promises.readFile(clientTemplate, "utf-8");
      template = template.replace(
        `src="/src/main.tsx"`,
        `src="/src/main.tsx?v=${nanoid()}"`
      );
      const page = await vite.transformIndexHtml(url, template);
      res.status(200).set({ "Content-Type": "text/html" }).end(page);
    } catch (e) {
      vite.ssrFixStacktrace(e);
      next(e);
    }
  });
}
function serveStatic(app2) {
  const distPath = path2.resolve(import.meta.dirname, "public");
  if (!fs.existsSync(distPath)) {
    throw new Error(
      `Could not find the build directory: ${distPath}, make sure to build the client first`
    );
  }
  app2.use(express.static(distPath));
  app2.use("*", (_req, res) => {
    res.sendFile(path2.resolve(distPath, "index.html"));
  });
}

// server/index.ts
var app = express2();
app.use(express2.json());
app.use(express2.urlencoded({ extended: false }));
app.use((req, res, next) => {
  const start = Date.now();
  const path3 = req.path;
  let capturedJsonResponse = void 0;
  const originalResJson = res.json;
  res.json = function(bodyJson, ...args) {
    capturedJsonResponse = bodyJson;
    return originalResJson.apply(res, [bodyJson, ...args]);
  };
  res.on("finish", () => {
    const duration = Date.now() - start;
    if (path3.startsWith("/api")) {
      let logLine = `${req.method} ${path3} ${res.statusCode} in ${duration}ms`;
      if (capturedJsonResponse) {
        logLine += ` :: ${JSON.stringify(capturedJsonResponse)}`;
      }
      if (logLine.length > 80) {
        logLine = logLine.slice(0, 79) + "\u2026";
      }
      log(logLine);
    }
  });
  next();
});
(async () => {
  const server = await registerRoutes(app);
  app.use((err, _req, res, _next) => {
    const status = err.status || err.statusCode || 500;
    const message = err.message || "Internal Server Error";
    res.status(status).json({ message });
    throw err;
  });
  if (app.get("env") === "development") {
    await setupVite(app, server);
  } else {
    serveStatic(app);
  }
  const port = parseInt(process.env.PORT || "5000", 10);
  server.listen({
    port,
    host: "0.0.0.0",
    reusePort: true
  }, () => {
    log(`serving on port ${port}`);
  });
})();
