// Prebuild guard: ensure VITE_API_BASE_URL is set for non-dev builds
// Exits with error if VITE_API_BASE_URL is not set and we're not in dev mode

const isDev = process.argv.includes('dev') ||
  process.env.npm_lifecycle_event?.includes('dev') ||
  process.env.NODE_ENV === 'development'

const apiBaseUrl = process.env.VITE_API_BASE_URL

if (!isDev && !apiBaseUrl) {
  console.error('ERROR: VITE_API_BASE_URL must be set for production builds')
  console.error('Set it in your environment or .env file')
  process.exit(1)
}

if (apiBaseUrl) {
  console.log(`VITE_API_BASE_URL is set: ${apiBaseUrl}`)
} else if (isDev) {
  console.log('VITE_API_BASE_URL not set - using default (dev mode)')
}

process.exit(0)