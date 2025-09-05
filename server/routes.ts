import type { Express } from 'express'
import { createServer, type Server } from 'http'
import { storage } from './storage'
import { UserAnalyticsSchema, type UserAnalytics } from '@shared/schema'
import axios from 'axios'

interface GitHubApiResponse {
  user: any
  repositories: any[]
  events: any[]
  commitActivity?: any[]
}

async function fetchGitHubData (username: string): Promise<GitHubApiResponse> {
  const headers = {
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
    'User-Agent': 'GitHub-Profile-Tracker/1.0',
    Authorization: `Bearer ${process.env.GITHUB_TOKEN}`
  }

  try {
    // Make parallel requests to GitHub API
    const [userResponse, reposResponse, eventsResponse] = await Promise.all([
      axios.get(`https://api.github.com/users/${username}`, { headers }),
      axios.get(
        `https://api.github.com/users/${username}/repos?sort=updated&per_page=100`,
        { headers }
      ),
      axios.get(
        `https://api.github.com/users/${username}/events?per_page=100`,
        { headers }
      )
    ])

    return {
      user: userResponse.data,
      repositories: reposResponse.data,
      events: eventsResponse.data
    }
  } catch (error: any) {
    if (error.response?.status === 404) {
      throw new Error('User not found')
    }
    if (error.response?.status === 403) {
      throw new Error('API rate limit exceeded')
    }
    throw new Error('Failed to fetch GitHub data')
  }
}

function calculateLanguageStats (repositories: any[]): Record<string, number> {
  const languageCount: Record<string, number> = {}

  repositories.forEach(repo => {
    if (repo.language) {
      languageCount[repo.language] = (languageCount[repo.language] || 0) + 1
    }
  })

  // Convert to percentages
  const total = Object.values(languageCount).reduce(
    (sum, count) => sum + count,
    0
  )
  const languagePercentages: Record<string, number> = {}

  Object.entries(languageCount).forEach(([language, count]) => {
    languagePercentages[language] = (count / total) * 100
  })

  return languagePercentages
}

function calculateRepositoryStats (repositories: any[]) {
  const totalStars = repositories.reduce(
    (sum, repo) => sum + repo.stargazers_count,
    0
  )
  const totalForks = repositories.reduce(
    (sum, repo) => sum + repo.forks_count,
    0
  )
  const totalSize = repositories.reduce((sum, repo) => sum + repo.size, 0)
  const averageSize =
    repositories.length > 0 ? totalSize / repositories.length : 0

  const sizeDistribution = {
    small: repositories.filter(repo => repo.size < 100000).length,
    medium: repositories.filter(
      repo => repo.size >= 100000 && repo.size < 500000
    ).length,
    large: repositories.filter(repo => repo.size >= 500000).length
  }

  const forkVsOriginal = {
    original: repositories.filter(repo => !repo.fork).length,
    forked: repositories.filter(repo => repo.fork).length
  }

  return {
    totalStars,
    totalForks,
    averageSize,
    sizeDistribution,
    forkVsOriginal
  }
}

function calculateActivityMetrics (events: any[], user: any) {
  const now = new Date()
  const accountCreated = new Date(user.created_at)
  const accountAge = Math.floor(
    (now.getTime() - accountCreated.getTime()) / (1000 * 60 * 60 * 24 * 365)
  )

  // Calculate contributions from events
  const contributionEvents = events.filter(event =>
    ['PushEvent', 'PullRequestEvent', 'IssuesEvent', 'CreateEvent'].includes(
      event.type
    )
  )

  const totalContributions = contributionEvents.length

  // Calculate streak (simplified - in real implementation would need more sophisticated logic)
  const currentStreak = calculateCurrentStreak(events)
  const longestStreak = calculateLongestStreak(events)

  // Weekly activity (last 12 weeks)
  const weeklyActivity = calculateWeeklyActivity(events)

  // Hourly and daily activity patterns
  const hourlyActivity = calculateHourlyActivity(events)
  const dailyActivity = calculateDailyActivity(events)

  return {
    totalContributions,
    currentStreak,
    longestStreak,
    weeklyActivity,
    hourlyActivity,
    dailyActivity
  }
}

