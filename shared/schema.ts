import { z } from "zod";

export const GitHubUserSchema = z.object({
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
  updated_at: z.string(),
});

export const GitHubRepoSchema = z.object({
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
  topics: z.array(z.string()),
});

export const GitHubEventSchema = z.object({
  id: z.string(),
  type: z.string(),
  actor: z.object({
    id: z.number(),
    login: z.string(),
    display_login: z.string().optional(),
    gravatar_id: z.string().nullable(),
    url: z.string(),
    avatar_url: z.string(),
  }),
  repo: z.object({
    id: z.number(),
    name: z.string(),
    url: z.string(),
  }),
  payload: z.any(),
  public: z.boolean(),
  created_at: z.string(),
});

export const GitHubStatsSchema = z.object({
  weeks: z.array(z.object({
    w: z.number(),
    a: z.number(),
    d: z.number(),
    c: z.number(),
  })),
});

// Advanced commit statistics schema
export const GitHubCommitStatsSchema = z.object({
  total: z.number(),
  weeks: z.array(z.object({
    w: z.number(), // Unix timestamp for start of week
    a: z.number(), // Additions
    d: z.number(), // Deletions
    c: z.number(), // Commits
  })),
});

// Language breakdown with detailed metrics
export const LanguageBreakdownSchema = z.object({
  name: z.string(),
  percentage: z.number(),
  bytes: z.number(),
  repositories: z.number(),
  trend: z.enum(['rising', 'stable', 'declining']),
  experienceLevel: z.enum(['beginner', 'intermediate', 'advanced', 'expert']),
});

// Advanced repository insights
export const RepositoryInsightsSchema = z.object({
  commitFrequency: z.object({
    daily: z.number(),
    weekly: z.number(),
    monthly: z.number(),
  }),
  codeVelocity: z.object({
    linesAddedPerWeek: z.number(),
    linesDeletedPerWeek: z.number(),
    netLinesPerWeek: z.number(),
  }),
  collaborationMetrics: z.object({
    avgContributorsPerRepo: z.number(),
    forkToStarRatio: z.number(),
    issueResolutionTime: z.number(),
    prMergeTime: z.number(),
  }),
  technologyStack: z.array(z.object({
    category: z.string(),
    technologies: z.array(z.string()),
    proficiency: z.number(),
  })),
});

// Developer productivity insights
export const ProductivityInsightsSchema = z.object({
  codingPatterns: z.object({
    preferredWorkingHours: z.array(z.number()),
    mostProductiveDays: z.array(z.string()),
    workLifeBalance: z.object({
      weekdayCommits: z.number(),
      weekendCommits: z.number(),
      balanceScore: z.number(),
    }),
  }),
  qualityMetrics: z.object({
    avgCommitSize: z.number(),
    commitMessageQuality: z.number(),
    codeReviewParticipation: z.number(),
    bugFixRatio: z.number(),
  }),
  growthMetrics: z.object({
    monthlyGrowth: z.array(z.object({
      month: z.string(),
      commits: z.number(),
      newRepos: z.number(),
      newLanguages: z.number(),
    })),
    learningVelocity: z.number(),
    consistencyScore: z.number(),
  }),
});

// AI-powered recommendations
export const RecommendationsSchema = z.object({
  skillDevelopment: z.array(z.object({
    skill: z.string(),
    reason: z.string(),
    priority: z.enum(['low', 'medium', 'high']),
    resources: z.array(z.string()),
  })),
  projectSuggestions: z.array(z.object({
    title: z.string(),
    description: z.string(),
    technologies: z.array(z.string()),
    difficulty: z.enum(['beginner', 'intermediate', 'advanced']),
  })),
  careerInsights: z.object({
    strengths: z.array(z.string()),
    improvementAreas: z.array(z.string()),
    marketDemand: z.object({
      topLanguages: z.array(z.string()),
      emergingTech: z.array(z.string()),
    }),
  }),
});

// Benchmarking against similar developers
export const BenchmarkingSchema = z.object({
  percentile: z.object({
    commits: z.number(),
    stars: z.number(),
    followers: z.number(),
    repositories: z.number(),
  }),
  comparison: z.object({
    similarDevelopers: z.array(z.object({
      metric: z.string(),
      yourValue: z.number(),
      averageValue: z.number(),
      topValue: z.number(),
    })),
    industryStandards: z.object({
      experienceLevel: z.string(),
      expectedMetrics: z.record(z.number()),
    }),
  }),
});

export const UserAnalyticsSchema = z.object({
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
      large: z.number(),
    }),
    forkVsOriginal: z.object({
      original: z.number(),
      forked: z.number(),
    }),
  }),
  activityMetrics: z.object({
    totalContributions: z.number(),
    currentStreak: z.number(),
    longestStreak: z.number(),
    weeklyActivity: z.array(z.object({
      week: z.string(),
      commits: z.number(),
    })),
    hourlyActivity: z.array(z.number()),
    dailyActivity: z.array(z.number()),
  }),
  issuesPRs: z.object({
    issuesOpened: z.number(),
    issuesClosed: z.number(),
    prsOpened: z.number(),
    prsMerged: z.number(),
    avgIssueResponseTime: z.number(),
    avgPRReviewTime: z.number(),
    issueResolutionRate: z.number(),
  }),
  productivityScore: z.number(),
  collaborationScore: z.number(),
  accountAge: z.number(),
});

export type GitHubUser = z.infer<typeof GitHubUserSchema>;
export type GitHubRepo = z.infer<typeof GitHubRepoSchema>;
export type GitHubEvent = z.infer<typeof GitHubEventSchema>;
export type GitHubStats = z.infer<typeof GitHubStatsSchema>;
export type GitHubCommitStats = z.infer<typeof GitHubCommitStatsSchema>;
export type LanguageBreakdown = z.infer<typeof LanguageBreakdownSchema>;
export type RepositoryInsights = z.infer<typeof RepositoryInsightsSchema>;
export type ProductivityInsights = z.infer<typeof ProductivityInsightsSchema>;
export type Recommendations = z.infer<typeof RecommendationsSchema>;
export type Benchmarking = z.infer<typeof BenchmarkingSchema>;
export type UserAnalytics = z.infer<typeof UserAnalyticsSchema>;
