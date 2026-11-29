import { notFound } from 'next/navigation'
import { CustomMDX } from 'app/components/mdx'

import { baseUrl } from 'app/sitemap'
import { metaData } from 'app/lib/config'
import { formatDate, getBlogPosts, slugifyTag, getPostTags } from 'app/lib/notes'
import { FiArrowLeft } from 'react-icons/fi'
import CustomLink from 'app/components/ui/CustomLink'

export async function generateStaticParams() {
  let posts = getBlogPosts()

  return posts.map((post) => ({
    slug: post.slug
  }))
}

export async function generateMetadata({ params }) {
  let { slug } = await params
  let post = getBlogPosts().find((post) => post.slug === slug)

  if (!post || post.metadata.published === 'false') {
    notFound()
  }

  let {
    title,
    publishedAt: publishedTime,
    lastUpdated,
    summary: description,
    image
  } = post.metadata
  let ogImage = image ? image : `${baseUrl}/og?title=${encodeURIComponent(title)}`

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: 'article',
      publishedTime,
      modifiedTime: lastUpdated || publishedTime,
      url: `${baseUrl}/${post.slug}`,
      images: [{ url: ogImage }]
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage]
    }
  }
}

export default async function Blog({ params }) {
  let { slug } = await params
  let post = getBlogPosts().find((post) => post.slug === slug)

  if (!post || post.metadata.published === 'false') {
    notFound()
  }

  return (
    <section>
      <script
        type='application/ld+json'
        suppressHydrationWarning
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BlogPosting',
            headline: post.metadata.title,
            datePublished: post.metadata.publishedAt,
            dateModified: post.metadata.publishedAt,
            description: post.metadata.summary,
            image: post.metadata.image
              ? `${baseUrl}${post.metadata.image}`
              : `/og?title=${encodeURIComponent(post.metadata.title)}`,
            url: `${baseUrl}/${post.slug}`,
            author: {
              '@type': 'Person',
              name: metaData.name
            }
          })
        }}
      />
      <CustomLink
        href='../'
        target='_self'
        className='group mb-4 inline-flex items-center gap-2 text-sm text-neutral-600 transition-colors hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100'
      >
        <FiArrowLeft />
        <span>Back</span>
      </CustomLink>
      <h1 className='font-libre-baskerville font-semibold text-2xl flex flex-col leading-normal tracking-wide'>
        {post.metadata.title}
      </h1>
      <div className='flex flex-col mt-2 mb-8 text-medium'>
        <p className='text-sm text-neutral-600 dark:text-neutral-400'>
          Published: {formatDate(post.metadata.publishedAt)}
        </p>
        {post.metadata.lastUpdated && (
          <p className='text-sm text-neutral-600 dark:text-neutral-400'>
            Updated: {formatDate(post.metadata.lastUpdated ?? post.metadata.publishedAt)}
          </p>
        )}
        {getPostTags(post).length > 0 && (
          <div className='  '> 
          <span className='text-xs text-neutral-600 dark:text-neutral-400 '>Tags:{" "}</span>
            {getPostTags(post).map((tag) => (
              <CustomLink
                key={tag}
                href={`/tags/${slugifyTag(tag)}`}
                className='text-xs text-neutral-600 dark:text-neutral-400 hover:text-secondary-green dark:hover:text-primary-green'
              >
                #{tag}・
              </CustomLink>
            ))}
          </div>
        )}
      </div>
      <article className='prose'>
        <CustomMDX source={post.content} />
      </article>
    </section>
  )
}
