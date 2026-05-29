import { Firecrawl } from 'firecrawl'

let client: Firecrawl | undefined

/**
 * Returns a lazily-instantiated Firecrawl client.
 *
 * Reads the API key from `FIRECRAWL_API_KEY`. This must only be called from
 * server-side code (route handlers, server actions, tools) so the key is
 * never exposed to the browser.
 */
export function getFirecrawl(): Firecrawl {
  if (!client) {
    const apiKey = process.env.FIRECRAWL_API_KEY
    if (!apiKey) {
      throw new Error('FIRECRAWL_API_KEY is not set')
    }
    client = new Firecrawl({ apiKey })
  }
  return client
}
