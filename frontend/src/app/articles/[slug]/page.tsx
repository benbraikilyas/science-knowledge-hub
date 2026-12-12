import Link from 'next/link';
import { notFound } from 'next/navigation';
import { formatDate } from '@/lib/utils';
import { fetchArticle, fetchRelatedArticles } from '@/lib/api';
import type { ArticleListItem } from '@/lib/types';
import { toArticleListItem } from '@/lib/article-list';
import ArticleReadingProgress from '@/components/ArticleReadingProgress';
import ArticleCard from '@/components/ArticleCard';
import ArticleContent from '@/components/ArticleContent';
import SafeImage from '@/components/SafeImage';
import { getPublicArticleAuthor } from '@/lib/article-author';
import { absoluteUrl, SITE_NAME, EDITORIAL_TEAM } from '@/lib/site';
import { pageTitle, SEO_DESCRIPTIONS, SEO_TITLES } from '@/lib/seo-copy';
import { getImageMetadata, imageObject, openGraphImage } from '@/lib/image-seo';
import StructuredData from '@/components/StructuredData';
import BookGuideSections from '@/components/BookGuideSections';
import { getBookGuide } from '@/lib/book-guides';
import { getArticleFaqs, getArticleTakeaways, resolveTagHref } from '@/lib/article-aeo';
import { Clock, ArrowLeft, BookOpen, FileText, Smartphone, ExternalLink, ShieldCheck, Lightbulb, CircleHelp } from 'lucide-react';

interface ArticleDetailProps {
  params: Promise<{ slug: string }>;
}

// Every local article and book is built ahead of time, so any other slug is a real 404.
export const dynamicParams = false;

export async function generateStaticParams() {
  const { DEMO_ARTICLES } = await import('@/lib/constants');
  return DEMO_ARTICLES.map((article) => ({ slug: article.slug }));
}

async function getArticle(slug: string) {
  const { DEMO_ARTICLES } = await import('@/lib/constants');
  const localArticle = DEMO_ARTICLES.find((article: { slug: string }) => article.slug === slug);
  if (localArticle) return localArticle;

  try {
    return await fetchArticle(slug);
  } catch {
    return null;
  }
}

async function getRelatedArticles(slug: string): Promise<ArticleListItem[]> {
  const { DEMO_ARTICLES } = await import('@/lib/constants');
  const localArticle = DEMO_ARTICLES.find((article: { slug: string }) => article.slug === slug);

  if (localArticle) {
    const sameCategory = DEMO_ARTICLES.filter(
      (article) =>
        article.slug !== slug && article.category.slug === localArticle.category.slug
    );
    const otherCategories = DEMO_ARTICLES.filter(
      (article) =>
        article.slug !== slug && article.category.slug !== localArticle.category.slug
    );

    // One topical pick (most shared tags), then the next articles after this one in its category.
    // Always taking the first three linked the same few pages everywhere and left the rest orphaned.
    const sharedTags = (article: { tags?: string[] }) =>
      (article.tags ?? []).filter((tag) => (localArticle.tags ?? []).includes(tag)).length;
    const position = DEMO_ARTICLES.indexOf(localArticle);
    const distance = (article: (typeof DEMO_ARTICLES)[number]) =>
      (DEMO_ARTICLES.indexOf(article) - position + DEMO_ARTICLES.length) % DEMO_ARTICLES.length;
    const topical = [...sameCategory].sort((a, b) => sharedTags(b) - sharedTags(a))[0];
    const neighbours = [...sameCategory].sort((a, b) => distance(a) - distance(b));
    const picked = [...new Set([...(topical && sharedTags(topical) > 0 ? [topical] : []), ...neighbours, ...otherCategories])];

    return picked.slice(0, 3).map(toArticleListItem);
  }

  try {
    const raw = await fetchRelatedArticles(slug);
    return (raw as ArticleListItem[]).map(toArticleListItem);
  } catch {
    return [];
  }
}

