import PageHero from '@/components/PageHero';
import NearestPages from '@/components/recover/NearestPages';

export const metadata = {
  title: 'Page not found | Swalook',
  description: 'This page does not exist or has moved. Search Swalook or go back to the home page.',
};

export default function NotFound() {
  return (
    <PageHero
      title="This page has drifted away"
      description="The address may be old, or a letter may be missing. The rest of Swalook is right here."
      tools={['comb', 'mirror']}
      next="var(--w6)"
    >
      <NearestPages />
    </PageHero>
  );
}
