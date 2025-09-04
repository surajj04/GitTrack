import { useState } from 'react'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from '@/components/ui/card'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from '@/components/ui/dialog'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import {
  Download,
  FileText,
  BarChart,
  Users,
  Share,
  Mail,
  Printer,
  Sparkles
} from 'lucide-react'
import type { UserAnalytics } from '@shared/schema'

interface ExportAnalyticsProps {
  analytics: UserAnalytics
}

export function ExportAnalytics ({ analytics }: ExportAnalyticsProps) {
  const [exportFormat, setExportFormat] = useState<
    'pdf' | 'json' | 'csv' | 'markdown'
  >('pdf')
  const [exportSections, setExportSections] = useState({
    profile: true,
    languages: true,
    repositories: true,
    activity: true,
    insights: true,
    recommendations: true,
    benchmarking: true
  })
  const [isExporting, setIsExporting] = useState(false)

  const handleExport = async () => {
    setIsExporting(true)

    try {
      // Simulate export processing
      await new Promise(resolve => setTimeout(resolve, 2000))

      const exportData = {
        user: analytics.user,
        generatedAt: new Date().toISOString(),
        format: exportFormat,
        sections: exportSections,
        data: {
          ...(exportSections.profile && { profile: analytics.user }),
          ...(exportSections.languages && {
            languages: analytics.languageBreakdown
          }),
          ...(exportSections.repositories && {
            repositories: analytics.repositoryInsights
          }),
          ...(exportSections.activity && {
            activity: analytics.activityMetrics
          }),
          ...(exportSections.insights && {
            insights: analytics.productivityInsights
          }),
          ...(exportSections.recommendations && {
            recommendations: analytics.recommendations
          }),
          ...(exportSections.benchmarking && {
            benchmarking: analytics.benchmarking
          })
        }
      }

      if (exportFormat === 'json') {
        const blob = new Blob([JSON.stringify(exportData, null, 2)], {
          type: 'application/json'
        })
        const url = URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = `github-analytics-${analytics.user.login}.json`
        document.body.appendChild(a)
        a.click()
        document.body.removeChild(a)
        URL.revokeObjectURL(url)
      } else if (exportFormat === 'csv') {
        // Generate CSV content
        const csvContent = generateCSV(exportData)
        const blob = new Blob([csvContent], { type: 'text/csv' })
        const url = URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = `github-analytics-${analytics.user.login}.csv`
        document.body.appendChild(a)
        a.click()
        document.body.removeChild(a)
        URL.revokeObjectURL(url)
      } else if (exportFormat === 'markdown') {
        const markdownContent = generateMarkdown(exportData)
        const blob = new Blob([markdownContent], { type: 'text/markdown' })
        const url = URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = `github-analytics-${analytics.user.login}.md`
        document.body.appendChild(a)
        a.click()
        document.body.removeChild(a)
        URL.revokeObjectURL(url)
      } else {
        // PDF export would require a library like jsPDF
        alert('PDF export coming soon! Try JSON, CSV, or Markdown for now.')
      }
    } catch (error) {
      console.error('Export failed:', error)
      alert('Export failed. Please try again.')
    } finally {
      setIsExporting(false)
    }
  }

  const generateCSV = (data: any) => {
    const headers = ['Metric', 'Value', 'Category']
    const rows = []

    // Add profile data
    if (data.sections.profile) {
      rows.push(['Username', data.data.profile.login, 'Profile'])
      rows.push(['Name', data.data.profile.name || 'N/A', 'Profile'])
      rows.push(['Followers', data.data.profile.followers, 'Profile'])
      rows.push(['Following', data.data.profile.following, 'Profile'])
      rows.push(['Public Repos', data.data.profile.public_repos, 'Profile'])
    }

    // Add language data
    if (data.sections.languages && data.data.languages) {
      data.data.languages.forEach((lang: any) => {
        rows.push([`${lang.name} (%)`, lang.percentage, 'Languages'])
        rows.push([
          `${lang.name} Experience`,
          lang.experienceLevel,
          'Languages'
        ])
        rows.push([`${lang.name} Trend`, lang.trend, 'Languages'])
      })
    }

    return [headers.join(','), ...rows.map(row => row.join(','))].join('\n')
  }

  const generateMarkdown = (data: any) => {
    let markdown = `# GitHub Analytics Report for @${
      data.data.profile?.login || 'Unknown'
    }\n\n`
    markdown += `Generated on: ${new Date(
      data.generatedAt
    ).toLocaleDateString()}\n\n`

    if (data.sections.profile && data.data.profile) {
      markdown += `## Profile Overview\n\n`
      markdown += `- **Name:** ${data.data.profile.name || 'N/A'}\n`
      markdown += `- **Username:** @${data.data.profile.login}\n`
      markdown += `- **Followers:** ${data.data.profile.followers}\n`
      markdown += `- **Following:** ${data.data.profile.following}\n`
      markdown += `- **Public Repositories:** ${data.data.profile.public_repos}\n\n`
    }

    if (data.sections.languages && data.data.languages) {
      markdown += `## Language Expertise\n\n`
      data.data.languages.forEach((lang: any) => {
        markdown += `### ${lang.name}\n`
        markdown += `- **Usage:** ${lang.percentage.toFixed(1)}%\n`
        markdown += `- **Experience Level:** ${lang.experienceLevel}\n`
        markdown += `- **Trend:** ${lang.trend}\n`
        markdown += `- **Repositories:** ${lang.repositories}\n\n`
      })
    }

    return markdown
  }

  const shareAnalytics = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `GitHub Analytics for ${analytics.user.login}`,
          text: `Check out these detailed GitHub analytics for @${analytics.user.login}`,
          url: window.location.href
        })
      } catch (error) {
        console.log('Share cancelled or failed')
      }
    } else {
      // Fallback - copy to clipboard
      navigator.clipboard.writeText(window.location.href)
      alert('Link copied to clipboard!')
    }
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          variant='outline'
          size='sm'
          className='bg-gray-900 border-gray-700 text-gray-100 hover:bg-gray-800 hover:text-white transition-all duration-200 group'
          data-testid='button-export'
        >
          <Download className='w-4 h-4 mr-2 transition-transform group-hover:scale-110' />
          Export & Share
        </Button>
      </DialogTrigger>
      <DialogContent className='max-w-2xl bg-gray-900 border-gray-700 text-gray-100'>
        <DialogHeader>
          <DialogTitle className='text-xl font-bold text-white flex items-center gap-2'>
            <Sparkles className='w-5 h-5 text-blue-400' />
            Export Analytics Report
          </DialogTitle>
          <DialogDescription className='text-gray-400'>
            Generate a comprehensive report of {analytics.user.login}'s GitHub
            analytics
          </DialogDescription>
        </DialogHeader>

        <div className='space-y-6 py-2'>
          {/* Export Format Selection */}
          <div className='space-y-2'>
            <Label className='text-sm font-medium text-gray-300'>
              Export Format
            </Label>
            <Select
              value={exportFormat}
              onValueChange={(value: any) => setExportFormat(value)}
            >
              <SelectTrigger className='bg-gray-800 border-gray-700 text-gray-200 focus:ring-blue-500'>
                <SelectValue placeholder='Select format' />
              </SelectTrigger>
              <SelectContent className='bg-gray-800 border-gray-700 text-gray-200'>
                <SelectItem
                  value='json'
                  className='focus:bg-gray-700 focus:text-white'
                >
                  JSON - Developer Friendly
                </SelectItem>
                <SelectItem
                  value='csv'
                  className='focus:bg-gray-700 focus:text-white'
                >
                  CSV - Spreadsheet Compatible
                </SelectItem>
                <SelectItem
                  value='markdown'
                  className='focus:bg-gray-700 focus:text-white'
                >
                  Markdown - Documentation
                </SelectItem>
                <SelectItem
                  value='pdf'
                  className='focus:bg-gray-700 focus:text-white'
                >
                  PDF - Professional Report (Coming Soon)
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Section Selection */}
          <div className='space-y-3'>
            <Label className='text-sm font-medium text-gray-300'>
              Include Sections
            </Label>
            <div className='grid grid-cols-2 gap-3 p-3 bg-gray-800/50 rounded-lg border border-gray-700'>
              {Object.entries(exportSections).map(([key, checked]) => (
                <div key={key} className='flex items-center space-x-2'>
                  <Checkbox
                    id={key}
                    checked={checked}
                    onCheckedChange={checked =>
                      setExportSections(prev => ({
                        ...prev,
                        [key]: checked as boolean
                      }))
                    }
                    className='data-[state=checked]:bg-blue-500 data-[state=checked]:border-blue-500 border-gray-600'
                  />
                  <Label
                    htmlFor={key}
                    className='text-sm text-gray-300 capitalize cursor-pointer hover:text-white transition-colors'
                  >
                    {key.replace(/([A-Z])/g, ' $1').trim()}
                  </Label>
                </div>
              ))}
            </div>
          </div>

          {/* Export Actions */}
          <div className='flex flex-col sm:flex-row gap-3 pt-2'>
            <Button
              onClick={handleExport}
              disabled={isExporting}
              className='flex-1 bg-blue-600 hover:bg-blue-500 text-white transition-all duration-200 border-blue-500 shadow-lg shadow-blue-500/20'
              data-testid='button-download'
            >
              {isExporting ? (
                <>
                  <div className='w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2'></div>
                  Generating...
                </>
              ) : (
                <>
                  <Download className='w-4 h-4 mr-2' />
                  Download {exportFormat.toUpperCase()}
                </>
              )}
            </Button>

            <Button
              variant='outline'
              onClick={shareAnalytics}
              className='flex-1 bg-transparent border-gray-600 text-gray-300 hover:bg-gray-800 hover:text-white hover:border-gray-500'
              data-testid='button-share'
            >
              <Share className='w-4 h-4 mr-2' />
              Share Link
            </Button>
          </div>

          {/* Quick Actions */}
          <div className='border-t border-gray-700 pt-4 mt-2'>
            <p className='text-sm text-gray-400 mb-3'>Quick Actions</p>
            <div className='flex gap-2'>
              <Button
                variant='ghost'
                size='sm'
                onClick={() => window.print()}
                className='text-gray-400 hover:text-white hover:bg-gray-800'
                data-testid='button-print'
              >
                <Printer className='w-4 h-4 mr-2' />
                Print
              </Button>
              <Button
                variant='ghost'
                size='sm'
                onClick={() => {
                  const subject = `GitHub Analytics Report for ${analytics.user.login}`
                  const body = `Check out these detailed GitHub analytics:\n\n${window.location.href}`
                  window.open(
                    `mailto:?subject=${encodeURIComponent(
                      subject
                    )}&body=${encodeURIComponent(body)}`
                  )
                }}
                className='text-gray-400 hover:text-white hover:bg-gray-800'
                data-testid='button-email'
              >
                <Mail className='w-4 h-4 mr-2' />
                Email
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
