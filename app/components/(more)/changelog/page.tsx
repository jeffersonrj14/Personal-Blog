import { changelog } from 'app/lib/constants'

export const metadata = {
  title: 'Changelog',
  description: 'Updates and new features of this Site'
}

export default function ChangelogPage() {
  const sortedChangelog = [...changelog].sort((a, b) => {
    return new Date(b.date).getTime() - new Date(a.date).getTime() // Latest date first
  })

  return (
    <section>
      <div className='mb-4'>
        <h1 className='font-libre-baskerville font-semibold text-2xl flex flex-col leading-normal tracking-wide'>
          Changelog
        </h1>
        <p className='text-base font-medium text-balance'>Updates of this Site</p>
      </div>
      <div className='space-y-8'>
        {sortedChangelog.map((entry) => (
          <div key={entry.version}>
            <div className='flex items-center justify-between flex-wrap'>
              <h2 className='text-xl font-semibold'>{entry.version}</h2>
              <span className='text-sm text-gray-500 dark:text-gray-400'>
                {new Date(entry.date).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric'
                })}
              </span>
            </div>
            <ul className='list-disc ml-5 mt-2 space-y-1 text-neutral-700 dark:text-neutral-300'>
              {entry.changes.map((change, i) => (
                <li key={i}>{change}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
