import { metaData, footerData } from 'app/lib/config'
import CustomLink from '../ui/CustomLink'
import CustomLinkNoFollow from '../ui/CustomLinkNofollow'

function ArrowIcon() {
  return (
    <svg width='12' height='12' viewBox='0 0 12 12' fill='none' xmlns='http://www.w3.org/2000/svg'>
      <path
        d='M2.07102 11.3494L0.963068 10.2415L9.2017 1.98864H2.83807L2.85227 0.454545H11.8438V9.46023H10.2955L10.3097 3.09659L2.07102 11.3494Z'
        fill='currentColor'
      />
    </svg>
  )
}

export default function Footer() {
  return (
    <footer className='mb-16'>
      <ul className='text-[15.5px] font-noto-sans-jp mt-4 flex flex-col space-x-0 space-y-2 text-neutral-600 md:flex-row md:space-x-4 md:space-y-0 dark:text-neutral-300'>
        {footerData.links.map(({ label, href, nofollow }) => {
          const Link = nofollow ? CustomLinkNoFollow : CustomLink
          return (
            <li key={href}>
              <Link
                className='flex items-center transition-all hover:text-secondary-green dark:hover:text-primary-green'
                href={href}
              >
                <ArrowIcon />
                <p className='ml-2 h-7 inline-flex'>{label}</p>
              </Link>
            </li>
          )
        })}
      </ul>
      <p className='text-sm mt-2 text-neutral-600 dark:text-neutral-300'>
        ©{footerData.startYear} - {new Date().getFullYear()}{' '}
        <span className='no-underline'>
          {metaData.title}
          <span className='hidden sm:inline'>・</span>
          <span className='block sm:inline'>{footerData.copyright}</span>
        </span>
      </p>
    </footer>
  )
}
