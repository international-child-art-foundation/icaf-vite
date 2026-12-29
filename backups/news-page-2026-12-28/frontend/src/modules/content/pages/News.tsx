import { NewsList } from '@/modules/content/components/news/NewsList';
import { Link } from 'react-router-dom';
import { Seo } from '@/modules/content/components/shared/Seo';

const newsMetadata = {
  title: 'ICAF News — Latest Updates, Stories & Announcements',
  description:
    'Stay up to date with the latest news, stories, and announcements from the International Child Art Foundation and our global arts education programs.',
  path: '/news-events/news',
};

export const News = () => {
  return (
    <>
      <Seo {...newsMetadata} />
      <div className="mx-auto w-full max-w-6xl px-6 py-10 md:py-16">
        <nav aria-label="Breadcrumb" className="mb-8 text-sm text-slate-600">
          <ol className="flex flex-wrap items-center gap-3">
            <li>
              <Link to="/" className="underline-offset-4 hover:underline">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page">News</li>
          </ol>
        </nav>
        <header className="mb-9">
          <p className="text-primary text-xs font-bold uppercase tracking-[0.18em]">
            The latest from ICAF
          </p>
          <h1 className="text-primary font-montserrat my-4 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            <span className="sr-only">ICAF News: </span>Small voices.
            <br />
            Big stories.
          </h1>
          <p className="max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
            News, ideas, and moments celebrating children's creativity around
            the world.
          </p>
          <div aria-hidden="true" className="mt-6 flex gap-1.5">
            {[
              'bg-secondary-blue',
              'bg-secondary-green',
              'bg-secondary-yellow',
              'bg-secondary-pink',
              'bg-secondary-purple',
            ].map((color) => (
              <span key={color} className={`h-1 w-8 rounded-full ${color}`} />
            ))}
          </div>
        </header>
        <NewsList />
      </div>
    </>
  );
};
