import { Fragment } from 'react';
import Link from 'next/link';
import ArticleCard from '@/components/ArticleCard';
import BooksLibrary from '@/components/BooksLibrary';
import ScientistCard from '@/components/ScientistCard';
import { fetchCategory, fetchArticles } from '@/lib/api';
import type { ArticleListItem, Category } from '@/lib/types';
import { toArticleListItem } from '@/lib/article-list';
import { getCategoryScientists } from '@/lib/article-aeo';
import { categoryOgImage } from '@/lib/category-images';
import { guidesForCategory } from '@/lib/guides';
import { pageTitle } from '@/lib/seo-copy';
import StructuredData from '@/components/StructuredData';
import { absoluteUrl, SITE_NAME } from '@/lib/site';
import { ArrowLeft, Sparkles } from 'lucide-react';

interface CategoryDetailProps {
  params: Promise<{ slug: string }>;
}

// Every category is built ahead of time, so any other slug is a real 404.
export const dynamicParams = false;

export async function generateStaticParams() {
  const { DEMO_CATEGORIES } = await import('@/lib/constants');
  return DEMO_CATEGORIES.map((category) => ({ slug: category.slug }));
}

// Search-facing copy for collections whose short category name says too little on its own.
const COLLECTION_COPY: Record<string, { title: (count: number) => string; heading: string; description: (count: number) => string }> = {
  books: {
    // Competing results lead with a count and "no signup"; both are true here.
    title: (count) => `${count} Free Science Books to Read Online, No Signup`,
    heading: 'Free Science Books',
    description: (count) =>
      `Read guides to ${count} public-domain science classics by Darwin, Newton, Einstein, Faraday and Galileo, each linked to a free, legal edition online.`,
  },
};

function collectionCopy(category: Category, count: number) {
  const copy = COLLECTION_COPY[category.slug];
  return {
    title: copy?.title(count) ?? category.name,
    heading: copy?.heading ?? category.name,
    description: copy?.description(count) ?? category.description,
  };
}

async function getCategoryData(slug: string) {
  const { DEMO_CATEGORIES, selectArticlesForCategory } = await import('@/lib/constants');
  const localCategory = DEMO_CATEGORIES.find((category: Category) => category.slug === slug) || null;
  const localArticles = selectArticlesForCategory(slug).map(toArticleListItem);

  try {
    const [rawCategory, rawArticles] = await Promise.all([
      fetchCategory(slug),
      fetchArticles({ category: slug }),
    ]);

    const remoteCategory = rawCategory as Category | null;
    const remoteArticles = Array.isArray(rawArticles) ? rawArticles as ArticleListItem[] : [];

    if (remoteCategory !== null || localCategory !== null) {
      const category = localCategory && remoteCategory
        ? { ...localCategory, ...remoteCategory }
        : remoteCategory || localCategory;
      const remoteBySlug = new Map(remoteArticles.map((article) => [article.slug, article]));
      const mergedLocal = localArticles.map((article) => {
        const remote = remoteBySlug.get(article.slug);
        if (!remote) return article;
        remoteBySlug.delete(article.slug);
        return { ...article, ...remote };
      });

      return {
        category,
        articles: [...mergedLocal, ...remoteBySlug.values()].map(toArticleListItem),
      };
    }
  } catch {}

  return { category: localCategory, articles: localArticles };
}

export async function generateMetadata({ params }: CategoryDetailProps) {
  const { slug } = await params;
  const { category, articles } = await getCategoryData(slug);
  if (!category) return { title: 'Category Not Found' };
  const { title, heading, description } = collectionCopy(category, articles.length);
  const image = { url: categoryOgImage(slug) ?? absoluteUrl('/og.webp'), alt: `${heading} — Science Knowledge Hub` };
  return {
    title: pageTitle(title, SITE_NAME),
    description,
    alternates: { canonical: `/categories/${slug}` },
    robots: { index: articles.length > 0 && slug !== 'books', follow: true },
    openGraph: {
      type: 'website',
      siteName: SITE_NAME,
      locale: 'en_US',
      url: absoluteUrl(`/categories/${slug}`),
      title,
      description,
      images: [image],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image],
    },
  };
}

