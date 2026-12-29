import type { NewsListItem } from '@icaf/shared';
import { ArrowUpRight, Headphones, Newspaper } from 'lucide-react';

// Public-page presentation only. The admin tool keeps its existing NewsItem.
export function PublicNewsItem({
  newsItem,
  featured = false,
}: {
  newsItem: NewsListItem;
  featured?: boolean;
}) {
  const title = newsItem.body || newsItem.source || 'News item';
  const href = newsItem.link || newsItem.src;
  const audio = newsItem.kind === 'audio';
  const Icon = audio ? Headphones : Newspaper;
  const Heading = featured ? 'h2' : 'h3';
  const metadata = [
    { key: 'source', value: newsItem.source },
    { key: 'place', value: newsItem.place },
    { key: 'date', value: newsItem.date },
  ].filter(({ value }) => Boolean(value));
  const content = (
    <>
      <div
        className={
          featured
            ? 'text-primary text-xs font-bold uppercase tracking-[0.16em]'
            : 'text-primary flex items-center gap-2 pt-1 text-xs font-semibold uppercase tracking-wide'
        }
      >
        {featured ? (
          'In the spotlight'
        ) : (
          <>
            <Icon size={15} aria-hidden="true" />
            {audio ? 'Audio' : 'Article'}
          </>
        )}
      </div>
      <div className="min-w-0">
        <Heading
          className={`font-montserrat break-words font-semibold tracking-tight text-slate-800 ${featured ? 'mb-4 mt-3 max-w-3xl text-2xl leading-snug md:text-3xl' : 'mb-2 text-lg leading-relaxed'} ${href ? 'group-hover:text-primary group-hover:underline group-hover:underline-offset-4' : ''}`}
        >
          {title}
        </Heading>
        <p className="flex flex-wrap gap-x-2 gap-y-1 text-sm text-slate-600">
          {metadata.map(({ key, value }, index) => (
            <span key={key} className="min-w-0 break-words">
              {index > 0 && (
                <span aria-hidden="true" className="mr-2">
                  ·
                </span>
              )}
              {value}
            </span>
          ))}
        </p>
        {featured && href && (
          <span className="text-primary mt-6 inline-flex items-center gap-2 text-sm font-bold">
            {audio ? 'Listen to the conversation' : 'Read the story'}
            <ArrowUpRight size={18} aria-hidden="true" />
          </span>
        )}
      </div>
      {!featured && href && (
        <ArrowUpRight
          className="text-primary mt-1"
          size={20}
          aria-hidden="true"
        />
      )}
      {href && <span className="sr-only">Opens in a new tab</span>}
    </>
  );
  const className = featured
    ? 'group block rounded-xl border-l-4 border-primary bg-primary/5 p-6 sm:p-8'
    : 'group grid grid-cols-[1fr_auto] items-start gap-x-4 gap-y-2 py-6 sm:grid-cols-[100px_1fr_20px] [&>div:first-child]:col-span-full sm:[&>div:first-child]:col-span-1';

  return (
    <article>
      {href ? (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={`${className} focus-visible:outline-primary rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4`}
        >
          {content}
        </a>
      ) : (
        <div className={className}>{content}</div>
      )}
    </article>
  );
}
