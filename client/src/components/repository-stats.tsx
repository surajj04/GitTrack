import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts'
import type { GitHubRepo } from '@shared/schema'

interface RepositoryStatsProps {
  repositories: GitHubRepo[]
  stats: {
    totalStars: number
    totalForks: number
    averageSize: number
    sizeDistribution: {
      small: number
      medium: number
      large: number
    }
    forkVsOriginal: {
      original: number
      forked: number
    }
  }
}

export function RepositoryStats ({ repositories, stats }: RepositoryStatsProps) {
  const topRepos = repositories
    .filter(repo => !repo.fork)
    .sort((a, b) => b.stargazers_count - a.stargazers_count)
    .slice(0, 5)

  const chartData = topRepos.map(repo => ({
    name:
      repo.name.length > 12 ? `${repo.name.substring(0, 12)}...` : repo.name,
    fullName: repo.name,
    stars: repo.stargazers_count,
    forks: repo.forks_count
  }))

  // Custom tooltip component
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload
      return (
        <div className='bg-gray-800 border border-gray-700 rounded-lg p-3 shadow-lg'>
          <p className='text-white font-medium'>{data.fullName}</p>
          <p className='text-blue-300'>
            Stars: <span className='text-white'>{data.stars}</span>
          </p>
          <p className='text-purple-300'>
            Forks: <span className='text-white'>{data.forks}</span>
          </p>
        </div>
      )
    }
    return null
  }

  return (
    <div
      className=' border border-gray-700 rounded-xl p-6 shadow-lg'
      data-testid='chart-repository-stats'
    >
      <h3 className='text-xl font-semibold text-white mb-6 flex items-center'>
        <svg
          className='w-5 h-5 mr-2 text-blue-400'
          fill='currentColor'
          viewBox='0 0 20 20'
          xmlns='http://www.w3.org/2000/svg'
        >
          <path
            fillRule='evenodd'
            d='M2 5a2 2 0 012-2h8a2 2 0 012 2v10a2 2 0 002 2H4a2 2 0 01-2-2V5zm3 1h6v4H5V6zm6 6H5v2h6v-2z'
            clipRule='evenodd'
          ></path>
          <path d='M15 7h1a2 2 0 012 2v5.5a1.5 1.5 0 01-3 0V7z'></path>
        </svg>
        Repository Statistics
      </h3>

      {chartData.length > 0 ? (
        <>
          <div className='chart-container bg-gray-800/50 rounded-xl p-4 mb-6 border border-gray-700'>
            <h4 className='text-sm font-medium text-gray-300 mb-4'>
              Top Repositories by Stars
            </h4>
            <ResponsiveContainer width='100%' height={250}>
              <BarChart
                data={chartData}
                margin={{ top: 5, right: 5, left: 5, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray='3 3' stroke='#4B5563' />
                <XAxis
                  dataKey='name'
                  tick={{ fontSize: 12, fill: '#9CA3AF' }}
                  angle={-45}
                  textAnchor='end'
                  height={60}
                />
                <YAxis tick={{ fontSize: 12, fill: '#9CA3AF' }} />
                <Tooltip content={<CustomTooltip />} />
                <Legend
                  wrapperStyle={{
                    fontSize: '12px',
                    color: '#9CA3AF',
                    paddingTop: '10px'
                  }}
                />
                <Bar
                  dataKey='stars'
                  name='Stars'
                  fill='#3B82F6'
                  radius={[4, 4, 0, 0]}
                />
                <Bar
                  dataKey='forks'
                  name='Forks'
                  fill='#8B5CF6'
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className='mb-6'>
            <h4 className='text-sm font-medium text-gray-300 mb-3'>
              Top Repositories
            </h4>
            <div className='space-y-3'>
              {topRepos.map((repo, index) => (
                <div
                  key={repo.id}
                  className='flex items-center justify-between p-3 bg-gray-800/50 rounded-lg border border-gray-700 hover:bg-gray-800/70 transition-colors'
                  data-testid={`repo-${index}`}
                >
                  <div className='flex items-center space-x-3 min-w-0'>
                    <div className='bg-blue-500/10 p-2 rounded-lg'>
                      <svg
                        className='w-4 h-4 text-blue-400'
                        fill='currentColor'
                        viewBox='0 0 20 20'
                        xmlns='http://www.w3.org/2000/svg'
                      >
                        <path
                          fillRule='evenodd'
                          d='M2 5a2 2 0 012-2h8a2 2 0 012 2v10a2 2 0 002 2H4a2 2 0 01-2-2V5zm3 1h6v4H5V6zm6 6H5v2h6v-2z'
                          clipRule='evenodd'
                        ></path>
                        <path d='M15 7h1a2 2 0 012 2v5.5a1.5 1.5 0 01-3 0V7z'></path>
                      </svg>
                    </div>
                    <div className='min-w-0 flex-1'>
                      <p
                        className='font-medium text-white truncate'
                        title={repo.name}
                      >
                        {repo.name}
                      </p>
                      <p
                        className='text-xs text-gray-400 truncate'
                        title={repo.description || 'No description'}
                      >
                        {repo.description ? repo.description : 'No description'}
                      </p>
                    </div>
                  </div>
                  <div className='text-right flex-shrink-0'>
                    <div className='flex items-center space-x-4'>
                      <div className='text-center'>
                        <p className='text-sm font-semibold text-white flex items-center'>
                          <svg
                            className='w-4 h-4 mr-1 text-yellow-400'
                            fill='currentColor'
                            viewBox='0 0 20 20'
                            xmlns='http://www.w3.org/2000/svg'
                          >
                            <path d='M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z'></path>
                          </svg>
                          {repo.stargazers_count >= 1000
                            ? `${(repo.stargazers_count / 1000).toFixed(1)}k`
                            : repo.stargazers_count}
                        </p>
                      </div>
                      <div className='text-center'>
                        <p className='text-sm font-semibold text-white flex items-center'>
                          <svg
                            className='w-4 h-4 mr-1 text-purple-400'
                            fill='currentColor'
                            viewBox='0 0 20 20'
                            xmlns='http://www.w3.org/2000/svg'
                          >
                            <path
                              fillRule='evenodd'
                              d='M12.586 4.586a2 2 0 112.828 2.828l-3 3a2 2 0 01-2.828 0 1 1 0 00-1.414 1.414 4 4 0 005.656 0l3-3a4 4 0 00-5.656-5.656l-1.5 1.5a1 1 0 101.414 1.414l1.5-1.5zm-5 5a2 2 0 012.828 0 1 1 0 101.414-1.414 4 4 0 00-5.656 0l-3 3a4 4 0 105.656 5.656l1.5-1.5a1 1 0 10-1.414-1.414l-1.5 1.5a2 2 0 11-2.828-2.828l3-3z'
                              clipRule='evenodd'
                            ></path>
                          </svg>
                          {repo.forks_count >= 1000
                            ? `${(repo.forks_count / 1000).toFixed(1)}k`
                            : repo.forks_count}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      ) : (
        <div className='chart-container bg-gray-800/50 rounded-xl p-8 flex items-center justify-center border border-gray-700 mb-6'>
          <div className='text-center'>
            <svg
              className='w-12 h-12 text-gray-500 mx-auto mb-4'
              fill='currentColor'
              viewBox='0 0 20 20'
              xmlns='http://www.w3.org/2000/svg'
            >
              <path
                fillRule='evenodd'
                d='M2 5a2 2 0 012-2h8a2 2 0 012 2v10a2 2 0 002 2H4a2 2 0 01-2-2V5zm3 1h6v4H5V6zm6 6H5v2h6v-2z'
                clipRule='evenodd'
              ></path>
              <path d='M15 7h1a2 2 0 012 2v5.5a1.5 1.5 0 01-3 0V7z'></path>
            </svg>
            <p className='text-gray-400'>No repository data available</p>
          </div>
        </div>
      )}

      {/* Stats sections with improved design */}
      <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
        {/* Size Distribution */}
        <div className='bg-gray-800/50 p-4 rounded-xl border border-gray-700'>
          <h4 className='text-sm font-medium text-white mb-4 flex items-center'>
            <svg
              className='w-4 h-4 mr-2 text-blue-400'
              fill='currentColor'
              viewBox='0 0 20 20'
              xmlns='http://www.w3.org/2000/svg'
            >
              <path
                fillRule='evenodd'
                d='M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v3.586L7.707 9.293a1 1 0 00-1.414 1.414l3 3a1 1 0 001.414 0l3-3a1 1 0 00-1.414-1.414L11 10.586V7z'
                clipRule='evenodd'
              ></path>
            </svg>
            Repository Size Distribution
          </h4>
          <div className='space-y-4'>
            {[
              {
                label: 'Large (>500MB)',
                value: stats.sizeDistribution.large,
                color: 'bg-blue-500',
                testId: 'size-large'
              },
              {
                label: 'Medium (100-500MB)',
                value: stats.sizeDistribution.medium,
                color: 'bg-purple-500',
                testId: 'size-medium'
              },
              {
                label: 'Small (<100MB)',
                value: stats.sizeDistribution.small,
                color: 'bg-green-500',
                testId: 'size-small'
              }
            ].map((item, index) => (
              <div key={index} className='space-y-1' data-testid={item.testId}>
                <div className='flex justify-between text-xs'>
                  <span className='text-gray-400'>{item.label}</span>
                  <span className='text-white font-medium'>{item.value}</span>
                </div>
                <div className='w-full bg-gray-700 rounded-full h-2'>
                  <div
                    className={`${item.color} h-2 rounded-full transition-all duration-500`}
                    style={{
                      width: `${
                        repositories.length > 0
                          ? (item.value / repositories.length) * 100
                          : 0
                      }%`
                    }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Repository Types */}
        <div className='bg-gray-800/50 p-4 rounded-xl border border-gray-700'>
          <h4 className='text-sm font-medium text-white mb-4 flex items-center'>
            <svg
              className='w-4 h-4 mr-2 text-purple-400'
              fill='currentColor'
              viewBox='0 0 20 20'
              xmlns='http://www.w3.org/2000/svg'
            >
              <path
                fillRule='evenodd'
                d='M12.316 3.051a1 1 0 01.633 1.265l-4 12a1 1 0 11-1.898-.632l4-12a1 1 0 011.265-.633zM5.707 6.293a1 1 0 010 1.414L3.414 10l2.293 2.293a1 1 0 11-1.414 1.414l-3-3a1 1 0 010-1.414l3-3a1 1 0 011.414 0zm8.586 0a1 1 0 011.414 0l3 3a1 1 0 010 1.414l-3 3a1 1 0 11-1.414-1.414L16.586 10l-2.293-2.293a1 1 0 010-1.414z'
                clipRule='evenodd'
              ></path>
            </svg>
            Repository Types
          </h4>
          <div className='grid grid-cols-2 gap-4'>
            <div
              className='text-center p-4 bg-blue-900/20 rounded-lg border border-blue-800/30'
              data-testid='type-original'
            >
              <div className='text-2xl font-bold text-blue-400'>
                {stats.forkVsOriginal.original}
              </div>
              <div className='text-xs text-blue-300 mt-1'>Original</div>
              <div className='text-xs text-gray-400 mt-1'>
                {repositories.length > 0
                  ? `${(
                      (stats.forkVsOriginal.original / repositories.length) *
                      100
                    ).toFixed(1)}%`
                  : '0%'}
              </div>
            </div>
            <div
              className='text-center p-4 bg-purple-900/20 rounded-lg border border-purple-800/30'
              data-testid='type-forked'
            >
              <div className='text-2xl font-bold text-purple-400'>
                {stats.forkVsOriginal.forked}
              </div>
              <div className='text-xs text-purple-300 mt-1'>Forked</div>
              <div className='text-xs text-gray-400 mt-1'>
                {repositories.length > 0
                  ? `${(
                      (stats.forkVsOriginal.forked / repositories.length) *
                      100
                    ).toFixed(1)}%`
                  : '0%'}
              </div>
            </div>
          </div>
        </div>

        {/* Average Repository Metrics */}
        <div className='bg-gray-800/50 p-4 rounded-xl border border-gray-700 md:col-span-2'>
          <h4 className='text-sm font-medium text-white mb-4 flex items-center'>
            <svg
              className='w-4 h-4 mr-2 text-green-400'
              fill='currentColor'
              viewBox='0 0 20 20'
              xmlns='http://www.w3.org/2000/svg'
            >
              <path
                fillRule='evenodd'
                d='M3 3a1 1 0 000 2v8a2 2 0 002 2h2.586l-1.293 1.293a1 1 0 101.414 1.414L10 15.414l2.293 2.293a1 1 0 001.414-1.414L12.414 15H15a2 2 0 002-2V5a1 1 0 100-2H3zm11.707 4.707a1 1 0 00-1.414-1.414L10 9.586 8.707 8.293a1 1 0 00-1.414 0l-2 2a1 1 0 101.414 1.414L8 10.414l1.293 1.293a1 1 0 001.414 0l4-4z'
                clipRule='evenodd'
              ></path>
            </svg>
            Average Repository Metrics
          </h4>
          <div className='grid grid-cols-1 sm:grid-cols-3 gap-4'>
            {[
              {
                label: 'Stars per repo',
                value: (stats.totalStars / (repositories.length || 1)).toFixed(
                  1
                ),
                testId: 'metric-avg-stars'
              },
              {
                label: 'Size per repo',
                value: `${(stats.averageSize / 1024).toFixed(1)} MB`,
                testId: 'metric-avg-size'
              },
              {
                label: 'Issues per repo',
                value: (
                  repositories.reduce(
                    (sum, repo) => sum + repo.open_issues_count,
                    0
                  ) / (repositories.length || 1)
                ).toFixed(1),
                testId: 'metric-avg-issues'
              }
            ].map((item, index) => (
              <div
                key={index}
                className='text-center p-3 bg-gray-700/30 rounded-lg'
                data-testid={item.testId}
              >
                <div className='text-lg font-bold text-white'>{item.value}</div>
                <div className='text-xs text-gray-400 mt-1'>{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