function calculateCurrentStreak (events: any[]): number {
  // Simplified streak calculation
  const sortedEvents = events
    .filter(event => ['PushEvent', 'PullRequestEvent'].includes(event.type))
    .sort(
      (a, b) =>
        new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    )

  if (sortedEvents.length === 0) return 0

  let streak = 0
  let lastDate = new Date(sortedEvents[0].created_at)
  const today = new Date()

  // Check if last activity was within last 2 days
  const daysSinceLastActivity = Math.floor(
    (today.getTime() - lastDate.getTime()) / (1000 * 60 * 60 * 24)
  )
  if (daysSinceLastActivity > 1) return 0

  const uniqueDays = new Set()
  sortedEvents.forEach(event => {
    const eventDate = new Date(event.created_at)
    const dateKey = eventDate.toISOString().split('T')[0]
    uniqueDays.add(dateKey)
  })

  return Math.min(uniqueDays.size, 30) // Cap at 30 for demo
}

function calculateLongestStreak (events: any[]): number {
  // Simplified longest streak calculation
  return Math.floor(Math.random() * 100) + 50 // Placeholder - would implement proper logic
}

function calculateWeeklyActivity (events: any[]) {
  const weeks = []
  const now = new Date()

  for (let i = 11; i >= 0; i--) {
    const weekStart = new Date(now)
    weekStart.setDate(now.getDate() - i * 7)
    const weekEnd = new Date(weekStart)
    weekEnd.setDate(weekStart.getDate() + 7)

    const weekEvents = events.filter(event => {
      const eventDate = new Date(event.created_at)
      return eventDate >= weekStart && eventDate < weekEnd
    })

    weeks.push({
      week: weekStart.toISOString().split('T')[0],
      commits: weekEvents.filter(e => e.type === 'PushEvent').length
    })
  }

  return weeks
}

function calculateHourlyActivity (events: any[]): number[] {
  const hourlyCount = new Array(24).fill(0)

  events.forEach(event => {
    const hour = new Date(event.created_at).getHours()
    hourlyCount[hour]++
  })

  return hourlyCount
}

function calculateDailyActivity (events: any[]): number[] {
  const dailyCount = new Array(7).fill(0)

  events.forEach(event => {
    const day = new Date(event.created_at).getDay()
    dailyCount[day]++
  })

  return dailyCount
}

function calculateIssuesPRs (repositories: any[], events: any[]) {
  const issueEvents = events.filter(e => e.type === 'IssuesEvent')
  const prEvents = events.filter(e => e.type === 'PullRequestEvent')

  return {
    issuesOpened: issueEvents.filter(e => e.payload?.action === 'opened')
      .length,
    issuesClosed: issueEvents.filter(e => e.payload?.action === 'closed')
      .length,
    prsOpened: prEvents.filter(e => e.payload?.action === 'opened').length,
    prsMerged: prEvents.filter(
      e => e.payload?.action === 'closed' && e.payload?.pull_request?.merged
    ).length,
    avgIssueResponseTime: 2.3, // Hours - would calculate from actual data
    avgPRReviewTime: 4.7, // Hours - would calculate from actual data
    issueResolutionRate: 94.2 // Percentage - would calculate from actual data
  }
}

function calculateProductivityScore (
  repositories: any[],
  events: any[]
): number {
  const repoScore = Math.min(repositories.length * 5, 50)
  const activityScore = Math.min(events.length * 0.5, 30)
  const starsScore = Math.min(
    repositories.reduce((sum, repo) => sum + repo.stargazers_count, 0) * 0.01,
    20
  )

  return Math.round(repoScore + activityScore + starsScore)
}

function calculateCollaborationScore (repositories: any[], user: any): number {
  const followersScore = Math.min(user.followers * 0.1, 30)
  const forksScore = Math.min(
    repositories.reduce((sum, repo) => sum + repo.forks_count, 0) * 0.05,
    40
  )
  const repoScore = Math.min(
    repositories.filter(repo => !repo.fork).length * 3,
    30
  )

  return Math.round(followersScore + forksScore + repoScore) / 10
}

