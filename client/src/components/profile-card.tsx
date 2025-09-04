import type { GitHubUser } from '@shared/schema'

interface ProfileCardProps {
  user: GitHubUser
}

export function ProfileCard ({ user }: ProfileCardProps) {
  const joinDate = new Date(user.created_at).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })

  const formatNumber = (num: number) => {
    if (num >= 1000000) {
      return `${(num / 1000000).toFixed(1)}M`
    } else if (num >= 1000) {
      return `${(num / 1000).toFixed(1)}k`
    }
    return num.toString()
  }

  return (
    <div
      className='border border-gray-700 rounded-xl p-6 stat-card shadow-lg'
      data-testid='card-profile'
    >
      <div className='flex flex-col items-center text-center'>
        {/* Avatar with decorative elements */}
        <div className='relative mb-5'>
          <div className='absolute -inset-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full opacity-75 blur-sm'></div>
          <img
            src={user.avatar_url}
            alt={`${user.login}'s avatar`}
            className='relative w-32 h-32 rounded-full border-4 border-gray-800 z-10'
            data-testid='img-avatar'
          />
        </div>
        {/* Name and username */}
        <h3
          className='text-2xl font-bold text-white mb-1'
          data-testid='text-name'
        >
          {user.name || user.login}
        </h3>
        <p
          className='text-blue-400 font-mono text-lg mb-3 flex items-center'
          data-testid='text-username'
        >
          <span className='text-gray-400 mr-1'>@</span>
          {user.login}
        </p>
        {/* Bio */}
        {user.bio && (
          <p
            className='text-gray-300 mb-5 px-4 leading-relaxed'
            data-testid='text-bio'
          >
            {user.bio}
          </p>
        )}
        {/* Metadata with icons */}
        <div className='flex flex-wrap justify-center gap-4 mb-5'>
          {user.location && (
            <div
              className='flex items-center text-gray-400'
              data-testid='text-location'
            >
              <svg
                className='w-4 h-4 mr-1.5 text-gray-500'
                fill='currentColor'
                viewBox='0 0 20 20'
                xmlns='http://www.w3.org/2000/svg'
              >
                <path
                  fillRule='evenodd'
                  d='M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z'
                  clipRule='evenodd'
                ></path>
              </svg>
              <span className='text-sm'>{user.location}</span>
            </div>
          )}

          <div
            className='flex items-center text-gray-400'
            data-testid='text-join-date'
          >
            <svg
              className='w-4 h-4 mr-1.5 text-gray-500'
              fill='currentColor'
              viewBox='0 0 20 20'
              xmlns='http://www.w3.org/2000/svg'
            >
              <path
                fillRule='evenodd'
                d='M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z'
                clipRule='evenodd'
              ></path>
            </svg>
            <span className='text-sm'>Joined {joinDate}</span>
          </div>

          {user.company && (
            <div
              className='flex items-center text-gray-400'
              data-testid='text-company'
            >
              <svg
                className='w-4 h-4 mr-1.5 text-gray-500'
                fill='currentColor'
                viewBox='0 0 20 20'
                xmlns='http://www.w3.org/2000/svg'
              >
                <path
                  fillRule='evenodd'
                  d='M4 4a2 2 0 012-2h8a2 2 0 012 2v12a1 1 0 110 2h-3a1 1 0 01-1-1v-2a1 1 0 00-1-1H9a1 1 0 00-1 1v2a1 1 0 01-1 1H4a1 1 0 110-2V4zm3 1h2v2H7V5zm2 4H7v2h2V9zm2-4h2v2h-2V5zm2 4h-2v2h2V9z'
                  clipRule='evenodd'
                ></path>
              </svg>
              <span className='text-sm'>{user.company.replace(/^@/, '')}</span>
            </div>
          )}
        </div>
        <div className='grid grid-cols-2 gap-5 w-full max-w-xs'>
          <div
            className='text-center bg-gray-800/50 py-3 rounded-lg border border-gray-700 transition-all hover:bg-gray-800/70'
            data-testid='stat-followers'
          >
            <div className='text-2xl font-bold text-white'>
              {formatNumber(user.followers)}
            </div>
            <div className='text-sm text-gray-400 mt-1'>Followers</div>
          </div>
          <div
            className='text-center bg-gray-800/50 py-3 rounded-lg border border-gray-700 transition-all hover:bg-gray-800/70'
            data-testid='stat-following'
          >
            <div className='text-2xl font-bold text-white'>
              {formatNumber(user.following)}
            </div>
            <div className='text-sm text-gray-400 mt-1'>Following</div>
          </div>
        </div>
        {/* Public repos if available */}
        {user.public_repos !== undefined && (
          <div className='mt-5 text-center bg-blue-900/20 py-2 px-4 rounded-full border border-blue-800/30'>
            <div className='text-sm text-blue-300'>
              <span className='font-medium'>{user.public_repos}</span> Public
              Repositories
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
