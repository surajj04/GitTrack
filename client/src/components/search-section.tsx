import { useState } from 'react'
import { useLocation } from 'wouter'

interface SearchSectionProps {
  onSearch: (username: string) => void
  initialValue?: string
}

export function SearchSection ({
  onSearch,
  initialValue = ''
}: SearchSectionProps) {
  const [, setLocation] = useLocation()
  const [username, setUsername] = useState(initialValue)
  const [isFocused, setIsFocused] = useState(false)

  const handleSearch = () => {
    if (username.trim()) {
      onSearch(username.trim())
      setLocation(`/user/${username.trim()}`)
    }
  }

  const handleExampleSearch = (exampleUsername: string) => {
    setUsername(exampleUsername)
    onSearch(exampleUsername)
    setLocation(`/user/${exampleUsername}`)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch()
    }
  }

  return (
    <section className='container mx-auto px-4 py-12 md:py-16'>
      <div className='max-w-2xl mx-auto'>
        <div className='text-center mb-10'>
          <div className='inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r from-primary to-chart-5 mb-6 shadow-lg'>
            <svg
              xmlns='http://www.w3.org/2000/svg'
              className='h-8 w-8 text-white'
              viewBox='0 0 20 20'
              fill='currentColor'
            >
              <path
                fillRule='evenodd'
                d='M12.316 3.051a1 1 0 01.633 1.265l-4 12a1 1 0 11-1.898-.632l4-12a1 1 0 011.265-.633zM5.707 6.293a1 1 0 010 1.414L3.414 10l2.293 2.293a1 1 0 11-1.414 1.414l-3-3a1 1 0 010-1.414l3-3a1 1 0 011.414 0zm8.586 0a1 1 0 011.414 0l3 3a1 1 0 010 1.414l-3 3a1 1 0 11-1.414-1.414L16.586 10l-2.293-2.293a1 1 0 010-1.414z'
                clipRule='evenodd'
              />
            </svg>
          </div>
          <h2 className='text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-chart-5 bg-clip-text text-transparent'>
            Discover GitHub Insights
          </h2>
          <p className='text-muted-foreground text-lg max-w-md mx-auto'>
            Enter any public GitHub username to view comprehensive analytics and
            statistics
          </p>
        </div>

        <div
          className={`gradient-border rounded-xl transition-all duration-300 ${
            isFocused ? 'ring-2 ring-primary/20 scale-[1.01]' : ''
          }`}
        >
          <div className='p-1'>
            <div className='relative'>
              <div className='absolute left-4 top-1/2 transform -translate-y-1/2'>
                <svg
                  xmlns='http://www.w3.org/2000/svg'
                  className='h-5 w-5 text-muted-foreground'
                  viewBox='0 0 20 20'
                  fill='currentColor'
                >
                  <path
                    fillRule='evenodd'
                    d='M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z'
                    clipRule='evenodd'
                  />
                </svg>
              </div>
              <input
                type='text'
                placeholder='Enter GitHub username (e.g., octocat)'
                value={username}
                onChange={e => setUsername(e.target.value)}
                onKeyPress={handleKeyPress}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                className='w-full px-4 py-4 pl-12 bg-background border-0 rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 shadow-sm'
                data-testid='input-github-username'
              />
              <button
                onClick={handleSearch}
                disabled={!username.trim()}
                className='absolute right-2 top-1/2 transform -translate-y-1/2 px-6 py-2 bg-gradient-to-r from-primary to-chart-5 text-primary-foreground rounded-md hover:opacity-90 transition-all duration-200 font-medium shadow-md disabled:opacity-50 disabled:cursor-not-allowed'
                data-testid='button-analyze'
              >
                Analyze
              </button>
            </div>
          </div>
        </div>

        <div className='mt-8 flex flex-col items-center'>
          <p className='text-sm text-muted-foreground mb-3'>
            Try these examples:
          </p>
          <div className='flex flex-wrap gap-3 justify-center'>
            {['torvalds', 'octocat', 'gaearon', 'sindresorhus'].map(example => (
              <button
                key={example}
                onClick={() => handleExampleSearch(example)}
                className='px-4 py-2 bg-muted/60 hover:bg-accent text-muted-foreground rounded-full text-sm transition-all duration-200 hover:scale-105 shadow-sm'
                data-testid={`button-example-${example}`}
              >
                {example}
              </button>
            ))}
          </div>
        </div>

        <div className='mt-12 text-center'>
          <p className='text-xs text-muted-foreground/70'>
            Analyze contribution graphs, repository statistics, and coding
            activity
          </p>
        </div>
      </div>
    </section>
  )
}
