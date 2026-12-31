import { Preview, previewMetadata } from '../../../../../components/Preview'

export const metadata = previewMetadata
// Seconds. The Markdown library is slow on some hostile files, so a preview that takes this long is cut off.
export const maxDuration = 15

export default async function Page({
  params
}: {
  params: Promise<{ branch: string; slug: string }>
}) {
  return <Preview owner="hackclub" {...await params} />
}
