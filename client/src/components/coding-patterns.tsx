interface CodingPatternsProps {
  hourlyActivity: number[]
  dailyActivity: number[]
}

export function CodingPatterns ({
  hourlyActivity,
  dailyActivity
}: CodingPatternsProps) {
  const maxHourlyActivity = Math.max(...hourlyActivity)
  const maxDailyActivity = Math.max(...dailyActivity)

  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
  const fullDayNames = [
    'Sunday',
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday'
  ]
  const mostActiveDayIndex = dailyActivity.indexOf(maxDailyActivity)
  const mostActiveDay = fullDayNames[mostActiveDayIndex]
  const peakHour = hourlyActivity.indexOf(maxHourlyActivity)

  const getIntensityLevel = (value: number, max: number) => {
    if (max === 0) return 'none'
    const ratio = value / max
    if (ratio === 0) return 'none'
    if (ratio < 0.25) return 'low'
    if (ratio < 0.75) return 'medium'
    return 'high'
  }

  const formatHour = (hour: number) => {
    if (hour === 0) return '12 AM'
    if (hour < 12) return `${hour} AM`
    if (hour === 12) return '12 PM'
    return `${hour - 12} PM`
  }

  const getTimeOfDay = (hour: number) => {
    if (hour >= 6 && hour < 12) return 'Morning'
    if (hour >= 12 && hour < 17) return 'Afternoon'
    if (hour >= 17 && hour < 22) return 'Evening'
    return 'Night'
  }

  // Calculate productivity by time period
  const timePeriods = [
    {
      name: 'Morning',
      hours: [6, 7, 8, 9, 10, 11],
      icon: '🌅',
      color: 'from-blue-400 to-cyan-400'
    },
    {
      name: 'Afternoon',
      hours: [12, 13, 14, 15, 16],
      icon: '☀️',
      color: 'from-amber-400 to-orange-400'
    },
    {
      name: 'Evening',
      hours: [17, 18, 19, 20, 21],
      icon: '🌆',
      color: 'from-purple-400 to-pink-400'
    },
    {
      name: 'Night',
      hours: [22, 23, 0, 1, 2, 3, 4, 5],
      icon: '🌙',
      color: 'from-indigo-400 to-blue-400'
    }
  ]

  const periodActivities = timePeriods.map(period => {
    const activity = period.hours.reduce(
      (sum, hour) => sum + (hourlyActivity[hour] || 0),
      0
    )
    return { ...period, activity }
  })

  const maxPeriodActivity = Math.max(...periodActivities.map(p => p.activity))

  // Calculate if user is more productive on weekdays or weekends
  const workdayActivity = dailyActivity.slice(1, 6).reduce((a, b) => a + b, 0)
  const weekendActivity = dailyActivity[0] + dailyActivity[6]
  const preferredTime =
    workdayActivity > weekendActivity ? 'Weekdays' : 'Weekends'

  return (
    <div
      className='xl:col-span-2 bg-gray-900 border border-gray-700 rounded-xl p-6 shadow-lg'
      data-testid='patterns-coding'
    >
      <div className='mb-6'>
        <h3 className='text-xl font-semibold text-white mb-2'>
          Your Coding Patterns
        </h3>
        <p className='text-sm text-gray-400'>
          Understand when you're most productive. Darker cells indicate higher
          activity.
        </p>
      </div>

      {/* Key Insights */}
      <div className='grid grid-cols-1 md:grid-cols-3 gap-4 mb-8'>
        <div
          className='bg-gray-800/60 rounded-xl p-4 text-center border border-gray-700'
          data-testid='stat-peak-hour'
        >
          <div className='text-2xl font-bold text-blue-400 mb-1'>
            {formatHour(peakHour)}
          </div>
          <div className='text-sm text-gray-300'>Peak Coding Hour</div>
          <div className='text-xs text-gray-500 mt-1'>
            {getTimeOfDay(peakHour)} Coder
          </div>
        </div>

        <div
          className='bg-gray-800/60 rounded-xl p-4 text-center border border-gray-700'
          data-testid='stat-active-day'
        >
          <div className='text-2xl font-bold text-purple-400 mb-1'>
            {mostActiveDay}
          </div>
          <div className='text-sm text-gray-300'>Most Productive Day</div>
          <div className='text-xs text-gray-500 mt-1'>
            {dailyActivity[mostActiveDayIndex]} commits
          </div>
        </div>

        <div
          className='bg-gray-800/60 rounded-xl p-4 text-center border border-gray-700'
          data-testid='stat-work-pattern'
        >
          <div className='text-2xl font-bold text-amber-400 mb-1'>
            {preferredTime}
          </div>
          <div className='text-sm text-gray-300'>Preferred Time</div>
          <div className='text-xs text-gray-500 mt-1'>
            {preferredTime === 'Weekdays'
              ? `${workdayActivity} weekday commits`
              : `${weekendActivity} weekend commits`}
          </div>
        </div>
      </div>

      {/* Activity Heatmap */}
      <div className='mb-8'>
        <div className='flex items-center justify-between mb-4'>
          <h4 className='text-md font-medium text-white'>
            Weekly Activity Heatmap
          </h4>
          <div className='text-xs text-gray-500'>Hover for details</div>
        </div>

        <div className='bg-gray-800/40 rounded-xl p-4 border border-gray-700'>
          {/* Time labels */}
          <div className='grid grid-cols-25 gap-1 mb-2 ml-12'>
            {Array.from({ length: 24 }, (_, hour) => (
              <div
                key={hour}
                className='text-xs text-gray-500 text-center'
                style={{ gridColumn: hour + 2 }}
              >
                {hour % 4 === 0
                  ? formatHour(hour).replace(' AM', '').replace(' PM', '')
                  : ''}
              </div>
            ))}
          </div>

          {/* Heatmap */}
          <div className='grid grid-cols-25 gap-1'>
            {/* Y-axis labels */}
            {dayNames.map((dayName, dayIndex) => (
              <div
                key={dayName}
                className='text-xs text-gray-400 text-right pr-2 flex items-center justify-end'
                style={{ gridRow: dayIndex + 2, gridColumn: 1 }}
              >
                {dayName}
              </div>
            ))}

            {/* Heat cells */}
            {dayNames.map((dayName, dayIndex) =>
              Array.from({ length: 24 }, (_, hour) => {
                const activity = hourlyActivity[hour] || 0
                const level = getIntensityLevel(activity, maxHourlyActivity)
                const levelColors = {
                  none: 'bg-gray-700',
                  low: 'bg-blue-900',
                  medium: 'bg-blue-700',
                  high: 'bg-blue-500'
                }

                return (
                  <div
                    key={`${dayIndex}-${hour}`}
                    className={`w-4 h-4 rounded-sm ${levelColors[level]} hover:scale-110 cursor-pointer transition-all duration-200 border border-gray-600`}
                    title={`${activity} commits at ${formatHour(hour)} on ${
                      fullDayNames[dayIndex]
                    }`}
                    data-testid={`hour-cell-${dayIndex}-${hour}`}
                    style={{
                      gridRow: dayIndex + 2,
                      gridColumn: hour + 2
                    }}
                  ></div>
                )
              })
            )}
          </div>

          {/* Legend */}
          <div className='flex items-center justify-center mt-4 pt-4 border-t border-gray-700'>
            <div className='flex items-center space-x-4'>
              <span className='text-xs text-gray-500'>Less</span>
              <div className='flex space-x-1'>
                <div className='w-4 h-4 rounded-sm bg-gray-700'></div>
                <div className='w-4 h-4 rounded-sm bg-blue-900'></div>
                <div className='w-4 h-4 rounded-sm bg-blue-700'></div>
                <div className='w-4 h-4 rounded-sm bg-blue-500'></div>
              </div>
              <span className='text-xs text-gray-500'>More</span>
            </div>
          </div>
        </div>
      </div>

      {/* Productivity by Time of Day */}
      <div>
        <h4 className='text-md font-medium text-white mb-4'>
          Productivity by Time of Day
        </h4>
        <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
          {periodActivities.map(period => {
            const percentage =
              maxPeriodActivity > 0
                ? (period.activity / maxPeriodActivity) * 100
                : 0

            return (
              <div
                key={period.name}
                className='bg-gray-800/40 rounded-xl p-4 border border-gray-700'
              >
                <div className='flex items-center justify-between mb-3'>
                  <div className='flex items-center'>
                    <span className='text-xl mr-2'>{period.icon}</span>
                    <span className='text-sm font-medium text-white'>
                      {period.name}
                    </span>
                  </div>
                  <span className='text-sm text-gray-300'>
                    {period.activity} commits
                  </span>
                </div>

                <div className='w-full bg-gray-700 rounded-full h-2.5'>
                  <div
                    className={`bg-gradient-to-r ${period.color} h-2.5 rounded-full transition-all duration-500`}
                    style={{ width: `${percentage}%` }}
                  ></div>
                </div>

                <div className='flex justify-between mt-2'>
                  <span className='text-xs text-gray-500'>
                    {period.hours[0] > 11
                      ? formatHour(period.hours[0])
                      : `${formatHour(period.hours[0])} - ${formatHour(
                          period.hours[period.hours.length - 1]
                        )}`}
                  </span>
                  <span className='text-xs text-gray-500'>
                    {percentage > 0
                      ? `${Math.round(percentage)}% of max`
                      : 'No activity'}
                  </span>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Explanation Section */}
      <div className='mt-6 p-4 bg-blue-900/20 rounded-lg border border-blue-700/30'>
        <h4 className='text-sm font-medium text-white mb-2'>
          How to read this data
        </h4>
        <ul className='text-xs text-gray-400 space-y-1'>
          <li>
            • The heatmap shows your commit activity across days and hours
          </li>
          <li>• Darker blue cells indicate higher activity levels</li>
          <li>• Your peak hour is when you're most productive</li>
          <li>
            • The bars show your productivity across different times of day
          </li>
        </ul>
      </div>
    </div>
  )
}