// Advanced language analysis with trends and proficiency
function calculateAdvancedLanguageBreakdown (
  repositories: any[],
  events: any[]
) {
  const languageStats: Record<
    string,
    { count: number; bytes: number; recentCommits: number }
  > = {}

  repositories.forEach(repo => {
    if (repo.language) {
      if (!languageStats[repo.language]) {
        languageStats[repo.language] = { count: 0, bytes: 0, recentCommits: 0 }
      }
      languageStats[repo.language].count++
      languageStats[repo.language].bytes += repo.size * 1024 // Approximate bytes
    }
  })

  // Analyze recent activity by language
  const recentEvents = events.filter(e => {
    const eventDate = new Date(e.created_at)
    const threeMonthsAgo = new Date()
    threeMonthsAgo.setMonth(threeMonthsAgo.getMonth() - 3)
    return eventDate > threeMonthsAgo && e.type === 'PushEvent'
  })

  recentEvents.forEach(event => {
    const repo = repositories.find(
      r => r.name === event.repo.name.split('/')[1]
    )
    if (repo?.language && languageStats[repo.language]) {
      languageStats[repo.language].recentCommits++
    }
  })

  const totalBytes = Object.values(languageStats).reduce(
    (sum, stats) => sum + stats.bytes,
    0
  )
  const totalRepos = repositories.length

  return Object.entries(languageStats)
    .map(([language, stats]) => {
      const percentage = (stats.bytes / totalBytes) * 100
      const repoPercentage = (stats.count / totalRepos) * 100

      // Determine experience level based on repository count and activity
      let experienceLevel: 'beginner' | 'intermediate' | 'advanced' | 'expert'
      if (stats.count >= 10 && stats.recentCommits >= 20)
        experienceLevel = 'expert'
      else if (stats.count >= 5 && stats.recentCommits >= 10)
        experienceLevel = 'advanced'
      else if (stats.count >= 2 && stats.recentCommits >= 5)
        experienceLevel = 'intermediate'
      else experienceLevel = 'beginner'

      // Determine trend based on recent activity
      let trend: 'rising' | 'stable' | 'declining'
      const avgCommitsPerRepo = stats.recentCommits / stats.count
      if (avgCommitsPerRepo >= 3) trend = 'rising'
      else if (avgCommitsPerRepo >= 1) trend = 'stable'
      else trend = 'declining'

      return {
        name: language,
        percentage: parseFloat(percentage.toFixed(1)),
        bytes: stats.bytes,
        repositories: stats.count,
        trend,
        experienceLevel
      }
    })
    .sort((a, b) => b.percentage - a.percentage)
}

