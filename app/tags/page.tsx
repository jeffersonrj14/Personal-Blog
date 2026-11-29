import CustomLink from 'app/components/ui/CustomLink'
import { getAllTags } from 'app/lib/notes'
import { FiArrowLeft } from 'react-icons/fi'

export const metadata = {
  title: 'Tags',
  description: 'Browse notes by tag'
}

export default function TagsPage() {
  const tags = getAllTags()

  return (
    <section>
      <CustomLink
        href='../'
        target='_self'
        className='group mb-4 inline-flex items-center gap-2 text-sm text-neutral-600 transition-colors hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100'
      >
        <FiArrowLeft />
        <span>Back</span>
      </CustomLink>
      <h1 className='font-kosugi-maru font-semibold text-2xl mb-4 leading-normal tracking-wide'>
        Tags
      </h1>
      <div className='flex flex-wrap gap-2'>
        {tags.map((tag) => (
          <CustomLink
            key={tag.slug}
            href={`/tags/${tag.slug}`}
            className='rounded-full border border-[#c8c1ae] dark:border-[#4a4239] px-3 py-1 text-sm text-neutral-700 dark:text-neutral-300 transition-colors hover:border-secondary-green hover:text-secondary-green dark:hover:border-primary-green dark:hover:text-primary-green'
          >
            #{tag.label} <span className='text-neutral-500'>({tag.count})</span>
          </CustomLink>
        ))}
      </div>
    </section>
  )
}
