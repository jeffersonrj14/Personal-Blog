export type ChangelogEntry = {
  date: string // ISO string or yyyy-mm-dd
  version: string // e.g., v1.0.0
  changes: string[] // List of bullet point
}

export const changelog: ChangelogEntry[] = [
  {
    version: 'v0.0.1',
    date: '2026-11-27',
    changes: ['Fork My Personal Site Code']
  },
  {
    version: 'v0.1.0',
    date: '2026-11-29',
    changes: [
      'Removed unnecessary codes and file'
    ]
  }
]