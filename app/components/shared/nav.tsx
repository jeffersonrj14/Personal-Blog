'use client'

import { ThemeSwitch } from './theme-switch'

export function Navbar() {
  return (
    <div className='fixed top-4 left-1/2 -translate-x-1/2 z-50 max-w-172.5 w-full px-4 sm:px-6 lg:px-8'>
      <nav className='rounded-full bg-primary-light/80 dark:bg-primary-dark/80 backdrop-blur-md shadow-lg ring-1 ring-black/10 dark:ring-white/10'>
        <ul className='flex items-center justify-center gap-1 px-3 py-2 text-sm font-medium text-gray-800 dark:text-gray-200'>
          <li>
            <ThemeSwitch />
          </li>
        </ul>
      </nav>
    </div>
  )
}