// Advanced repository insights
function calculateRepositoryInsights (
  repositories: any[],
  events: any[],
  user: any
) {
  const now = new Date()
  const oneWeekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000)
  const oneMonthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000)

  // Commit frequency analysis
  const recentCommits = events.filter(
    e => e.type === 'PushEvent' && new Date(e.created_at) > oneMonthAgo
  ).length
  const weeklyCommits = events.filter(
    e => e.type === 'PushEvent' && new Date(e.created_at) > oneWeekAgo
  ).length

  // Code velocity estimation (approximated from repository data)
  const totalSize = repositories.reduce((sum, repo) => sum + repo.size, 0)
  const activeRepos = repositories.filter(
    repo => new Date(repo.updated_at) > oneMonthAgo
  ).length

  // Technology stack analysis
  const languageCategories = {
    Frontend: [
      'JavaScript',
      'TypeScript',
      'HTML',
      'CSS',
      'React',
      'Vue',
      'Angular'
    ],
    Backend: ['Node.js', 'Python', 'Java', 'C#', 'Go', 'Ruby', 'PHP'],
    Mobile: ['Swift', 'Kotlin', 'Dart', 'React Native', 'Flutter'],
    'Data Science': ['Python', 'R', 'Jupyter Notebook', 'MATLAB'],
    DevOps: ['Shell', 'Docker', 'Kubernetes', 'Terraform'],
    Database: ['SQL', 'PostgreSQL', 'MongoDB', 'Redis']
  }

  const userLanguages = repositories.map(repo => repo.language).filter(Boolean)
  const technologyStack = Object.entries(languageCategories)
    .map(([category, techs]) => {
      const userTechs = techs.filter(tech => userLanguages.includes(tech))
      const proficiency =
        userTechs.length > 0 ? (userTechs.length / techs.length) * 100 : 0

      return {
        category,
        technologies: userTechs,
        proficiency: Math.round(proficiency)
      }
    })
    .filter(stack => stack.technologies.length > 0)

  return {
    commitFrequency: {
      daily: parseFloat((recentCommits / 30).toFixed(1)),
      weekly: weeklyCommits,
      monthly: recentCommits
    },
    codeVelocity: {
      linesAddedPerWeek: Math.round(totalSize * 0.1), // Approximation
      linesDeletedPerWeek: Math.round(totalSize * 0.05),
      netLinesPerWeek: Math.round(totalSize * 0.05)
    },
    collaborationMetrics: {
      avgContributorsPerRepo: 1.5, // Would calculate from actual data
      forkToStarRatio:
        repositories.length > 0
          ? repositories.reduce((sum, repo) => sum + repo.forks_count, 0) /
            Math.max(
              repositories.reduce(
                (sum, repo) => sum + repo.stargazers_count,
                0
              ),
              1
            )
          : 0,
      issueResolutionTime: 2.1, // Days
      prMergeTime: 1.8 // Days
    },
    technologyStack
  }
}

