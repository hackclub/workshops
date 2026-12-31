import { Preview, previewMetadata } from '../../../../../components/Preview'

export const metadata = previewMetadata

export default async function Page({
  params
}: {
  params: Promise<{ branch: string; slug: string }>
}) {
  return <Preview owner="hackclub" {...await params} />
}
