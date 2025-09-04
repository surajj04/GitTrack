interface AdvancedMetricsProps {
  productivityScore: number
  collaborationScore: number
  issuesPRs: {
    issuesOpened: number
    issuesClosed: number
    prsOpened: number
    prsMerged: number
    avgIssueResponseTime: number
    avgPRReviewTime: number
    issueResolutionRate: number
  }
}

export function AdvancedMetrics ({
  productivityScore,
  collaborationScore,
  issuesPRs
}: AdvancedMetricsProps) {
  const documentationCoverage = Math.floor(Math.random() * 30) + 70 // Simulated
  const testCoverage = Math.floor(Math.random() * 40) + 60 // Simulated
  const codeComplexity = Math.floor(Math.random() * 50) + 20 // Simulated

  return (
    <div
      className='bg-gray-900 border border-gray-700 rounded-xl p-6 shadow-lg'
      data-testid='metrics-advanced'
    >
      <h3 className='text-xl font-semibold text-white mb-6'>
        Advanced Metrics
      </h3>

      <div className='space-y-6'>
        {/* Productivity Score */}
        <div>
          <div className='flex justify-between items-center mb-3'>
            <h4 className='text-sm font-medium text-gray-300'>
              Productivity Score
            </h4>
            <span className='text-sm text-gray-400'>
              {productivityScore}/100
            </span>
          </div>
          <div className='relative'>
            <div className='w-full bg-gray-800 rounded-full h-2.5'>
              <div
                className='bg-gradient-to-r from-blue-500 to-purple-500 h-2.5 rounded-full transition-all duration-500 shadow-lg'
                style={{ width: `${productivityScore}%` }}
                data-testid='bar-productivity-score'
              ></div>
            </div>
          </div>
        </div>

        {/* Code Quality Indicators */}
        <div className='bg-gray-800/50 p-4 rounded-lg border border-gray-700'>
          <h4 className='text-sm font-medium text-gray-300 mb-4'>
            Code Quality Indicators
          </h4>
          <div className='space-y-4'>
            <div
              className='flex justify-between items-center'
              data-testid='quality-documentation'
            >
              <span className='text-sm text-gray-400'>
                Documentation Coverage
              </span>
              <div className='flex items-center space-x-3'>
                <div className='w-20 bg-gray-700 rounded-full h-2'>
                  <div
                    className='bg-blue-500 h-2 rounded-full transition-all duration-300 shadow-md'
                    style={{ width: `${documentationCoverage}%` }}
                  ></div>
                </div>
                <span className='text-sm text-white font-medium w-10'>
                  {documentationCoverage}%
                </span>
              </div>
            </div>
            <div
              className='flex justify-between items-center'
              data-testid='quality-test-coverage'
            >
              <span className='text-sm text-gray-400'>Test Coverage</span>
              <div className='flex items-center space-x-3'>
                <div className='w-20 bg-gray-700 rounded-full h-2'>
                  <div
                    className='bg-purple-500 h-2 rounded-full transition-all duration-300 shadow-md'
                    style={{ width: `${testCoverage}%` }}
                  ></div>
                </div>
                <span className='text-sm text-white font-medium w-10'>
                  {testCoverage}%
                </span>
              </div>
            </div>
            <div
              className='flex justify-between items-center'
              data-testid='quality-complexity'
            >
              <span className='text-sm text-gray-400'>Code Complexity</span>
              <div className='flex items-center space-x-3'>
                <div className='w-20 bg-gray-700 rounded-full h-2'>
                  <div
                    className='bg-amber-500 h-2 rounded-full transition-all duration-300 shadow-md'
                    style={{ width: `${codeComplexity}%` }}
                  ></div>
                </div>
                <span className='text-sm font-medium w-16 text-right'>
                  <span
                    className={
                      codeComplexity < 40
                        ? 'text-green-400'
                        : codeComplexity < 70
                        ? 'text-amber-400'
                        : 'text-red-400'
                    }
                  >
                    {codeComplexity < 40
                      ? 'Low'
                      : codeComplexity < 70
                      ? 'Medium'
                      : 'High'}
                  </span>
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Collaboration Score */}
        <div className='bg-gradient-to-br from-blue-900/30 to-purple-900/30 p-5 rounded-lg border border-blue-700/30'>
          <h4 className='text-sm font-medium text-gray-300 mb-2'>
            Collaboration Score
          </h4>
          <div className='text-center'>
            <div
              className='text-4xl font-bold text-white mb-1'
              data-testid='text-collaboration-score'
            >
              {collaborationScore.toFixed(1)}
            </div>
            <div className='text-xs text-gray-400'>
              Based on contributions, reviews, and community engagement
            </div>
          </div>
        </div>

        {/* Issues & Pull Requests */}
        <div className='bg-gray-800/50 p-4 rounded-lg border border-gray-700'>
          <h4 className='text-sm font-medium text-gray-300 mb-4'>
            Issues & Pull Requests
          </h4>
          <div className='space-y-5'>
            {/* Issue Activity */}
            <div>
              <div className='flex items-center justify-between mb-3'>
                <h5 className='text-xs font-medium text-gray-400'>
                  Issue Activity
                </h5>
                <div className='text-xs text-gray-500'>Last 30 days</div>
              </div>
              <div className='grid grid-cols-2 gap-3'>
                <div
                  className='text-center p-3 bg-gray-700/50 rounded-md border border-gray-600'
                  data-testid='issues-opened'
                >
                  <div className='text-xl font-bold text-red-400'>
                    {issuesPRs.issuesOpened}
                  </div>
                  <div className='text-xs text-gray-400 mt-1'>Opened</div>
                </div>
                <div
                  className='text-center p-3 bg-gray-700/50 rounded-md border border-gray-600'
                  data-testid='issues-closed'
                >
                  <div className='text-xl font-bold text-green-400'>
                    {issuesPRs.issuesClosed}
                  </div>
                  <div className='text-xs text-gray-400 mt-1'>Closed</div>
                </div>
              </div>
            </div>

            {/* PR Activity */}
            <div>
              <div className='flex items-center justify-between mb-3'>
                <h5 className='text-xs font-medium text-gray-400'>
                  Pull Request Activity
                </h5>
                <div className='text-xs text-gray-500'>Last 30 days</div>
              </div>
              <div className='grid grid-cols-2 gap-3'>
                <div
                  className='text-center p-3 bg-gray-700/50 rounded-md border border-gray-600'
                  data-testid='prs-opened'
                >
                  <div className='text-xl font-bold text-blue-400'>
                    {issuesPRs.prsOpened}
                  </div>
                  <div className='text-xs text-gray-400 mt-1'>Opened</div>
                </div>
                <div
                  className='text-center p-3 bg-gray-700/50 rounded-md border border-gray-600'
                  data-testid='prs-merged'
                >
                  <div className='text-xl font-bold text-purple-400'>
                    {issuesPRs.prsMerged}
                  </div>
                  <div className='text-xs text-gray-400 mt-1'>Merged</div>
                </div>
              </div>
            </div>

            {/* Response Time Analysis */}
            <div>
              <h5 className='text-xs font-medium text-gray-400 mb-3'>
                Response Time Analysis
              </h5>
              <div className='space-y-3'>
                <div
                  className='flex justify-between items-center py-1.5 border-b border-gray-700'
                  data-testid='response-issue'
                >
                  <span className='text-sm text-gray-400'>
                    Avg Issue Response
                  </span>
                  <span className='text-sm text-white font-medium'>
                    {issuesPRs.avgIssueResponseTime} hours
                  </span>
                </div>
                <div
                  className='flex justify-between items-center py-1.5 border-b border-gray-700'
                  data-testid='response-pr'
                >
                  <span className='text-sm text-gray-400'>
                    Avg PR Review Time
                  </span>
                  <span className='text-sm text-white font-medium'>
                    {issuesPRs.avgPRReviewTime} hours
                  </span>
                </div>
                <div
                  className='flex justify-between items-center py-1.5'
                  data-testid='response-resolution'
                >
                  <span className='text-sm text-gray-400'>
                    Issue Resolution Rate
                  </span>
                  <span className='text-sm text-white font-medium'>
                    {issuesPRs.issueResolutionRate}%
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