export default async function CategoryDetailPage({ params }: CategoryDetailProps) {
  const { slug } = await params;
  const { category, articles } = await getCategoryData(slug);

  if (!category) {
    return (
      <div className="min-h-screen bg-[var(--bg-primary)] flex items-center justify-center px-4 py-20">
        <div className="max-w-md text-center rounded-3xl border border-[var(--border-color)] bg-[var(--bg-card)]/80 p-12 backdrop-blur-xl">
          <Sparkles className="mx-auto h-12 w-12 text-slate-500" />
          <h1 className="mt-4 text-2xl font-bold text-[var(--text-primary)]">Category Not Found</h1>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">The requested scientific category does not exist.</p>
          <Link
            href="/categories"
            className="mt-6 inline-flex h-11 items-center gap-2 rounded-xl bg-gold-500 px-6 text-sm font-semibold text-white transition-colors hover:bg-gold-400"
          >
            Browse Categories
          </Link>
        </div>
      </div>
    );
  }

  const pageUrl = absoluteUrl(`/categories/${slug}`);
  const { heading, description } = collectionCopy(category, articles.length);
  const guides = guidesForCategory(category.slug);
  const relatedScientists = category.slug === 'books' ? [] : getCategoryScientists(category.slug, 8);
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage', '@id': pageUrl, url: pageUrl, name: heading, description, inLanguage: 'en',
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: articles.length,
          itemListElement: articles.slice(0, 50).map((article, index) => ({
            '@type': 'ListItem', position: index + 1, name: article.title, url: absoluteUrl(`/articles/${article.slug}`),
          })),
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: absoluteUrl('/') },
          { '@type': 'ListItem', position: 2, name: 'Categories', item: absoluteUrl('/categories') },
          { '@type': 'ListItem', position: 3, name: heading, item: pageUrl },
        ],
      },
    ],
  };

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] pb-24">
      <StructuredData data={structuredData} />
      {/* Header */}
      <div className="relative overflow-hidden border-b border-[var(--border-color)] bg-gradient-to-b from-[var(--bg-card)] via-[var(--bg-secondary)] to-[var(--bg-primary)] py-16 sm:py-20">
        <div
          className="pointer-events-none absolute right-1/4 top-0 h-96 w-96 rounded-full opacity-20 blur-[130px]"
          style={{ backgroundColor: category.color }}
        />

        <div className="relative z-10 mx-auto max-w-[1550px] 2xl:max-w-[1720px] px-4 sm:px-6 lg:px-10">
          <Link
            href="/categories"
            className="inline-flex items-center gap-2 text-sm font-semibold text-gold-400 transition-colors hover:text-gold-300 mb-8"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>All Categories</span>
          </Link>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 sm:gap-8">
            <div
              className="flex h-20 w-20 sm:h-24 sm:w-24 shrink-0 items-center justify-center rounded-3xl border border-[var(--border-color)] text-4xl sm:text-5xl shadow-2xl"
              style={{
                backgroundColor: `${category.color}20`,
                boxShadow: `0 0 35px ${category.color}35`,
              }}
            >
              {category.icon}
            </div>

            <div>
              <h1
                className="text-4xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-6xl"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                {heading}
              </h1>
              <p className="mt-3 text-lg sm:text-xl text-[var(--text-secondary)] max-w-3xl leading-relaxed">{description}</p>
              {guides.length > 0 && (
                <p className="mt-4 text-sm sm:text-base text-[var(--text-secondary)]">
                  Start here:{' '}
                  {guides.map((guide, index) => (
                    <Fragment key={guide.slug}>
                      {index > 0 && ' · '}
                      <Link href={`/guides/${guide.slug}`} className="font-semibold text-gold-400 transition-colors hover:text-gold-300">
                        {guide.title}
                      </Link>
                    </Fragment>
                  ))}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Articles / Books Grid */}
      <div className="mx-auto max-w-[1550px] 2xl:max-w-[1720px] px-4 pt-12 sm:px-6 lg:px-10">
        {category.slug === 'books' ? (
          <BooksLibrary books={articles} />
        ) : (
          <>
            <div className="mb-8 flex items-center justify-between border-b border-[var(--border-color)]/60 pb-4 font-mono text-sm text-[var(--text-secondary)] sm:text-base">
              <h2 className="font-normal">{articles.length} articles available</h2>
            </div>

            {articles.length > 0 ? (
              <div className="grid gap-8 sm:grid-cols-2 sm:gap-10 lg:grid-cols-3 xl:grid-cols-3 2xl:grid-cols-4">
                {articles.map((article: ArticleListItem) => (
                  <ArticleCard key={article.id} article={article} />
                ))}
              </div>
            ) : (
              <div className="rounded-3xl border border-[var(--border-color)] bg-[var(--bg-card)]/60 p-16 text-center backdrop-blur-xl sm:p-24">
                <p className="text-xl text-[var(--text-secondary)] sm:text-2xl">No articles in this category yet. Check back soon!</p>
              </div>
            )}

            {relatedScientists.length > 0 && (
              <section aria-labelledby="category-scientists-heading" className="mt-20 border-t border-[var(--border-color)] pt-12">
                <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold-400">Pioneers of this field</p>
                    <h2
                      id="category-scientists-heading"
                      className="mt-2 text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl"
                      style={{ fontFamily: 'var(--font-heading)' }}
                    >
                      Key Scientists in {heading}
                    </h2>
                  </div>
                  <Link
                    href="/scientists"
                    className="text-sm font-semibold text-gold-400 transition-colors hover:text-gold-300"
                  >
                    Explore all 60 scientists &rarr;
                  </Link>
                </div>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {relatedScientists.map((scientist) => (
                    <ScientistCard key={scientist.id} scientist={scientist} />
                  ))}
                </div>
              </section>
            )}
          </>
        )}
      </div>
    </div>
  );
}
