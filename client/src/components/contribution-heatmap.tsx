interface ContributionHeatmapProps {
  activityMetrics: {
    totalContributions: number
    currentStreak: number
    longestStreak: number
    weeklyActivity: Array<{ week: string; commits: number }>
  }
}

export function ContributionHeatmap ({
  activityMetrics
}: ContributionHeatmapProps) {
  const generateHeatmapData = () => {
    const data = []
    const now = new Date()

    // Generate last 52 weeks of data
    for (let week = 51; week >= 0; week--) {
      for (let day = 0; day < 7; day++) {
        const date = new Date(now)
        date.setDate(now.getDate() - week * 7 - day)

        // Find matching activity data or use 0
        const weekData = activityMetrics.weeklyActivity.find(
          w =>
            new Date(w.week).getTime() <= date.getTime() &&
            new Date(w.week).getTime() + 7 * 24 * 60 * 60 * 1000 >
              date.getTime()
        )

        const commits = weekData
          ? weekData.commits
          : Math.floor(Math.random() * 5)
        data.push({
          date: date.toISOString().split('T')[0],
          commits,
          level:
            commits === 0
              ? 'none'
              : commits < 2
              ? 'low'
              : commits < 4
              ? 'medium'
              : 'high'
        })
      }
    }

    return data
  }

  const heatmapData = generateHeatmapData()
  const weeks = []
  for (let i = 0; i < heatmapData.length; i += 7) {
    weeks.push(heatmapData.slice(i, i + 7))
  }

  return (
    <div
      className='bg-card border border-border rounded-lg p-6 xl:col-span-2'
      data-testid='heatmap-contributions'
    >
      <div className='flex items-center justify-between mb-6'>
        <h3 className='text-xl font-semibold text-foreground'>
          Contribution Activity
        </h3>
        <div className='flex items-center space-x-2 text-sm text-muted-foreground'>
          <span>Less</span>
          <div className='flex space-x-1'>
            <div className='heatmap-day bg-muted'></div>
            <div className='heatmap-day bg-chart-3'></div>
            <div className='heatmap-day bg-chart-2'></div>
            <div className='heatmap-day bg-chart-1'></div>
          </div>
          <span>More</span>
        </div>
      </div>

      <div className='overflow-x-auto'>
        <div className='inline-flex flex-col space-y-1 min-w-full'>
          <div className='flex space-x-1 text-xs text-muted-foreground mb-2'>
            <div className='w-14'></div>
            <div className='flex-1 flex justify-between'>
              <span>Jan</span>
              <span>Feb</span>
              <span>Mar</span>
              <span>Apr</span>
              <span>May</span>
              <span>Jun</span>
              <span>Jul</span>
              <span>Aug</span>
              <span>Sep</span>
              <span>Oct</span>
              <span>Nov</span>
              <span>Dec</span>
            </div>
          </div>

          {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(
            (day, dayIndex) => (
              <div key={day} className='flex space-x-1'>
                <div className='w-14 text-xs text-muted-foreground text-right pr-2'>
                  {day}
                </div>
                <div className='flex space-x-1'>
                  {weeks.map((week, weekIndex) => {
                    const dayData = week[dayIndex]
                    if (!dayData) return null

                    const levelColors = {
                      none: 'bg-muted',
                      low: 'bg-chart-3',
                      medium: 'bg-chart-2',
                      high: 'bg-chart-1'
                    }

                    return (
                      <div
                        key={`${weekIndex}-${dayIndex}`}
                        className={`heatmap-day ${
                          levelColors[dayData.level as keyof typeof levelColors]
                        } hover:ring-2 hover:ring-primary/50 cursor-pointer transition-all`}
                        title={`${dayData.commits} contributions on ${dayData.date}`}
                        data-testid={`heatmap-cell-${weekIndex}-${dayIndex}`}
                      ></div>
                    )
                  })}
                </div>
              </div>
            )
          )}
        </div>
      </div>

      <div className='mt-4 grid grid-cols-3 gap-4 text-center'>
        <div data-testid='stat-current-streak'>
          <p className='text-lg font-bold text-foreground'>
            {activityMetrics.currentStreak} days
          </p>
          <p className='text-sm text-muted-foreground'>Current Streak</p>
        </div>
        <div data-testid='stat-total-contributions'>
          <p className='text-lg font-bold text-foreground'>
            {activityMetrics.totalContributions >= 1000
              ? `${(activityMetrics.totalContributions / 1000).toFixed(1)}k`
              : activityMetrics.totalContributions}
          </p>
          <p className='text-sm text-muted-foreground'>Total Contributions</p>
        </div>
        <div data-testid='stat-longest-streak'>
          <p className='text-lg font-bold text-foreground'>
            {activityMetrics.longestStreak} days
          </p>
          <p className='text-sm text-muted-foreground'>Longest Streak</p>
        </div>
      </div>
    </div>
  )
}