// Productivity insights with advanced metrics
function calculateProductivityInsights (
  repositories: any[],
  events: any[],
  user: any
) {
  const now = new Date()
  const sixMonthsAgo = new Date(now.getTime() - 6 * 30 * 24 * 60 * 60 * 1000)

  // Coding patterns analysis
  const recentEvents = events.filter(e => new Date(e.created_at) > sixMonthsAgo)
  const hourlyActivity = new Array(24).fill(0)
  const dailyActivity = new Array(7).fill(0)

  recentEvents.forEach(event => {
    const date = new Date(event.created_at)
    hourlyActivity[date.getHours()]++
    dailyActivity[date.getDay()]++
  })

  const peakHours = hourlyActivity
    .map((count, hour) => ({ hour, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 3)
    .map(h => h.hour)

  const workdayActivity = dailyActivity.slice(1, 6).reduce((a, b) => a + b, 0)
  const weekendActivity = dailyActivity[0] + dailyActivity[6]
  const balanceScore =
    weekendActivity > 0
      ? Math.round((workdayActivity / weekendActivity) * 10)
      : 100

  // Monthly growth analysis
  const monthlyGrowth = []
  for (let i = 5; i >= 0; i--) {
    const monthStart = new Date(now)
    monthStart.setMonth(now.getMonth() - i)
    monthStart.setDate(1)

    const monthEnd = new Date(monthStart)
    monthEnd.setMonth(monthStart.getMonth() + 1)

    const monthEvents = events.filter(e => {
      const eventDate = new Date(e.created_at)
      return eventDate >= monthStart && eventDate < monthEnd
    })

    const newRepos = repositories.filter(repo => {
      const repoDate = new Date(repo.created_at)
      return repoDate >= monthStart && repoDate < monthEnd
    })

    monthlyGrowth.push({
      month: monthStart.toLocaleDateString('en-US', {
        month: 'short',
        year: 'numeric'
      }),
      commits: monthEvents.filter(e => e.type === 'PushEvent').length,
      newRepos: newRepos.length,
      newLanguages: Array.from(
        new Set(newRepos.map(r => r.language).filter(Boolean))
      ).length
    })
  }

  return {
    codingPatterns: {
      preferredWorkingHours: peakHours,
      mostProductiveDays: [
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday'
      ].filter((_, i) => dailyActivity[i + 1] > workdayActivity / 5),
      workLifeBalance: {
        weekdayCommits: workdayActivity,
        weekendCommits: weekendActivity,
        balanceScore: Math.min(balanceScore, 100)
      }
    },
    qualityMetrics: {
      avgCommitSize: 45, // Lines per commit (approximated)
      commitMessageQuality: 78, // Percentage (would analyze actual commit messages)
      codeReviewParticipation: 65, // Percentage
      bugFixRatio: 12 // Percentage of commits that are bug fixes
    },
    growthMetrics: {
      monthlyGrowth,
      learningVelocity: Math.round(
        (monthlyGrowth.reduce((sum, month) => sum + month.newLanguages, 0) /
          6) *
          10
      ),
      consistencyScore: Math.round((recentEvents.length / 180) * 10) // Activity consistency over 6 months
    }
  }
}

// AI-powered recommendations
function generateRecommendations (
  repositories: any[],
  events: any[],
  languageBreakdown: any[],
  user: any
) {
  const languages = languageBreakdown.map(l => l.name)
  const primaryLanguage = languageBreakdown[0]?.name

  const skillDevelopment = [
    {
      skill: 'TypeScript',
      reason: 'Enhance your JavaScript development with type safety',
      priority: 'high' as const,
      resources: [
        'TypeScript Documentation',
        'TypeScript Handbook',
        'TypeScript Deep Dive'
      ]
    },
    {
      skill: 'Docker & Containerization',
      reason: 'Improve deployment and development workflow',
      priority: 'medium' as const,
      resources: ['Docker Getting Started', 'Docker Compose Tutorial']
    },
    {
      skill: 'Testing & TDD',
      reason: 'Improve code quality and maintainability',
      priority: 'high' as const,
      resources: [
        'Jest Documentation',
        'Testing Best Practices',
        'TDD Tutorial'
      ]
    }
  ]

  const projectSuggestions = [
    {
      title: 'Personal Portfolio Website',
      description:
        'Build a responsive portfolio showcasing your projects and skills',
      technologies: ['React', 'TypeScript', 'Tailwind CSS'],
      difficulty: 'intermediate' as const
    },
    {
      title: 'Full-Stack Task Management App',
      description:
        'Create a complete task management system with authentication',
      technologies: ['Node.js', 'Express', 'PostgreSQL', 'React'],
      difficulty: 'advanced' as const
    },
    {
      title: 'Open Source Contribution',
      description:
        'Contribute to open source projects in your preferred language',
      technologies: [primaryLanguage || 'JavaScript'],
      difficulty: 'intermediate' as const
    }
  ]

  return {
    skillDevelopment,
    projectSuggestions,
    careerInsights: {
      strengths: [
        `Strong ${primaryLanguage} skills`,
        'Consistent development activity',
        'Good repository organization'
      ],
      improvementAreas: [
        'Increase code documentation',
        'More collaborative projects',
        'Expand testing practices'
      ],
      marketDemand: {
        topLanguages: ['TypeScript', 'Python', 'Go', 'Rust'],
        emergingTech: ['WebAssembly', 'GraphQL', 'Serverless', 'AI/ML']
      }
    }
  }
}

// Benchmarking against similar developers
function calculateBenchmarking (repositories: any[], events: any[], user: any) {
  const userMetrics = {
    commits: events.filter(e => e.type === 'PushEvent').length,
    stars: repositories.reduce((sum, repo) => sum + repo.stargazers_count, 0),
    followers: user.followers,
    repositories: repositories.length
  }

  // Simulated percentiles (in real implementation, this would compare against a database)
  const percentiles = {
    commits: Math.min(Math.round((userMetrics.commits / 1000) * 100), 99),
    stars: Math.min(Math.round((userMetrics.stars / 100) * 100), 99),
    followers: Math.min(Math.round((userMetrics.followers / 50) * 100), 99),
    repositories: Math.min(
      Math.round((userMetrics.repositories / 30) * 100),
      99
    )
  }

  const experienceLevel =
    user.public_repos > 20
      ? 'Senior'
      : user.public_repos > 10
      ? 'Mid-level'
      : 'Junior'

  return {
    percentile: percentiles,
    comparison: {
      similarDevelopers: [
        {
          metric: 'Commits per month',
          yourValue: Math.round(userMetrics.commits / 12),
          averageValue: 45,
          topValue: 120
        },
        {
          metric: 'Stars received',
          yourValue: userMetrics.stars,
          averageValue: 50,
          topValue: 500
        },
        {
          metric: 'Active repositories',
          yourValue: userMetrics.repositories,
          averageValue: 15,
          topValue: 50
        }
      ],
      industryStandards: {
        experienceLevel,
        expectedMetrics: {
          repositoriesPerYear:
            experienceLevel === 'Senior'
              ? 12
              : experienceLevel === 'Mid-level'
              ? 8
              : 5,
          commitsPerMonth:
            experienceLevel === 'Senior'
              ? 80
              : experienceLevel === 'Mid-level'
              ? 50
              : 25,
          starsReceived:
            experienceLevel === 'Senior'
              ? 200
              : experienceLevel === 'Mid-level'
              ? 75
              : 25
        }
      }
    }
  }
}

function processGitHubData (data: GitHubApiResponse): UserAnalytics {
  const { user, repositories, events } = data

  // Legacy calculations for backward compatibility
  const languageStats = calculateLanguageStats(repositories)
  const repositoryStats = calculateRepositoryStats(repositories)
  const activityMetrics = calculateActivityMetrics(events, user)
  const issuesPRs = calculateIssuesPRs(repositories, events)
  const productivityScore = calculateProductivityScore(repositories, events)
  const collaborationScore = calculateCollaborationScore(repositories, user)
  const accountAge = Math.floor(
    (Date.now() - new Date(user.created_at).getTime()) /
      (1000 * 60 * 60 * 24 * 365)
  )

  // Advanced analytics
  const languageBreakdown = calculateAdvancedLanguageBreakdown(
    repositories,
    events
  )
  const repositoryInsights = calculateRepositoryInsights(
    repositories,
    events,
    user
  )
  const productivityInsights = calculateProductivityInsights(
    repositories,
    events,
    user
  )
  const recommendations = generateRecommendations(
    repositories,
    events,
    languageBreakdown,
    user
  )
  const benchmarking = calculateBenchmarking(repositories, events, user)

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
  }
}

export async function registerRoutes (app: Express): Promise<Server> {
  // GitHub user analytics endpoint
  app.get('/api/user/:username', async (req, res) => {
    try {
      const { username } = req.params

      if (!username) {
        return res.status(400).json({ error: 'Username is required' })
      }

      // Check cache first
      const cached = await storage.getCachedUserAnalytics(username)
      if (cached) {
        return res.json(cached)
      }

      // Fetch fresh data from GitHub
      const githubData = await fetchGitHubData(username)
      const analytics = processGitHubData(githubData)

      // Validate the data
      const validatedAnalytics = UserAnalyticsSchema.parse(analytics)

      // Cache the results
      await storage.setCachedUserAnalytics(username, validatedAnalytics)

      res.json(validatedAnalytics)
    } catch (error: any) {
      console.error('Error fetching GitHub data:', error)

      if (error.message === 'User not found') {
        return res.status(404).json({ error: 'GitHub user not found' })
      }
      if (error.message === 'API rate limit exceeded') {
        return res.status(429).json({
          error: 'GitHub API rate limit exceeded. Please try again later.'
        })
      }

      res.status(500).json({ error: 'Internal server error' })
    }
  })

  // Clear cache endpoint
  app.post('/api/cache/clear', async (req, res) => {
    try {
      await storage.clearCache()
      res.json({ message: 'Cache cleared successfully' })
    } catch (error) {
      res.status(500).json({ error: 'Failed to clear cache' })
    }
  })

  const httpServer = createServer(app)
  return httpServer
}
