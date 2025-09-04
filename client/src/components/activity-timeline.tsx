import { useState } from 'react'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar
} from 'recharts'
import type { GitHubRepo } from '@shared/schema'
import { Calendar, GitFork, Star, Database, Activity } from 'lucide-react'

interface ActivityTimelineProps {
  repositories: GitHubRepo[]
  weeklyActivity: Array<{ week: string; commits: number }>
}

export function ActivityTimeline ({
  repositories,
  weeklyActivity
}: ActivityTimelineProps) {
  const [timeRange, setTimeRange] = useState<'all' | '5years'>('5years')

  const timelineData = repositories
    .map(repo => ({
      year: new Date(repo.created_at).getFullYear(),
      repo: repo.name,
      stars: repo.stargazers_count,
      created_at: repo.created_at
    }))
    .sort((a, b) => a.year - b.year)

  const yearlyStats = timelineData.reduce(
    (acc: Record<number, number>, repo) => {
      acc[repo.year] = (acc[repo.year] || 0) + 1
      return acc
    },
    {}
  )

  // Filter data based on time range
  const currentYear = new Date().getFullYear()
  const filteredChartData = Object.entries(yearlyStats)
    .map(([year, count]) => ({
      year: parseInt(year),
      repositories: count
    }))
    .filter(data => timeRange === 'all' || data.year >= currentYear - 5)
    .sort((a, b) => a.year - b.year)

  const avgReposPerYear =
    repositories.length > 0
      ? (repositories.length / Object.keys(yearlyStats).length).toFixed(1)
      : '0.0'

  const activeRepos = repositories.filter(repo => {
    const lastUpdate = new Date(repo.updated_at)
    const sixMonthsAgo = new Date()
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6)
    return lastUpdate > sixMonthsAgo
  }).length

  const activePercentage =
    repositories.length > 0
      ? ((activeRepos / repositories.length) * 100).toFixed(0)
      : '0'

  const totalSizeMB =
    repositories.reduce((sum, repo) => sum + repo.size, 0) / 1024
  const avgSize =
    repositories.length > 0
      ? (totalSizeMB / repositories.length).toFixed(0)
      : '0'

  const totalStars = repositories.reduce(
    (sum, repo) => sum + repo.stargazers_count,
    0
  )
  const avgStars =
    repositories.length > 0
      ? (totalStars / repositories.length).toFixed(1)
      : '0.0'

  // Custom tooltip for dark theme
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className='bg-gray-900 border border-gray-700 rounded-lg p-3 shadow-xl backdrop-blur-sm'>
          <p className='font-semibold text-gray-200'>Year: {label}</p>
          <p className='text-blue-400'>Repositories: {payload[0].value}</p>
        </div>
      )
    }
    return null
  }

  return (
    <div
      className='bg-gray-900/50 border border-gray-800 rounded-lg p-6 backdrop-blur-sm'
      data-testid='timeline-activity'
    >
      <div className='flex items-center justify-between mb-6'>
        <div className='flex items-center space-x-2'>
          <div className='p-2 bg-purple-900/30 rounded-lg'>
            <Calendar className='w-5 h-5 text-purple-400' />
          </div>
          <h3 className='text-xl font-semibold text-gray-200'>
            Repository Creation Timeline
          </h3>
        </div>
        <div className='flex items-center space-x-2'>
          <button
            className={`px-3 py-1 rounded-md text-sm transition-colors ${
              timeRange === 'all'
                ? 'bg-blue-900/30 text-blue-300 border border-blue-700/50'
                : 'bg-gray-800/50 text-gray-400 hover:bg-gray-800/70 border border-gray-700'
            }`}
            onClick={() => setTimeRange('all')}
            data-testid='button-all-time'
          >
            All Time
          </button>
          <button
            className={`px-3 py-1 rounded-md text-sm transition-colors ${
              timeRange === '5years'
                ? 'bg-blue-900/30 text-blue-300 border border-blue-700/50'
                : 'bg-gray-800/50 text-gray-400 hover:bg-gray-800/70 border border-gray-700'
            }`}
            onClick={() => setTimeRange('5years')}
            data-testid='button-last-5-years'
          >
            Last 5 Years
          </button>
        </div>
      </div>

      {filteredChartData.length > 0 ? (
        <>
          <div className='chart-container bg-gray-800/30 rounded-lg p-4 mb-6 border border-gray-700'>
            <ResponsiveContainer width='100%' height={300}>
              <BarChart data={filteredChartData}>
                <CartesianGrid
                  strokeDasharray='3 3'
                  stroke='#374151'
                  opacity={0.3}
                />
                <XAxis
                  dataKey='year'
                  tick={{ fontSize: 12, fill: '#9CA3AF' }}
                />
                <YAxis tick={{ fontSize: 12, fill: '#9CA3AF' }} />
                <Tooltip content={<CustomTooltip />} />
                <Bar
                  dataKey='repositories'
                  fill='#3B82F6'
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className='grid grid-cols-2 md:grid-cols-4 gap-4'>
            <div
              className='text-center p-4 bg-gray-800/50 rounded-lg border border-gray-700 hover:bg-gray-800/70 transition-all'
              data-testid='metric-repos-per-year'
            >
              <div className='flex justify-center mb-2'>
                <div className='p-2 bg-blue-900/30 rounded-lg'>
                  <GitFork className='w-5 h-5 text-blue-400' />
                </div>
              </div>
              <p className='text-2xl font-bold text-gray-200'>
                {avgReposPerYear}
              </p>
              <p className='text-sm text-gray-400'>Repos per Year</p>
            </div>

            <div
              className='text-center p-4 bg-gray-800/50 rounded-lg border border-gray-700 hover:bg-gray-800/70 transition-all'
              data-testid='metric-active-repos'
            >
              <div className='flex justify-center mb-2'>
                <div className='p-2 bg-emerald-900/30 rounded-lg'>
                  <Activity className='w-5 h-5 text-emerald-400' />
                </div>
              </div>
              <p className='text-2xl font-bold text-gray-200'>
                {activePercentage}%
              </p>
              <p className='text-sm text-gray-400'>Active Repos</p>
            </div>

            <div
              className='text-center p-4 bg-gray-800/50 rounded-lg border border-gray-700 hover:bg-gray-800/70 transition-all'
              data-testid='metric-avg-size'
            >
              <div className='flex justify-center mb-2'>
                <div className='p-2 bg-purple-900/30 rounded-lg'>
                  <Database className='w-5 h-5 text-purple-400' />
                </div>
              </div>
              <p className='text-2xl font-bold text-gray-200'>{avgSize} MB</p>
              <p className='text-sm text-gray-400'>Avg Size</p>
            </div>

            <div
              className='text-center p-4 bg-gray-800/50 rounded-lg border border-gray-700 hover:bg-gray-800/70 transition-all'
              data-testid='metric-avg-stars'
            >
              <div className='flex justify-center mb-2'>
                <div className='p-2 bg-amber-900/30 rounded-lg'>
                  <Star className='w-5 h-5 text-amber-400' />
                </div>
              </div>
              <p className='text-2xl font-bold text-gray-200'>{avgStars}</p>
              <p className='text-sm text-gray-400'>Avg Stars</p>
            </div>
          </div>

          <div className='mt-4 text-xs text-gray-400 text-center'>
            <p>
              Showing {timeRange === 'all' ? 'all time' : 'last 5 years'} data •{' '}
              {repositories.length} total repositories
            </p>
          </div>
        </>
      ) : (
        <div className='chart-container bg-gray-800/30 rounded-lg p-8 flex flex-col items-center justify-center h-64 border border-gray-700'>
          <div className='text-5xl text-gray-500 mb-4'>📊</div>
          <p className='text-gray-400 font-medium'>
            No timeline data available
          </p>
          <p className='text-sm text-gray-500 mt-2 text-center'>
            Repository data will appear here once available
          </p>
        </div>
      )}
    </div>
  )
}
