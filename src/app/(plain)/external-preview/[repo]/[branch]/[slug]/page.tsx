import { Preview, previewMetadata } from '../../../../../../components/Preview';

export const metadata = previewMetadata;

export default async function Page({ params }: { params: Promise<{ repo: string; branch: string; slug: string }> }) {
  const { repo, ...rest } = await params;
  return <Preview owner={repo} {...rest} />;
}
