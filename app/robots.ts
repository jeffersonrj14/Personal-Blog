import type { MetadataRoute } from 'next'

const aiBots = [
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-User',
  'Claude-SearchBot',
  'CCBot',
  'Google-Extended',
  'Applebot-Extended',
  'Facebookbot',
  'Meta-ExternalAgent',
  'Meta-ExternalFetcher',
  'PerplexityBot',
  'Perplexity-User',
  'Bytespider',
  'Amazonbot',
  'DeepSeekBot',
  'cohere-ai',
  'Baiduspider'
]

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        disallow: '/'
      },
      ...aiBots.map((userAgent) => ({
        userAgent,
        disallow: '/'
      }))
    ]
  }
}
