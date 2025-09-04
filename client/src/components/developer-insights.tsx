import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts'
import { Badge } from '@/components/ui/badge'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import {
  TrendingUp,
  TrendingDown,
  Minus,
  Target,
  Code,
  Zap,
  Users,
  Trophy,
  BookOpen,
  Lightbulb,
  GitFork,
  BarChart3,
  Calendar,
  Award,
  Sparkles,
  Brain,
  Rocket
} from 'lucide-react'
import type {
  ProductivityInsights,
  LanguageBreakdown,
  RepositoryInsights,
  Recommendations,
  Benchmarking
} from '@shared/schema'

interface DeveloperInsightsProps {
  languageBreakdown: LanguageBreakdown[]
  repositoryInsights: RepositoryInsights
  productivityInsights: ProductivityInsights
  recommendations: Recommendations
  benchmarking: Benchmarking
}

export function DeveloperInsights ({
  languageBreakdown,
  repositoryInsights,
  productivityInsights,
  recommendations,
  benchmarking
}: DeveloperInsightsProps) {
  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'rising':
        return <TrendingUp className='w-4 h-4 text-emerald-400' />
      case 'declining':
        return <TrendingDown className='w-4 h-4 text-rose-400' />
      default:
        return <Minus className='w-4 h-4 text-amber-400' />
    }
  }

  const getExperienceColor = (level: string) => {
    switch (level) {
      case 'expert':
        return 'bg-gradient-to-r from-purple-500 to-purple-600'
      case 'advanced':
        return 'bg-gradient-to-r from-blue-500 to-blue-600'
      case 'intermediate':
        return 'bg-gradient-to-r from-emerald-500 to-emerald-600'
      default:
        return 'bg-gradient-to-r from-gray-500 to-gray-600'
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'bg-rose-900/30 text-rose-300 border-rose-700/50 hover:bg-rose-900/40'
      case 'medium':
        return 'bg-amber-900/30 text-amber-300 border-amber-700/50 hover:bg-amber-900/40'
      default:
        return 'bg-blue-900/30 text-blue-300 border-blue-700/50 hover:bg-blue-900/40'
    }
  }

  // Custom tooltip component for dark theme
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className='bg-gray-900 border border-gray-700 rounded-lg p-3 shadow-xl backdrop-blur-sm'>
          <p className='font-semibold text-gray-200'>{label}</p>
          {payload.map((entry: any, index: number) => (
            <p key={index} className='text-sm' style={{ color: entry.color }}>
              {entry.name}: {entry.value}
            </p>
          ))}
        </div>
      )
    }
    return null
  }

  // Dark theme chart colors
  const chartColors = {
    grid: '#374151',
    text: '#9CA3AF',
    line1: '#3B82F6',
    line2: '#10B981',
    line3: '#8B5CF6'
  }

  return (
    <div className='space-y-6' data-testid='developer-insights'>
      {/* Advanced Language Proficiency */}
      <Card className='bg-gray-900/50 border-gray-800 backdrop-blur-sm'>
        <CardHeader className='pb-3 border-b border-gray-800'>
          <CardTitle className='flex items-center space-x-2 text-lg'>
            <div className='p-2 bg-blue-900/30 rounded-lg'>
              <Code className='w-5 h-5 text-blue-400' />
            </div>
            <span className='bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent'>
              Language Expertise & Trends
            </span>
          </CardTitle>
          <CardDescription className='text-gray-400'>
            Deep analysis of your programming language skills and recent trends
          </CardDescription>
        </CardHeader>
        <CardContent className='pt-6'>
          <div className='grid grid-cols-1 lg:grid-cols-2 gap-6'>
            <div>
              <h4 className='font-medium mb-4 flex items-center text-gray-300'>
                <BarChart3 className='w-4 h-4 mr-2 text-blue-400' />
                Language Proficiency
              </h4>
              <div className='space-y-3'>
                {languageBreakdown.slice(0, 8).map((lang, index) => (
                  <div
                    key={lang.name}
                    className='flex items-center justify-between p-4 bg-gray-800/50 rounded-lg border border-gray-700 hover:bg-gray-800/70 transition-all'
                    data-testid={`language-${lang.name}`}
                  >
                    <div className='flex items-center space-x-3'>
                      <div
                        className={`w-3 h-3 rounded-full ${getExperienceColor(
                          lang.experienceLevel
                        )}`}
                      ></div>
                      <div className='min-w-0'>
                        <div className='flex items-center space-x-2'>
                          <span className='font-medium text-gray-200 truncate'>
                            {lang.name}
                          </span>
                          {getTrendIcon(lang.trend)}
                          <Badge
                            variant='outline'
                            className={`text-xs ${getExperienceColor(
                              lang.experienceLevel
                            )} text-white px-2 py-0 border-0`}
                          >
                            {lang.experienceLevel}
                          </Badge>
                        </div>
                        <div className='text-xs text-gray-400 truncate'>
                          {lang.repositories} repos •{' '}
                          {(lang.bytes / 1024 / 1024).toFixed(1)} MB
                        </div>
                      </div>
                    </div>
                    <div className='text-right ml-2'>
                      <div className='font-bold text-white'>
                        {lang.percentage.toFixed(1)}%
                      </div>
                      <div className='text-xs text-gray-400 capitalize'>
                        {lang.trend}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className='font-medium mb-4 flex items-center text-gray-300'>
                <Sparkles className='w-4 h-4 mr-2 text-purple-400' />
                Technology Stack Analysis
              </h4>
              <div className='space-y-3'>
                {repositoryInsights.technologyStack.map((stack, index) => (
                  <div
                    key={stack.category}
                    className='p-4 bg-gray-800/50 rounded-lg border border-gray-700 hover:bg-gray-800/70 transition-all'
                    data-testid={`tech-stack-${stack.category}`}
                  >
                    <div className='flex items-center justify-between mb-3'>
                      <span className='font-medium text-gray-200'>
                        {stack.category}
                      </span>
                      <span className='text-sm font-bold text-blue-400'>
                        {stack.proficiency}%
                      </span>
                    </div>
                    <Progress
                      value={stack.proficiency}
                      className='h-2 mb-3 bg-gray-700'
                    />
                    <div className='flex flex-wrap gap-1'>
                      {stack.technologies.map(tech => (
                        <Badge
                          key={tech}
                          variant='secondary'
                          className='text-xs bg-blue-900/30 text-blue-300 hover:bg-blue-900/40 border-blue-700/50'
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Code Velocity & Quality Metrics */}
      <Card className='bg-gray-900/50 border-gray-800 backdrop-blur-sm'>
        <CardHeader className='pb-3 border-b border-gray-800'>
          <CardTitle className='flex items-center space-x-2 text-lg'>
            <div className='p-2 bg-amber-900/30 rounded-lg'>
              <Zap className='w-5 h-5 text-amber-400' />
            </div>
            <span className='bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent'>
              Development Velocity & Quality
            </span>
          </CardTitle>
          <CardDescription className='text-gray-400'>
            Advanced metrics on your coding speed, consistency, and quality
          </CardDescription>
        </CardHeader>
        <CardContent className='pt-6'>
          <div className='grid grid-cols-1 lg:grid-cols-3 gap-6'>
            <div className='space-y-4'>
              <h4 className='font-medium flex items-center text-gray-300'>
                <TrendingUp className='w-4 h-4 mr-2 text-emerald-400' />
                Code Velocity
              </h4>
              <div className='space-y-3'>
                <div
                  className='flex justify-between items-center p-4 bg-emerald-900/20 rounded-lg border border-emerald-700/30 hover:bg-emerald-900/30 transition-all'
                  data-testid='velocity-lines-added'
                >
                  <span className='text-sm text-gray-300'>
                    Lines Added/Week
                  </span>
                  <span className='font-bold text-emerald-400'>
                    +{repositoryInsights.codeVelocity.linesAddedPerWeek}
                  </span>
                </div>
                <div
                  className='flex justify-between items-center p-4 bg-rose-900/20 rounded-lg border border-rose-700/30 hover:bg-rose-900/30 transition-all'
                  data-testid='velocity-lines-deleted'
                >
                  <span className='text-sm text-gray-300'>
                    Lines Deleted/Week
                  </span>
                  <span className='font-bold text-rose-400'>
                    -{repositoryInsights.codeVelocity.linesDeletedPerWeek}
                  </span>
                </div>
                <div
                  className='flex justify-between items-center p-4 bg-blue-900/20 rounded-lg border border-blue-700/30 hover:bg-blue-900/30 transition-all'
                  data-testid='velocity-net-lines'
                >
                  <span className='text-sm text-gray-300'>Net Growth/Week</span>
                  <span className='font-bold text-blue-400'>
                    +{repositoryInsights.codeVelocity.netLinesPerWeek}
                  </span>
                </div>
              </div>
            </div>

            <div className='space-y-4'>
              <h4 className='font-medium flex items-center text-gray-300'>
                <Calendar className='w-4 h-4 mr-2 text-purple-400' />
                Commit Frequency
              </h4>
              <div className='space-y-3'>
                <div className='text-center p-4 bg-blue-900/20 rounded-lg border border-blue-700/30 hover:bg-blue-900/30 transition-all'>
                  <div
                    className='text-2xl font-bold text-blue-400'
                    data-testid='commits-daily'
                  >
                    {repositoryInsights.commitFrequency.daily}
                  </div>
                  <div className='text-sm text-gray-400'>Commits/Day</div>
                </div>
                <div className='text-center p-4 bg-emerald-900/20 rounded-lg border border-emerald-700/30 hover:bg-emerald-900/30 transition-all'>
                  <div
                    className='text-2xl font-bold text-emerald-400'
                    data-testid='commits-weekly'
                  >
                    {repositoryInsights.commitFrequency.weekly}
                  </div>
                  <div className='text-sm text-gray-400'>This Week</div>
                </div>
                <div className='text-center p-4 bg-purple-900/20 rounded-lg border border-purple-700/30 hover:bg-purple-900/30 transition-all'>
                  <div
                    className='text-2xl font-bold text-purple-400'
                    data-testid='commits-monthly'
                  >
                    {repositoryInsights.commitFrequency.monthly}
                  </div>
                  <div className='text-sm text-gray-400'>This Month</div>
                </div>
              </div>
            </div>

            <div className='space-y-4'>
              <h4 className='font-medium flex items-center text-gray-300'>
                <Award className='w-4 h-4 mr-2 text-amber-400' />
                Quality Metrics
              </h4>
              <div className='space-y-3'>
                <div
                  className='p-4 bg-gray-800/50 rounded-lg border border-gray-700 hover:bg-gray-800/70 transition-all'
                  data-testid='quality-commit-size'
                >
                  <div className='flex justify-between items-center mb-2'>
                    <span className='text-sm text-gray-300'>
                      Avg Commit Size
                    </span>
                    <span className='font-bold text-white'>
                      {productivityInsights.qualityMetrics.avgCommitSize} lines
                    </span>
                  </div>
                  <Progress
                    value={Math.min(
                      productivityInsights.qualityMetrics.avgCommitSize / 2,
                      100
                    )}
                    className='h-2 bg-gray-700'
                  />
                  <div className='text-xs text-gray-400 mt-1'>
                    {productivityInsights.qualityMetrics.avgCommitSize < 50
                      ? 'Ideal size'
                      : 'Consider smaller commits'}
                  </div>
                </div>
                <div
                  className='p-4 bg-gray-800/50 rounded-lg border border-gray-700 hover:bg-gray-800/70 transition-all'
                  data-testid='quality-message-quality'
                >
                  <div className='flex justify-between items-center mb-2'>
                    <span className='text-sm text-gray-300'>
                      Commit Message Quality
                    </span>
                    <span className='font-bold text-white'>
                      {productivityInsights.qualityMetrics.commitMessageQuality}
                      %
                    </span>
                  </div>
                  <Progress
                    value={
                      productivityInsights.qualityMetrics.commitMessageQuality
                    }
                    className='h-2 bg-gray-700'
                  />
                </div>
                <div
                  className='p-4 bg-gray-800/50 rounded-lg border border-gray-700 hover:bg-gray-800/70 transition-all'
                  data-testid='quality-review-participation'
                >
                  <div className='flex justify-between items-center mb-2'>
                    <span className='text-sm text-gray-300'>
                      Code Review Participation
                    </span>
                    <span className='font-bold text-white'>
                      {
                        productivityInsights.qualityMetrics
                          .codeReviewParticipation
                      }
                      %
                    </span>
                  </div>
                  <Progress
                    value={
                      productivityInsights.qualityMetrics
                        .codeReviewParticipation
                    }
                    className='h-2 bg-gray-700'
                  />
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Growth & Learning Trajectory */}
      <Card className='bg-gray-900/50 border-gray-800 backdrop-blur-sm'>
        <CardHeader className='pb-3 border-b border-gray-800'>
          <CardTitle className='flex items-center space-x-2 text-lg'>
            <div className='p-2 bg-emerald-900/30 rounded-lg'>
              <Target className='w-5 h-5 text-emerald-400' />
            </div>
            <span className='bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent'>
              Growth Trajectory
            </span>
          </CardTitle>
          <CardDescription className='text-gray-400'>
            Track your learning velocity and consistency over time
          </CardDescription>
        </CardHeader>
        <CardContent className='pt-6'>
          <div className='grid grid-cols-1 lg:grid-cols-2 gap-6'>
            <div>
              <h4 className='font-medium mb-4 flex items-center text-gray-300'>
                <BarChart3 className='w-4 h-4 mr-2 text-blue-400' />
                Monthly Growth Pattern
              </h4>
              <div className='h-64 bg-gray-800/50 rounded-lg p-4 border border-gray-700'>
                <ResponsiveContainer width='100%' height='100%'>
                  <LineChart
                    data={productivityInsights.growthMetrics.monthlyGrowth}
                  >
                    <CartesianGrid
                      strokeDasharray='3 3'
                      stroke={chartColors.grid}
                      opacity={0.3}
                    />
                    <XAxis
                      dataKey='month'
                      tick={{ fontSize: 12, fill: chartColors.text }}
                    />
                    <YAxis tick={{ fontSize: 12, fill: chartColors.text }} />
                    <Tooltip content={<CustomTooltip />} />
                    <Line
                      type='monotone'
                      dataKey='commits'
                      stroke={chartColors.line1}
                      strokeWidth={2}
                      dot={{ fill: chartColors.line1, strokeWidth: 2, r: 4 }}
                    />
                    <Line
                      type='monotone'
                      dataKey='newRepos'
                      stroke={chartColors.line2}
                      strokeWidth={2}
                      dot={{ fill: chartColors.line2, strokeWidth: 2, r: 4 }}
                    />
                    <Line
                      type='monotone'
                      dataKey='newLanguages'
                      stroke={chartColors.line3}
                      strokeWidth={2}
                      dot={{ fill: chartColors.line3, strokeWidth: 2, r: 4 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              <div className='flex justify-center gap-4 mt-3 text-xs text-gray-400'>
                <div className='flex items-center'>
                  <div className='w-3 h-3 bg-blue-500 rounded mr-1'></div>
                  <span>Commits</span>
                </div>
                <div className='flex items-center'>
                  <div className='w-3 h-3 bg-emerald-500 rounded mr-1'></div>
                  <span>New Repos</span>
                </div>
                <div className='flex items-center'>
                  <div className='w-3 h-3 bg-purple-500 rounded mr-1'></div>
                  <span>New Languages</span>
                </div>
              </div>
            </div>

            <div>
              <h4 className='font-medium mb-4 flex items-center text-gray-300'>
                <Sparkles className='w-4 h-4 mr-2 text-purple-400' />
                Development Insights
              </h4>
              <div className='space-y-4'>
                <div
                  className='p-4 bg-blue-900/20 rounded-lg border border-blue-700/30 hover:bg-blue-900/30 transition-all'
                  data-testid='insight-learning-velocity'
                >
                  <div className='flex items-center justify-between'>
                    <span className='font-medium text-gray-200'>
                      Learning Velocity
                    </span>
                    <BookOpen className='w-5 h-5 text-blue-400' />
                  </div>
                  <div className='text-2xl font-bold text-blue-400 mt-2'>
                    {productivityInsights.growthMetrics.learningVelocity}/10
                  </div>
                  <div className='text-sm text-blue-300 mt-1'>
                    New languages learned per month
                  </div>
                </div>

                <div
                  className='p-4 bg-emerald-900/20 rounded-lg border border-emerald-700/30 hover:bg-emerald-900/30 transition-all'
                  data-testid='insight-consistency'
                >
                  <div className='flex items-center justify-between'>
                    <span className='font-medium text-gray-200'>
                      Consistency Score
                    </span>
                    <Target className='w-5 h-5 text-emerald-400' />
                  </div>
                  <div className='text-2xl font-bold text-emerald-400 mt-2'>
                    {productivityInsights.growthMetrics.consistencyScore}/10
                  </div>
                  <div className='text-sm text-emerald-300 mt-1'>
                    Regular development activity
                  </div>
                </div>

                <div
                  className='p-4 bg-purple-900/20 rounded-lg border border-purple-700/30 hover:bg-purple-900/30 transition-all'
                  data-testid='insight-balance'
                >
                  <div className='flex items-center justify-between'>
                    <span className='font-medium text-gray-200'>
                      Work-Life Balance
                    </span>
                    <Users className='w-5 h-5 text-purple-400' />
                  </div>
                  <div className='text-2xl font-bold text-purple-400 mt-2'>
                    {
                      productivityInsights.codingPatterns.workLifeBalance
                        .balanceScore
                    }
                    /100
                  </div>
                  <div className='text-sm text-purple-300 mt-1'>
                    Healthy work distribution
                  </div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* AI-Powered Recommendations */}
      <Card className='bg-gray-900/50 border-gray-800 backdrop-blur-sm'>
        <CardHeader className='pb-3 border-b border-gray-800'>
          <CardTitle className='flex items-center space-x-2 text-lg'>
            <div className='p-2 bg-amber-900/30 rounded-lg'>
              <Lightbulb className='w-5 h-5 text-amber-400' />
            </div>
            <span className='bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent'>
              Personalized Recommendations
            </span>
          </CardTitle>
          <CardDescription className='text-gray-400'>
            AI-driven suggestions for skill development and career growth
          </CardDescription>
        </CardHeader>
        <CardContent className='pt-6'>
          <div className='grid grid-cols-1 lg:grid-cols-2 gap-6'>
            <div>
              <h4 className='font-medium mb-4 flex items-center text-gray-300'>
                <Brain className='w-4 h-4 mr-2 text-emerald-400' />
                Skill Development Priorities
              </h4>
              <div className='space-y-3'>
                {recommendations.skillDevelopment.map((skill, index) => (
                  <div
                    key={skill.skill}
                    className={`p-4 rounded-lg border hover:shadow-sm transition-all ${getPriorityColor(
                      skill.priority
                    )}`}
                    data-testid={`skill-${skill.skill}`}
                  >
                    <div className='flex items-center justify-between mb-2'>
                      <h5 className='font-medium text-gray-200'>
                        {skill.skill}
                      </h5>
                      <Badge
                        variant='outline'
                        className={getPriorityColor(skill.priority)}
                      >
                        {skill.priority} priority
                      </Badge>
                    </div>
                    <p className='text-sm mb-3 text-gray-400'>{skill.reason}</p>
                    <div className='flex flex-wrap gap-1'>
                      {skill.resources.slice(0, 2).map(resource => (
                        <Badge
                          key={resource}
                          variant='secondary'
                          className='text-xs bg-blue-900/30 text-blue-300 hover:bg-blue-900/40 border-blue-700/50'
                        >
                          {resource}
                        </Badge>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className='font-medium mb-4 flex items-center text-gray-300'>
                <Rocket className='w-4 h-4 mr-2 text-amber-400' />
                Project Suggestions
              </h4>
              <div className='space-y-3'>
                {recommendations.projectSuggestions.map((project, index) => (
                  <div
                    key={project.title}
                    className='p-4 bg-gray-800/50 rounded-lg border border-gray-700 hover:bg-gray-800/70 transition-all'
                    data-testid={`project-${project.title}`}
                  >
                    <div className='flex items-start justify-between mb-2'>
                      <h5 className='font-medium text-gray-200'>
                        {project.title}
                      </h5>
                      <Badge
                        variant={
                          project.difficulty === 'advanced'
                            ? 'destructive'
                            : project.difficulty === 'intermediate'
                            ? 'secondary'
                            : 'outline'
                        }
                        className='bg-gray-700 text-gray-200 border-gray-600'
                      >
                        {project.difficulty}
                      </Badge>
                    </div>
                    <p className='text-sm text-gray-400 mb-3'>
                      {project.description}
                    </p>
                    <div className='flex flex-wrap gap-1'>
                      {project.technologies.map(tech => (
                        <Badge
                          key={tech}
                          variant='outline'
                          className='text-xs bg-gray-700 text-gray-300 hover:bg-gray-600 border-gray-600'
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Career Insights */}
          <div className='mt-6 p-4 bg-indigo-900/20 rounded-lg border border-indigo-700/30 hover:bg-indigo-900/30 transition-all'>
            <h4 className='font-medium mb-3 text-indigo-300 flex items-center'>
              <Sparkles className='w-4 h-4 mr-2 text-indigo-400' />
              Career Development Insights
            </h4>
            <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
              <div>
                <h5 className='text-sm font-medium text-indigo-300 mb-2'>
                  Your Strengths
                </h5>
                <ul className='space-y-1'>
                  {recommendations.careerInsights.strengths.map(
                    (strength, index) => (
                      <li
                        key={index}
                        className='text-sm text-indigo-200 flex items-center'
                      >
                        <Trophy className='w-3 h-3 mr-2 text-indigo-400' />
                        {strength}
                      </li>
                    )
                  )}
                </ul>
              </div>
              <div>
                <h5 className='text-sm font-medium text-indigo-300 mb-2'>
                  Growth Areas
                </h5>
                <ul className='space-y-1'>
                  {recommendations.careerInsights.improvementAreas.map(
                    (area, index) => (
                      <li
                        key={index}
                        className='text-sm text-indigo-200 flex items-center'
                      >
                        <Target className='w-3 h-3 mr-2 text-indigo-400' />
                        {area}
                      </li>
                    )
                  )}
                </ul>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Performance Benchmarking */}
      <Card className='bg-gray-900/50 border-gray-800 backdrop-blur-sm'>
        <CardHeader className='pb-3 border-b border-gray-800'>
          <CardTitle className='flex items-center space-x-2 text-lg'>
            <div className='p-2 bg-purple-900/30 rounded-lg'>
              <Trophy className='w-5 h-5 text-purple-400' />
            </div>
            <span className='bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent'>
              Performance Benchmarking
            </span>
          </CardTitle>
          <CardDescription className='text-gray-400'>
            See how you compare to other developers in the industry
          </CardDescription>
        </CardHeader>
        <CardContent className='pt-6'>
          <div className='grid grid-cols-1 lg:grid-cols-2 gap-6'>
            <div>
              <h4 className='font-medium mb-4 flex items-center text-gray-300'>
                <BarChart3 className='w-4 h-4 mr-2 text-blue-400' />
                Your Percentile Rankings
              </h4>
              <div className='space-y-4'>
                {Object.entries(benchmarking.percentile).map(
                  ([metric, percentile]) => (
                    <div
                      key={metric}
                      className='p-4 bg-gray-800/50 rounded-lg border border-gray-700 hover:bg-gray-800/70 transition-all'
                      data-testid={`percentile-${metric}`}
                    >
                      <div className='flex justify-between items-center mb-2'>
                        <span className='font-medium text-gray-200 capitalize'>
                          {metric.replace(/([A-Z])/g, ' $1').toLowerCase()}
                        </span>
                        <span className='text-lg font-bold text-blue-400'>
                          {percentile}th
                        </span>
                      </div>
                      <Progress
                        value={percentile}
                        className='h-2 bg-gray-700'
                      />
                      <div className='text-xs text-gray-400 mt-1'>
                        You're in the top {100 - percentile}% of developers
                      </div>
                    </div>
                  )
                )}
              </div>
            </div>

            <div>
              <h4 className='font-medium mb-4 flex items-center text-gray-300'>
                <Users className='w-4 h-4 mr-2 text-emerald-400' />
                Industry Comparison
              </h4>
              <div className='p-4 bg-gray-800/50 rounded-lg border border-gray-700 mb-4 hover:bg-gray-800/70 transition-all'>
                <div className='text-center'>
                  <div className='text-lg font-semibold text-gray-200'>
                    {benchmarking.comparison.industryStandards.experienceLevel}{' '}
                    Developer
                  </div>
                  <div className='text-sm text-gray-400'>
                    Experience Level Assessment
                  </div>
                </div>
              </div>

              <div className='space-y-3'>
                {benchmarking.comparison.similarDevelopers.map(
                  (comparison, index) => (
                    <div
                      key={comparison.metric}
                      className='p-4 bg-gray-800/50 rounded-lg border border-gray-700 hover:bg-gray-800/70 transition-all'
                      data-testid={`comparison-${comparison.metric}`}
                    >
                      <div className='text-sm font-medium mb-2 text-gray-200 capitalize'>
                        {comparison.metric
                          .replace(/([A-Z])/g, ' $1')
                          .toLowerCase()}
                      </div>
                      <div className='flex items-center justify-between text-sm mb-2'>
                        <span className='text-blue-400 font-semibold'>
                          You: {comparison.yourValue}
                        </span>
                        <span className='text-gray-400'>
                          Avg: {comparison.averageValue}
                        </span>
                        <span className='text-emerald-400 font-semibold'>
                          Top: {comparison.topValue}
                        </span>
                      </div>
                      <Progress
                        value={Math.min(
                          (comparison.yourValue / comparison.topValue) * 100,
                          100
                        )}
                        className='h-2 bg-gray-700'
                      />
                    </div>
                  )
                )}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