export async function generateMetadata({ params }: ArticleDetailProps) {
  const { slug } = await params;
  const article = await getArticle(slug) as Record<string, unknown> | null;
  if (!article) notFound();
  const hasOriginalContent = typeof article.content === 'string' && article.content.trim().length > 0;
  const image = typeof article.featuredImage === 'string' && article.featuredImage
    ? openGraphImage(article.featuredImage, article.title as string)
    : undefined;
  const publicAuthor = getPublicArticleAuthor(article.author as { displayName?: string; avatar?: string } | undefined);
  const headline = (article.metaTitle as string) || (article.title as string);
  // Book searches usually include the author ("max planck theory of heat radiation").
  const isBook = (article.category as { slug?: string } | undefined)?.slug === 'books';
  const bookAuthor = isBook
    ? (article.author as { displayName?: string } | undefined)?.displayName
    : undefined;
  const bookTitle = bookAuthor && `${article.title} by ${bookAuthor}`;
  const seoHeadline = bookTitle
    ? (`${bookTitle}: Study Guide`.length <= 60 ? `${bookTitle}: Study Guide` : bookTitle)
    : headline;
  return {
    title: pageTitle(SEO_TITLES[slug] ?? seoHeadline, SITE_NAME),
    description: SEO_DESCRIPTIONS[slug] ?? ((article.metaDescription as string) || (article.excerpt as string)),
    keywords: article.tags as string[],
    alternates: { canonical: `/articles/${slug}` },
    authors: [publicAuthor.href
      ? { name: publicAuthor.displayName, url: publicAuthor.href }
      : { name: publicAuthor.displayName }],
    robots: { index: hasOriginalContent && !isBook, follow: true, 'max-image-preview': 'large' as const },
    openGraph: {
      title: article.title as string,
      description: article.excerpt as string,
      type: 'article',
      url: absoluteUrl(`/articles/${slug}`),
      publishedTime: article.publishedAt as string,
      tags: article.tags as string[],
      images: image ? [image] : [],
    },
    twitter: {
      card: image ? 'summary_large_image' : 'summary',
      title: article.title as string,
      description: article.excerpt as string,
      images: image ? [{ url: image.url, alt: image.alt }] : [],
    },
  };
}

