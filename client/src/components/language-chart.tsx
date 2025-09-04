import { useState } from 'react'
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Legend,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid
} from 'recharts'

interface LanguageChartProps {
  languageStats: Record<string, number>
}

const COLORS = [
  '#3B82F6', // Blue-500
  '#10B981', // Emerald-500
  '#8B5CF6', // Purple-500
  '#F59E0B', // Amber-500
  '#EF4444', // Red-500
  '#06B6D4', // Cyan-500
  '#F97316', // Orange-500
  '#EC4899' // Pink-500
]

export function LanguageChart ({ languageStats }: LanguageChartProps) {
  const [chartType, setChartType] = useState<'pie' | 'bar'>('pie')

  const data = Object.entries(languageStats)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 8)
    .map(([language, percentage]) => ({
      name: language,
      value: parseFloat(percentage.toFixed(1))
    }))

  const toggleChartType = () => {
    setChartType(prev => (prev === 'pie' ? 'bar' : 'pie'))
  }

  // Custom tooltip for the chart - dark theme
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className='bg-gray-900 border border-gray-700 rounded-lg p-3 shadow-xl backdrop-blur-sm'>
          <p className='font-semibold text-gray-200'>{payload[0].name}</p>
          <p className='text-blue-400'>{`${payload[0].value}%`}</p>
        </div>
      )
    }
    return null
  }

  // Custom label for pie chart
  const renderCustomizedLabel = ({
    cx,
    cy,
    midAngle,
    innerRadius,
    outerRadius,
    percent
  }: any) => {
    if (percent < 0.05) return null // Don't show labels for very small slices

    const RADIAN = Math.PI / 180
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5
    const x = cx + radius * Math.cos(-midAngle * RADIAN)
    const y = cy + radius * Math.sin(-midAngle * RADIAN)

    return (
      <text
        x={x}
        y={y}
        fill='white'
        textAnchor={x > cx ? 'start' : 'end'}
        dominantBaseline='central'
        fontSize={12}
        fontWeight='bold'
      >
        {`${(percent * 100).toFixed(0)}%`}
      </text>
    )
  }

  return (
    <div
      className='bg-gray-900/50 border border-gray-800 rounded-lg p-6 backdrop-blur-sm'
      data-testid='chart-languages'
    >
      <div className='flex items-center justify-between mb-6'>
        <div className='flex items-center space-x-2'>
          <div className='p-2 bg-blue-900/30 rounded-lg'>
            <span className='text-lg'>💻</span>
          </div>
          <h3 className='text-xl font-semibold text-gray-200'>
            Language Distribution
          </h3>
        </div>
        <div className='flex items-center space-x-2'>
          <span className='text-sm text-gray-400 hidden sm:inline'>
            {chartType === 'pie' ? 'Pie Chart' : 'Bar Chart'}
          </span>
          <button
            className='p-2 hover:bg-gray-800 rounded-md transition-colors flex items-center justify-center w-10 h-10 bg-gray-800/50 border border-gray-700'
            onClick={toggleChartType}
            data-testid='button-toggle-chart-type'
            aria-label={`Switch to ${
              chartType === 'pie' ? 'bar' : 'pie'
            } chart`}
          >
            {chartType === 'pie' ? (
              <span className='text-lg'>📊</span>
            ) : (
              <span className='text-lg'>🥧</span>
            )}
          </button>
        </div>
      </div>

      {data.length > 0 ? (
        <>
          <div className='chart-container h-64 mb-6 bg-gray-800/30 rounded-lg p-4 border border-gray-700'>
            <ResponsiveContainer width='100%' height='100%'>
              {chartType === 'pie' ? (
                <PieChart>
                  <Pie
                    data={data}
                    cx='50%'
                    cy='50%'
                    labelLine={false}
                    label={renderCustomizedLabel}
                    outerRadius={80}
                    innerRadius={50}
                    dataKey='value'
                    animationDuration={500}
                  >
                    {data.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={COLORS[index % COLORS.length]}
                        stroke='#1f2937'
                        strokeWidth={2}
                      />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                </PieChart>
              ) : (
                <BarChart data={data}>
                  <CartesianGrid
                    strokeDasharray='3 3'
                    stroke='#374151'
                    opacity={0.3}
                  />
                  <XAxis
                    dataKey='name'
                    tick={{ fontSize: 11, fill: '#9CA3AF' }}
                    angle={-45}
                    textAnchor='end'
                    height={50}
                  />
                  <YAxis
                    tick={{ fontSize: 11, fill: '#9CA3AF' }}
                    tickFormatter={value => `${value}%`}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar
                    dataKey='value'
                    radius={[4, 4, 0, 0]}
                    animationDuration={500}
                  >
                    {data.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={COLORS[index % COLORS.length]}
                      />
                    ))}
                  </Bar>
                </BarChart>
              )}
            </ResponsiveContainer>
          </div>

          <div className='space-y-3'>
            {data.map((item, index) => (
              <div
                key={item.name}
                className='flex items-center justify-between p-4 bg-gray-800/50 rounded-lg border border-gray-700 hover:bg-gray-800/70 transition-all'
                data-testid={`language-${item.name}`}
              >
                <div className='flex items-center space-x-3'>
                  <div
                    className='w-4 h-4 rounded-full flex-shrink-0'
                    style={{ backgroundColor: COLORS[index % COLORS.length] }}
                  ></div>
                  <span className='text-sm font-medium text-gray-200 truncate max-w-[100px] sm:max-w-[140px]'>
                    {item.name}
                  </span>
                </div>
                <div className='flex items-center space-x-2'>
                  <div className='w-16 bg-gray-700 rounded-full h-2'>
                    <div
                      className='h-2 rounded-full'
                      style={{
                        width: `${item.value}%`,
                        backgroundColor: COLORS[index % COLORS.length],
                        transition: 'width 0.5s ease-in-out'
                      }}
                    ></div>
                  </div>
                  <span className='text-sm font-semibold text-gray-200 min-w-[40px] text-right'>
                    {item.value}%
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className='mt-4 text-xs text-gray-400 text-center'>
            <p>Showing top {data.length} languages by usage</p>
          </div>
        </>
      ) : (
        <div className='chart-container bg-gray-800/30 rounded-lg p-8 flex flex-col items-center justify-center h-64 border border-gray-700'>
          <div className='text-5xl text-gray-500 mb-4'>💻</div>
          <p className='text-gray-400 font-medium'>
            No language data available
          </p>
          <p className='text-sm text-gray-500 mt-2 text-center'>
            Repository language data will appear here once available
          </p>
        </div>
      )}
    </div>
  )
}
