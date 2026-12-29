import { NewsListItem } from '@icaf/shared';
import { useCallback, useEffect, useState } from 'react';
import { PublicNewsItem } from './PublicNewsItem';
import { listNews } from '@/api/public';
import { Button } from '@/shared/components/ui/button';

export const NewsList = () => {
  const [newsList, setNewsList] = useState<NewsListItem[]>([]);
  const [lastKey, setLastKey] = useState<string | undefined>();
  const [hasMore, setHasMore] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const loadNews = useCallback((nextKey?: string) => {
    setLoading(true);
    setError(false);
    listNews({ limit: 50, ...(nextKey ? { last_key: nextKey } : {}) })
      .then((response) => {
        setNewsList((current) =>
          nextKey ? [...current, ...response.news] : response.news,
        );
        setLastKey(response.last_key);
        setHasMore(Boolean(response.has_more && response.last_key));
      })
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    loadNews();
  }, [loadNews]);

  return (
    <section aria-label="News stories" aria-busy={loading}>
      {newsList[0] && <PublicNewsItem newsItem={newsList[0]} featured />}
      {newsList.length > 1 && (
        <>
          <div className="mt-9 flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-200 pb-4">
            <h2 className="font-montserrat text-xl font-bold text-slate-800">
              Latest news
            </h2>
            <p className="text-sm text-slate-600">
              Stories &amp; conversations
            </p>
          </div>
          <div className="divide-y divide-slate-200">
            {newsList.slice(1).map((newsItem) => (
              <PublicNewsItem key={newsItem.news_sk} newsItem={newsItem} />
            ))}
          </div>
        </>
      )}
      {loading && (
        <p role="status" className="py-6 text-sm text-slate-600">
          Loading news…
        </p>
      )}
      {error && (
        <div role="alert" className="py-6 text-sm text-slate-600">
          <p className="mb-3">We couldn't load the news. Please try again.</p>
          <Button
            type="button"
            variant="outline"
            disabled={loading}
            onClick={() => loadNews(newsList.length ? lastKey : undefined)}
          >
            Try again
          </Button>
        </div>
      )}
      {!loading && !error && newsList.length === 0 && (
        <p className="py-6 text-slate-600">
          Check back soon for the latest news from ICAF.
        </p>
      )}
      {hasMore && (
        <div className="mt-4 flex justify-center">
          <Button
            type="button"
            variant="outline"
            onClick={() => loadNews(lastKey)}
            disabled={loading}
          >
            {loading ? 'Loading…' : 'Load more news'}
          </Button>
        </div>
      )}
    </section>
  );
};