export default async function ArticleDetailPage({ params }: ArticleDetailProps) {
  const { slug } = await params;
  const article = await getArticle(slug) as Record<string, unknown> | null;
  const related: ArticleListItem[] = await getRelatedArticles(slug);

  if (!article) notFound();

  const category = article.category as { slug: string; color: string; icon: string; name: string };
  const author = article.author as { displayName?: string; avatar?: string };
  const articleTags = article.tags as string[] | undefined;
  const sourceUrls = article.sourceUrls as string[] | undefined;
  const featuredImage = (article.featuredImage as string) || '';
  const imageMetadata = getImageMetadata(featuredImage);
  const publicAuthor = getPublicArticleAuthor(author);
  const authorName = publicAuthor.displayName;

  const bookDetails = article.bookDetails as {
    originalAuthor?: string;
    firstPublished?: number | string;
    pages?: number;
    subjects?: string[];
    license?: string;
    readOnlineUrl?: string;
    downloadPdfUrl?: string;
    downloadEpubUrl?: string;
    iaDetailsUrl?: string;
    archiveName?: string;
  } | undefined;
  const isBook = category.slug === 'books' || Boolean(bookDetails);
  const bookGuide = isBook ? getBookGuide(slug) : null;
  const articleTakeaways = !isBook
    ? getArticleTakeaways(article.content as string | undefined, article.excerpt as string | undefined)
    : [];
  const articleFaqs = !isBook
    ? getArticleFaqs(article.title as string, article.excerpt as string, article.content as string | undefined)
    : [];
  const allFaqs = bookGuide ? bookGuide.faqs : articleFaqs;
  const pageUrl = absoluteUrl(`/articles/${slug}`);
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage', '@id': pageUrl, url: pageUrl,
        name: article.title, description: article.excerpt, inLanguage: 'en',
        speakable: {
          '@type': 'SpeakableSpecification',
          cssSelector: ['h1', '.article-key-takeaway'],
        },
        ...(featuredImage ? { primaryImageOfPage: imageObject(featuredImage, article.title as string) } : {}),
      },
      ...(isBook && bookDetails ? [{
        '@type': 'Book',
        '@id': `${pageUrl}#book`,
        mainEntityOfPage: { '@id': pageUrl },
        name: article.title,
        headline: article.title,
        description: SEO_DESCRIPTIONS[slug] ?? (article.excerpt as string),
        inLanguage: 'en',
        isAccessibleForFree: true,
        ...(bookDetails.originalAuthor ? { author: { '@type': 'Person', name: bookDetails.originalAuthor } } : {}),
        ...(bookDetails.firstPublished ? { datePublished: String(bookDetails.firstPublished) } : {}),
        ...(bookDetails.pages ? { numberOfPages: bookDetails.pages } : {}),
        ...(bookDetails.subjects?.length ? { keywords: bookDetails.subjects } : {}),
        ...(featuredImage ? { image: imageObject(featuredImage, article.title as string) } : {}),
        ...(bookDetails.readOnlineUrl ? {
          sameAs: [
            bookDetails.readOnlineUrl,
            ...(bookDetails.iaDetailsUrl && bookDetails.iaDetailsUrl !== bookDetails.readOnlineUrl
              ? [bookDetails.iaDetailsUrl]
              : []),
          ],
        } : {}),
      }] : []),
      ...(!isBook && typeof article.content === 'string' && article.content.trim() ? [{
        '@type': sourceUrls?.length ? ['Article', 'NewsArticle'] : 'Article',
        '@id': `${pageUrl}#article`,
        mainEntityOfPage: { '@id': pageUrl },
        headline: article.title, description: article.excerpt, inLanguage: 'en',
        datePublished: article.publishedAt,
        dateModified: article.updatedAt || article.publishedAt,
        articleSection: category.name,
        keywords: articleTags,
        isAccessibleForFree: true,
        wordCount: (article.content as string).trim().split(/\s+/).length,
        ...(sourceUrls?.length ? { citation: sourceUrls } : {}),
        author: {
          '@type': authorName === EDITORIAL_TEAM.displayName ? 'Organization' : 'Person',
          name: authorName, ...(publicAuthor.href ? { url: absoluteUrl(publicAuthor.href) } : {}),
        },
        publisher: {
          '@type': 'Organization',
          name: SITE_NAME,
          url: absoluteUrl('/'),
          logo: imageObject('/brand-logo.webp', SITE_NAME),
        },
        ...(featuredImage ? { image: imageObject(featuredImage, article.title as string) } : {}),
      }] : []),
      ...(allFaqs.length > 0 ? [{
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        mainEntity: allFaqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: { '@type': 'Answer', text: faq.answer },
        })),
      }] : []),
      {
        '@type': 'BreadcrumbList',
        itemListElement: isBook
          ? [
            { '@type': 'ListItem', position: 1, name: 'Home', item: absoluteUrl('/') },
            { '@type': 'ListItem', position: 2, name: 'Free Science Books', item: absoluteUrl('/categories/books') },
            { '@type': 'ListItem', position: 3, name: article.title, item: pageUrl },
          ]
          : [
            { '@type': 'ListItem', position: 1, name: 'Home', item: absoluteUrl('/') },
            { '@type': 'ListItem', position: 2, name: 'Articles', item: absoluteUrl('/articles') },
            { '@type': 'ListItem', position: 3, name: category.name, item: absoluteUrl(`/categories/${category.slug}`) },
            { '@type': 'ListItem', position: 4, name: article.title, item: pageUrl },
          ],
      },
    ],
  };

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] pb-24 text-[var(--text-secondary)]">
      <ArticleReadingProgress />
      <StructuredData data={structuredData} />

      {/* Header Banner */}
      <div className="relative overflow-hidden border-b border-[var(--border-color)] bg-gradient-to-b from-[var(--bg-card)] via-[var(--bg-secondary)] to-[var(--bg-primary)] py-14 sm:py-20">
        <div className="pointer-events-none absolute left-1/2 top-0 h-96 w-96 -translate-x-1/2 rounded-full bg-gold-500/15 blur-[140px]" />

        <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6">
          <Link
            href="/articles"
            className="inline-flex items-center gap-2 text-xs font-semibold text-gold-400 transition-colors hover:text-gold-300 mb-6"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to all articles</span>
          </Link>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href={`/categories/${category.slug}`}
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold"
              style={{
                backgroundColor: `${category.color}20`,
                color: category.color,
                border: `1px solid ${category.color}40`,
              }}
            >
              <span>{category.icon}</span>
              <span>{category.name}</span>
            </Link>
            <span className="text-xs text-[var(--text-secondary)] font-mono">Published {formatDate(article.publishedAt as string)}</span>
          </div>

          <h1
            className="mt-5 text-3xl font-extrabold leading-tight text-[var(--text-primary)] sm:text-4xl lg:text-5xl"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            {article.title as string}
          </h1>

          <p className="mt-5 text-lg leading-relaxed text-[var(--text-secondary)] font-light">
            {article.excerpt as string}
          </p>

          {/* Author & Stats Bar */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-color)] pt-6">
            <div className="flex items-center gap-3">
              {publicAuthor.avatar ? (
                <SafeImage
                  src={publicAuthor.avatar}
                  alt={authorName}
                  width={40}
                  height={40}
                  className="h-10 w-10 rounded-xl object-cover shadow-[0_0_15px_rgba(255,195,0,0.25)]"
                  fallback={
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-gold-500 to-navy-600 text-sm font-bold text-[var(--text-primary)] shadow-[0_0_15px_rgba(255,195,0,0.25)]">
                      {authorName.charAt(0)}
                    </div>
                  }
                />
              ) : (
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-gold-500 to-navy-600 text-sm font-bold text-[var(--text-primary)] shadow-[0_0_15px_rgba(255,195,0,0.25)]">
                  {authorName.charAt(0)}
                </div>
              )}
              <div>
                {publicAuthor.href ? (
                  <Link href={publicAuthor.href} className="text-sm font-semibold text-[var(--text-primary)] hover:text-gold-300">
                    {authorName}
                  </Link>
                ) : (
                  <p className="text-sm font-semibold text-[var(--text-primary)]">{authorName}</p>
                )}
                <p className="text-xs text-[var(--text-secondary)]">Editorial byline</p>
              </div>
            </div>

            <div className="flex items-center gap-4 text-xs text-[var(--text-secondary)] font-mono">
              <div className="flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-gold-400" />
                <span>{article.readTime as number} min read</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Featured Image */}
      {featuredImage && (
        <div className="mx-auto max-w-4xl px-4 pt-12 sm:px-6">
          <div className={`relative overflow-hidden rounded-3xl border border-[var(--border-color)] shadow-2xl ${isBook ? 'mx-auto aspect-[2/3] max-w-xs' : 'aspect-[16/9]'}`}>
            <SafeImage
              src={featuredImage}
              alt={article.title as string}
              sizes={isBook ? '320px' : '(max-width: 896px) 100vw, 896px'}
              priority
              className="object-cover"
              fallback={
                <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[var(--bg-card)] to-[var(--bg-primary)] text-6xl">
                  {category.icon}
                </div>
              }
            />
          </div>
          <p className={`mt-2 text-[11px] text-[var(--text-secondary)] ${isBook ? 'text-center' : 'text-right'}`}>
            {imageMetadata?.creditText && <span>{imageMetadata.creditText} · </span>}
            <Link href={imageMetadata?.source || '/sources#image-credits'} className="hover:text-gold-300">Image source and license</Link>
          </p>
        </div>
      )}

      {/* Article / Study Guide Body */}
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
        <div className="rounded-3xl border border-[var(--border-color)] bg-[var(--bg-card)]/60 p-8 sm:p-12 backdrop-blur-xl shadow-2xl">
          <div className="text-[var(--text-secondary)]">
            {articleTakeaways.length > 0 && (
              <section
                aria-label="Key takeaways"
                className="article-key-takeaway mb-8 rounded-2xl border border-gold-500/30 bg-gradient-to-br from-gold-500/10 via-white/[0.02] to-transparent p-6"
              >
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-gold-400">
                  <Lightbulb className="h-4 w-4" />
                  <span>Key Takeaways</span>
                </div>
                <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[var(--text-primary)]">
                  {articleTakeaways.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-400" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}
            {article.content ? (
              <ArticleContent content={article.content as string} currentSlug={slug} />
            ) : (
              <>
                <h2 className="text-2xl font-bold text-[var(--text-primary)] mt-4 mb-4">Introduction to the Phenomenon</h2>
                <p className="mb-6 leading-relaxed text-[var(--text-secondary)]">
                  From cosmic horizons to subatomic scales, the principles guiding this discovery
                  have reshaped our understanding of the universe. Decades of theoretical mathematics
                  and precision experimental tests laid the foundation for modern breakthroughs.
                </p>

                <h2 className="text-2xl font-bold text-[var(--text-primary)] mt-8 mb-4">Core Principles and Equations</h2>
                <p className="mb-6 leading-relaxed text-[var(--text-secondary)]">
                  Every fundamental force in nature obeys conservation laws and symmetry transformations.
                  When experimental data from particle accelerators and deep space telescopes matched
                  the theoretical predictions, it heralded a new era of scientific discovery.
                </p>

                <blockquote className="my-8 rounded-2xl border-l-4 border-gold-500 bg-gold-500/10 p-6 text-gold-200 italic">
                  &ldquo;The most incomprehensible thing about the universe is that it is comprehensible.&rdquo;
                  <span className="block mt-2 text-xs font-mono not-italic text-gold-400">— Albert Einstein</span>
                </blockquote>

                <h2 className="text-2xl font-bold text-[var(--text-primary)] mt-8 mb-4">Future Frontiers & Technology</h2>
                <p className="mb-6 leading-relaxed text-[var(--text-secondary)]">
                  As our observational instruments increase in sensitivity by orders of magnitude,
                  we stand on the cusp of solving some of the deepest mysteries in physics, biology, and computation.
                </p>
              </>
            )}
            {bookGuide && (
              <BookGuideSections
                guide={bookGuide}
                title={article.title as string}
                bookDetails={bookDetails}
              />
            )}
            {!isBook && articleFaqs.length > 0 && (
              <section aria-labelledby="article-faq-heading" className="mt-12 border-t border-[var(--border-color)] pt-8">
                <h2 id="article-faq-heading" className="flex items-center gap-2 text-2xl font-bold text-[var(--text-primary)]">
                  <CircleHelp className="h-5 w-5 text-gold-400" />
                  <span>Frequently Asked Questions</span>
                </h2>
                <div className="mt-6 space-y-5">
                  {articleFaqs.map((faq) => (
                    <div key={faq.question} className="rounded-2xl border border-[var(--border-color)] bg-white/[0.02] p-5">
                      <h3 className="text-base font-semibold text-[var(--text-primary)]">{faq.question}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">{faq.answer}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Primary Source Edition & Public-Domain Archive Access (placed below commentary) */}
          {isBook && bookDetails && (
            <div className="mt-12 rounded-2xl border border-gold-500/25 bg-gradient-to-br from-gold-500/8 via-[var(--bg-card)] to-[var(--bg-primary)] p-6">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gold-500/20 pb-3">
                <div className="flex items-center gap-2 text-xs font-semibold text-gold-400">
                  <ShieldCheck className="h-4 w-4 text-emerald-400" />
                  <span className="tracking-wide uppercase">Primary Source Edition &amp; Public-Domain Archive</span>
                </div>
                <span className="rounded-full bg-emerald-500/10 px-3 py-1 font-mono text-[11px] font-medium text-emerald-300 border border-emerald-500/20">
                  Public Domain Reference
                </span>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4 text-xs">
                <div className="rounded-xl border border-[var(--border-color)] bg-white/[0.02] p-3">
                  <span className="text-[11px] text-[var(--text-secondary)]">Original Author</span>
                  <p className="mt-1 font-semibold text-[var(--text-primary)]">{bookDetails.originalAuthor || authorName}</p>
                </div>
                <div className="rounded-xl border border-[var(--border-color)] bg-white/[0.02] p-3">
                  <span className="text-[11px] text-[var(--text-secondary)]">First Published</span>
                  <p className="mt-1 font-semibold text-[var(--text-primary)]">{bookDetails.firstPublished}</p>
                </div>
                <div className="rounded-xl border border-[var(--border-color)] bg-white/[0.02] p-3">
                  <span className="text-[11px] text-[var(--text-secondary)]">Edition Scope</span>
                  <p className="mt-1 font-semibold text-[var(--text-primary)]">{bookDetails.pages ? `~${bookDetails.pages} pages` : 'Complete Historical Text'}</p>
                </div>
                <div className="rounded-xl border border-[var(--border-color)] bg-white/[0.02] p-3">
                  <span className="text-[11px] text-[var(--text-secondary)]">Repository</span>
                  <p className="mt-1 font-semibold text-[var(--text-primary)]">{bookDetails.archiveName || 'Internet Archive'}</p>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                {bookDetails.readOnlineUrl && (
                  <a
                    href={bookDetails.readOnlineUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-gold-500/15 border border-gold-500/40 px-4 py-2.5 text-xs font-semibold text-gold-300 transition-colors hover:bg-gold-500/25"
                  >
                    <BookOpen className="h-3.5 w-3.5" />
                    <span>Inspect Primary Text at {bookDetails.archiveName || 'Archive'}</span>
                  </a>
                )}

                {bookDetails.downloadPdfUrl && (
                  <a
                    href={bookDetails.downloadPdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-color)] bg-white/[0.03] px-3.5 py-2.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-gold-500/40 hover:text-[var(--text-primary)]"
                  >
                    <FileText className="h-3.5 w-3.5 text-gold-400" />
                    <span>Archive PDF Scan</span>
                  </a>
                )}

                {bookDetails.downloadEpubUrl && (
                  <a
                    href={bookDetails.downloadEpubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-color)] bg-white/[0.03] px-3.5 py-2.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-gold-500/40 hover:text-[var(--text-primary)]"
                  >
                    <Smartphone className="h-3.5 w-3.5 text-gold-400" />
                    <span>Archive EPUB</span>
                  </a>
                )}

                {bookDetails.iaDetailsUrl && (
                  <a
                    href={bookDetails.iaDetailsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-2.5 text-xs font-medium text-[var(--text-secondary)] hover:text-gold-300 transition-colors"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span>Catalog Record</span>
                  </a>
                )}
              </div>
            </div>
          )}

          {/* Tags */}
          {articleTags && articleTags.length > 0 && (
            <div className="mt-10 flex flex-wrap gap-2 border-t border-[var(--border-color)] pt-6">
              {articleTags.map((tag: string) => (
                <Link
                  key={tag}
                  href={resolveTagHref(tag, category.slug)}
                  className="rounded-xl border border-[var(--border-color)] bg-white/[0.04] px-3 py-1 font-mono text-xs text-[var(--text-secondary)] transition-colors hover:border-gold-500/40 hover:bg-gold-500/10 hover:text-gold-200"
                >
                  #{tag}
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Related Articles Section */}
        {related.length > 0 && (
          <div className="mt-16 border-t border-[var(--border-color)] pt-12">
            <h2
              className="text-2xl font-bold tracking-tight text-[var(--text-primary)]"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Related Articles
            </h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <ArticleCard key={item.id} article={item} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
