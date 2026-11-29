import { baseUrl } from 'app/sitemap'
import { getBlogPosts } from 'app/lib/notes'
import { changelog } from 'app/lib/constants'

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

export async function GET() {
  let allBlogs = await getBlogPosts()

  const itemsXml = allBlogs
    .sort((a, b) => {
      if (new Date(a.metadata.publishedAt) > new Date(b.metadata.publishedAt)) {
        return -1
      }
      return 1
    })
    .map(
      (post) =>
        `<item>
      <title>${escapeXml(post.metadata.title)}</title>
      <link>${escapeXml(`${baseUrl}/notes/${post.slug}`)}</link>
      <description>${escapeXml(post.metadata.summary || '')}</description>
      <pubDate>${new Date(post.metadata.publishedAt).toUTCString()}</pubDate>
      ${
        post.metadata.lastUpdated
          ? `<lastBuildDate>${new Date(post.metadata.lastUpdated).toUTCString()}</lastBuildDate>`
          : ''
      }
    </item>`
    )
    .join('\n')

  const mostRecentBlogUpdate = allBlogs.reduce((latest, post) => {
    const date = post.metadata.lastUpdated || post.metadata.publishedAt
    return new Date(date) > new Date(latest) ? date : latest
  }, allBlogs[0].metadata.publishedAt)

  // Get the most recent date from changelog
  const mostRecentChangelogDate = changelog.reduce((latest, entry) => {
    return new Date(entry.date) > new Date(latest) ? entry.date : latest
  }, changelog[0].date)

  // Use whichever is more recent
  const mostRecentUpdate =
    new Date(mostRecentChangelogDate) > new Date(mostRecentBlogUpdate)
      ? mostRecentChangelogDate
      : mostRecentBlogUpdate

  const rssFeed = `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0">
  <channel>
    <title>RJ's Blog</title>
    <link>${baseUrl}</link>
    <description>This is RJ's RSS feed</description>
    <lastBuildDate>${new Date(mostRecentUpdate).toUTCString()}</lastBuildDate>
    ${itemsXml}
  </channel>
</rss>`

  return new Response(rssFeed, {
    headers: {
      'Content-Type': 'text/xml'
    }
  })
}
