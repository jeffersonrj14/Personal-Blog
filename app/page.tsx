import CustomLink from 'app/components/ui/CustomLink'
import { getBlogPosts, formatDate } from 'app/lib/notes'

export const metadata = {
  title: 'Notes',
  description: 'Read my collection of posts and the things that interest me'
}

export default function Page() {
  const posts = getBlogPosts()
    .filter((post) => post.metadata.published !== 'false')
    .sort((a, b) => (new Date(a.metadata.publishedAt) > new Date(b.metadata.publishedAt) ? -1 : 1))

  return (
    <section aria-labelledby='notes-label'>
      <div className='mb-4'>
        <h1 className='font-kosugi-maru font-semibold text-2xl flex flex-col leading-normal tracking-wide'>
          Notes · {posts.length} posts
        </h1>
      </div>
      {posts.map((post) => (
        <CustomLink
          key={post.slug}
          href={`/${post.slug}`}
          className='group grid sm:grid-cols-[100px_1fr] transition-opacity duration-200 hover:opacity-90'
        >
          <time
            dateTime={post.metadata.publishedAt}
            className='hidden sm:block pr-5 pt-1 text-right font-medium text-xs tabular-nums text-neutral-600 dark:text-neutral-400'
          >
            {formatDate(post.metadata.publishedAt)}
          </time>

          <div className='relative pb-8 sm:border-l sm:pl-6 border-[#c8c1ae] dark:border-[#4a4239]'>
            <span
              aria-hidden='true'
              className='hidden sm:block absolute -left-1.25 top-1.75 h-2.25 w-2.25 rounded-full border border-neutral-400 bg-white dark:border-neutral-100 dark:bg-neutral-950 transition-colors duration-200 group-hover:border-secondary-green group-hover:bg-secondary-green dark:group-hover:border-primary-green dark:group-hover:bg-primary-green'
            />

            <p className='mb-1 text-xs font-medium tabular-nums text-neutral-600 dark:text-neutral-400 sm:hidden'>
              {formatDate(post.metadata.publishedAt)}
            </p>

            <h3 className='font-libre-baskerville text-[18px] leading-snug text-black dark:text-white transition-colors duration-200 group-hover:text-secondary-green dark:group-hover:text-primary-green'>
              {post.metadata.title}
            </h3>

            {post.metadata.summary && (
              <p className='mt-1 line-clamp-2 max-w-[58ch] font-sans text-[15px] leading-relaxed text-neutral-600 dark:text-neutral-400'>
                {post.metadata.summary}
              </p>
            )}
          </div>
        </CustomLink>
      ))}
    </section>
  )
}
