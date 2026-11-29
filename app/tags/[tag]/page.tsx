import { notFound } from 'next/navigation'
import { FiArrowLeft } from 'react-icons/fi'
import CustomLink from 'app/components/ui/CustomLink'
import { formatDate, getAllTags, getPostsByTag } from 'app/lib/notes'

export async function generateStaticParams() {
  return getAllTags().map((tag) => ({ tag: tag.slug }))
}

export async function generateMetadata({ params }) {
  const { tag } = await params
  const found = getAllTags().find((t) => t.slug === tag)
  if (!found) notFound()
  return {
    title: `#${found.label}`,
    description: `Notes tagged ${found.label}`
  }
}

export default async function TagPage({ params }) {
  const { tag } = await params
  const found = getAllTags().find((t) => t.slug === tag)
  const posts = getPostsByTag(tag)

  if (!found || posts.length === 0) notFound()

  return (
    <section>
      <CustomLink
        href='/tags'
        target='_self'
        className='mb-4 inline-flex items-center gap-2 text-sm text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100'
      >
        <FiArrowLeft />
        <span>All tags</span>
      </CustomLink>

      <h1 className='font-kosugi-maru font-semibold text-2xl mb-4 leading-normal tracking-wide'>
        #{found.label} · {posts.length} {posts.length === 1 ? 'post' : 'posts'}
      </h1>

      <ul className='space-y-6'>
        {posts.map((post) => (
          <li key={post.slug}>
            <CustomLink href={`/${post.slug}`} className='group block'>
              <time
                dateTime={post.metadata.publishedAt}
                className='text-xs tabular-nums text-neutral-600 dark:text-neutral-400'
              >
                {formatDate(post.metadata.publishedAt)}
              </time>
              <h3 className='font-libre-baskerville text-[18px] leading-snug transition-colors group-hover:text-secondary-green dark:group-hover:text-primary-green'>
                {post.metadata.title}
              </h3>
              {post.metadata.summary && (
                <p className='mt-1 line-clamp-2 max-w-[58ch] text-[15px] text-neutral-600 dark:text-neutral-400'>
                  {post.metadata.summary}
                </p>
              )}
            </CustomLink>
          </li>
        ))}
      </ul>
    </section>
  )
}
