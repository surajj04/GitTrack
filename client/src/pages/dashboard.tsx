import { useState } from 'react'
import { useParams } from 'wouter'
import { useQuery } from '@tanstack/react-query'
import { SearchSection } from '@/components/search-section'
import { ProfileCard } from '@/components/profile-card'
import { LanguageChart } from '@/components/language-chart'
import { RepositoryStats } from '@/components/repository-stats'
import { ContributionHeatmap } from '@/components/contribution-heatmap'
import { ActivityTimeline } from '@/components/activity-timeline'
import { CodingPatterns } from '@/components/coding-patterns'
import { AdvancedMetrics } from '@/components/advanced-metrics'
import { DeveloperInsights } from '@/components/developer-insights'
import { ExportAnalytics } from '@/components/export-analytics'
import { LoadingSkeleton } from '@/components/loading-skeleton'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  AlertCircle,
  TrendingUp,
  Brain,
  Target,
  Clock,
  GithubIcon
} from 'lucide-react'
import type { UserAnalytics } from '@shared/schema'

export default function Dashboard () {
  const { username } = useParams()
  const [searchUsername, setSearchUsername] = useState(username || '')

  const {
    data: analytics,
    isLoading,
    error
  } = useQuery<UserAnalytics>({
    queryKey: ['/api/user', searchUsername],
    enabled: !!searchUsername
  })

  const handleSearch = (newUsername: string) => {
    setSearchUsername(newUsername)
  }

  return (
    <div className='min-h-screen bg-background'>
      {/* Header */}
      <header className='border-b border-border bg-card/50 backdrop-blur supports-[backdrop-filter]:bg-card/60'>
        <div className='container mx-auto px-4 py-4'>
          <div className='flex items-center justify-between'>
            <div className='flex items-center space-x-3'>
              <div className='gradient-border'>
                <div className='p-2'>
                  <GithubIcon />
                </div>
              </div>
              <div>
                <h1 className='text-2xl font-bold text-foreground'>GitTrack</h1>
                <p className='text-sm text-muted-foreground'>
                  Advanced Analytics Dashboard
                </p>
              </div>
            </div>
            <div className='flex items-center space-x-4'>
              <button
                className='p-2 rounded-md hover:bg-muted transition-colors'
                data-testid='button-toggle-theme'
              >
                <i className='fas fa-moon text-muted-foreground'></i>
              </button>
              {analytics && <ExportAnalytics analytics={analytics} />}
            </div>
          </div>
        </div>
      </header>

      {/* Search Section */}
      <SearchSection onSearch={handleSearch} initialValue={searchUsername} />

      {/* Main Content */}
      <main className='container mx-auto px-4'>
        {isLoading && <LoadingSkeleton />}

        {error && (
          <div className='max-w-md mx-auto mt-8'>
            <Alert variant='destructive'>
              <AlertCircle className='h-4 w-4' />
              <AlertDescription>
                {error.message || 'An error occurred while fetching user data'}
              </AlertDescription>
            </Alert>
          </div>
        )}

        {analytics && !isLoading && (
          <>
            {/* Profile Overview */}
            <section className='py-8'>
              <div className='grid grid-cols-1 lg:grid-cols-3 gap-8'>
                <div className='lg:col-span-1'>
                  <ProfileCard user={analytics.user} />
                </div>

                <div className='lg:col-span-2'>
                  <div className='grid grid-cols-2 md:grid-cols-4 gap-4 mb-6'>
                    <div
                      className='bg-card border border-border rounded-lg p-4 stat-card'
                      data-testid='card-public-repos'
                    >
                      <div className='flex items-center justify-between'>
                        <div>
                          <p className='text-sm text-muted-foreground'>
                            Public Repos
                          </p>
                          <p className='text-2xl font-bold text-foreground'>
                            {analytics.user.public_repos}
                          </p>
                        </div>
                        <div className='w-8 h-8 bg-chart-1/20 rounded-full flex items-center justify-center'>
                          <i className='fas fa-code-branch text-chart-1'></i>
                        </div>
                      </div>
                    </div>

                    <div
                      className='bg-card border border-border rounded-lg p-4 stat-card'
                      data-testid='card-total-stars'
                    >
                      <div className='flex items-center justify-between'>
                        <div>
                          <p className='text-sm text-muted-foreground'>
                            Total Stars
                          </p>
                          <p className='text-2xl font-bold text-foreground'>
                            {analytics.repositoryStats.totalStars >= 1000
                              ? `${(
                                  analytics.repositoryStats.totalStars / 1000
                                ).toFixed(1)}k`
                              : analytics.repositoryStats.totalStars}
                          </p>
                        </div>
                        <div className='w-8 h-8 bg-chart-2/20 rounded-full flex items-center justify-center'>
                          <i className='fas fa-star text-chart-2'></i>
                        </div>
                      </div>
                    </div>

                    <div
                      className='bg-card border border-border rounded-lg p-4 stat-card'
                      data-testid='card-total-forks'
                    >
                      <div className='flex items-center justify-between'>
                        <div>
                          <p className='text-sm text-muted-foreground'>
                            Total Forks
                          </p>
                          <p className='text-2xl font-bold text-foreground'>
                            {analytics.repositoryStats.totalForks >= 1000
                              ? `${(
                                  analytics.repositoryStats.totalForks / 1000
                                ).toFixed(1)}k`
                              : analytics.repositoryStats.totalForks}
                          </p>
                        </div>
                        <div className='w-8 h-8 bg-chart-3/20 rounded-full flex items-center justify-center'>
                          <i className='fas fa-code-branch text-chart-3'></i>
                        </div>
                      </div>
                    </div>

                    <div
                      className='bg-card border border-border rounded-lg p-4 stat-card'
                      data-testid='card-account-age'
                    >
                      <div className='flex items-center justify-between'>
                        <div>
                          <p className='text-sm text-muted-foreground'>
                            Account Age
                          </p>
                          <p className='text-2xl font-bold text-foreground'>
                            {analytics.accountAge}y
                          </p>
                        </div>
                        <div className='w-8 h-8 bg-chart-4/20 rounded-full flex items-center justify-center'>
                          <i className='fas fa-calendar text-chart-4'></i>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Recent Activity Summary */}
                  <div className='bg-card border border-border rounded-lg p-6'>
                    <h4 className='text-lg font-semibold text-foreground mb-4'>
                      Recent Activity Summary
                    </h4>
                    <div className='space-y-3'>
                      {analytics.events.slice(0, 3).map((event, index) => (
                        <div
                          key={event.id}
                          className='flex items-center space-x-3 p-3 bg-muted/50 rounded-md'
                          data-testid={`activity-item-${index}`}
                        >
                          <div
                            className={`activity-dot ${getActivityLevel(
                              event.type
                            )}`}
                          ></div>
                          <div className='flex-1'>
                            <p className='text-sm text-foreground'>
                              {getEventDescription(event)}
                            </p>
                            <p className='text-xs text-muted-foreground'>
                              {new Date(event.created_at).toLocaleDateString()}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Advanced Analytics Dashboard */}
            <section className='py-8'>
              <Tabs defaultValue='overview' className='w-full'>
                <TabsList className='grid w-full grid-cols-4'>
                  <TabsTrigger
                    value='overview'
                    className='flex items-center space-x-2'
                  >
                    <TrendingUp className='w-4 h-4' />
                    <span>Overview</span>
                  </TabsTrigger>
                  <TabsTrigger
                    value='insights'
                    className='flex items-center space-x-2'
                  >
                    <Brain className='w-4 h-4' />
                    <span>Pro Insights</span>
                  </TabsTrigger>
                  <TabsTrigger
                    value='patterns'
                    className='flex items-center space-x-2'
                  >
                    <Target className='w-4 h-4' />
                    <span>Patterns</span>
                  </TabsTrigger>
                  <TabsTrigger
                    value='timeline'
                    className='flex items-center space-x-2'
                  >
                    <Clock className='w-4 h-4' />
                    <span>Timeline</span>
                  </TabsTrigger>
                </TabsList>

                {/* Overview Tab */}
                <TabsContent value='overview' className='space-y-8 mt-8'>
                  <div className='grid grid-cols-1 xl:grid-cols-2 gap-8'>
                    <LanguageChart languageStats={analytics.languageStats} />
                    <RepositoryStats
                      repositories={analytics.repositories}
                      stats={analytics.repositoryStats}
                    />
                    <ContributionHeatmap
                      activityMetrics={analytics.activityMetrics}
                    />
                    <AdvancedMetrics
                      productivityScore={analytics.productivityScore}
                      collaborationScore={analytics.collaborationScore}
                      issuesPRs={analytics.issuesPRs}
                    />
                  </div>
                </TabsContent>

                {/* Professional Developer Insights Tab */}
                <TabsContent value='insights' className='mt-8'>
                  {analytics.languageBreakdown &&
                  analytics.repositoryInsights &&
                  analytics.productivityInsights &&
                  analytics.recommendations &&
                  analytics.benchmarking ? (
                    <DeveloperInsights
                      languageBreakdown={analytics.languageBreakdown}
                      repositoryInsights={analytics.repositoryInsights}
                      productivityInsights={analytics.productivityInsights}
                      recommendations={analytics.recommendations}
                      benchmarking={analytics.benchmarking}
                    />
                  ) : (
                    <div className='text-center py-12'>
                      <Brain className='w-12 h-12 text-muted-foreground mx-auto mb-4' />
                      <h3 className='text-lg font-semibold mb-2'>
                        Advanced Insights Loading...
                      </h3>
                      <p className='text-muted-foreground'>
                        Analyzing your development patterns and generating
                        personalized recommendations.
                      </p>
                    </div>
                  )}
                </TabsContent>

                {/* Coding Patterns Tab */}
                <TabsContent value='patterns' className='mt-8'>
                  <CodingPatterns
                    hourlyActivity={analytics.activityMetrics.hourlyActivity}
                    dailyActivity={analytics.activityMetrics.dailyActivity}
                  />
                </TabsContent>

                {/* Timeline Tab */}
                <TabsContent value='timeline' className='mt-8'>
                  <ActivityTimeline
                    repositories={analytics.repositories}
                    weeklyActivity={analytics.activityMetrics.weeklyActivity}
                  />
                </TabsContent>
              </Tabs>
            </section>
          </>
        )}
      </main>

      {/* Footer */}
      <footer className='border-t border-border bg-card/50 mt-16'>
        <div className='container mx-auto px-4 py-8'>
          <div className='flex flex-col md:flex-row justify-between items-center'>
            <div className='flex items-center space-x-3 mb-4 md:mb-0'>
              <i className='fab fa-github text-primary'></i>
              <span className='text-sm text-muted-foreground'>
                Powered by GitHub REST API • Data refreshed in real-time
              </span>
            </div>
            <div className='flex items-center space-x-6'>
              <button
                className='text-sm text-muted-foreground hover:text-foreground transition-colors'
                data-testid='button-about'
              >
                About
              </button>
              <button
                className='text-sm text-muted-foreground hover:text-foreground transition-colors'
                data-testid='button-api-docs'
              >
                API Docs
              </button>
              <button
                className='text-sm text-muted-foreground hover:text-foreground transition-colors'
                data-testid='button-report-issue'
              >
                Report Issue
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

function getActivityLevel (eventType: string): string {
  switch (eventType) {
    case 'PushEvent':
    case 'CreateEvent':
      return 'high'
    case 'PullRequestEvent':
    case 'IssuesEvent':
      return 'medium'
    default:
      return 'low'
  }
}

function getEventDescription (event: any): string {
  switch (event.type) {
    case 'PushEvent':
      return `Pushed to ${event.repo.name}`
    case 'CreateEvent':
      return `Created ${event.payload.ref_type} ${event.repo.name}`
    case 'PullRequestEvent':
      return `${event.payload.action} pull request in ${event.repo.name}`
    case 'IssuesEvent':
      return `${event.payload.action} issue in ${event.repo.name}`
    case 'WatchEvent':
      return `Starred ${event.repo.name}`
    case 'ForkEvent':
      return `Forked ${event.repo.name}`
    default:
      return `Activity in ${event.repo.name}`
  }
}
