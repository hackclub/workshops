'use client'
// Counts visits: Plausible, FullStory and Vercel's own numbers. Only the built site loads it, not `bun run dev`.
import { Analytics as VercelAnalytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import Script from 'next/script'
import FullStory from 'react-fullstory'

export const Analytics = () => (
  <>
    <Script
      defer
      data-domain="workshops.hackclub.com"
      src="https://plausible.io/js/plausible.js"
    />
    <FullStory org="ARN0J" />
    <SpeedInsights />
    <VercelAnalytics />
  </>
)
