import Link from 'next/link';
import { BookOpenCheck, CircleHelp, Compass, FlaskConical, History, Route, ThumbsUp } from 'lucide-react';
import type { getBookGuide } from '@/lib/book-guides';

type ResolvedBookGuide = NonNullable<ReturnType<typeof getBookGuide>>;

interface BookDetailsSummary {
  originalAuthor?: string;
  firstPublished?: number | string;
  pages?: number;
  subjects?: string[];
  archiveName?: string;
}

const HEADING = 'mt-10 mb-4 flex items-center gap-2 text-2xl font-bold text-[var(--text-primary)]';
const TEXT = 'leading-relaxed text-[var(--text-secondary)]';

// Reading-guide sections shown under a classic science book's overview.
export default function BookGuideSections({
  guide,
  title,
  bookDetails,
}: {
  guide: ResolvedBookGuide;
  title?: string;
  bookDetails?: BookDetailsSummary;
}) {
  const author = bookDetails?.originalAuthor || 'the author';
  const year = bookDetails?.firstPublished ? ` (${bookDetails.firstPublished})` : '';
  const subjects = bookDetails?.subjects?.length
    ? bookDetails.subjects.join(', ')
    : 'foundational scientific theory and observation';

  return (
    <div className="mt-4 border-t border-[var(--border-color)] pt-2">
      <h2 className={HEADING}>
        <BookOpenCheck className="h-5 w-5 text-gold-400" />
        What’s Inside: Core Arguments &amp; Structure
      </h2>
      <div className="space-y-4">
        {guide.inside.map((paragraph) => (
          <p key={paragraph.slice(0, 40)} className={TEXT}>{paragraph}</p>
        ))}
      </div>

      <h2 className={HEADING}>
        <FlaskConical className="h-5 w-5 text-gold-400" />
        Scientific Methodology &amp; Historical Significance
      </h2>
      <div className="space-y-4">
        <p className={TEXT}>
          Reading {title ? <em>{title}</em> : 'this work'}{year} as a primary historical document reveals how{' '}
          {author} approached {subjects} using the empirical instruments, mathematical conventions, and conceptual
          vocabulary available at the time of composition. Rather than presenting finished textbook formulas detached
          from discovery, the original text exposes the chain of reasoning—showing how observations, controlled
          comparisons, or deductive postulates were assembled to persuade sceptical contemporaries.
        </p>
        <p className={TEXT}>
          For modern students and researchers, studying primary scientific literature builds critical judgment that
          secondary summaries rarely provide. By comparing the author’s original premises and evidence with modern
          experimental data, readers can trace how enduring physical, mathematical, or biological insights survive
          paradigm shifts while provisional assumptions are refined or replaced by sharper measurements.
        </p>
      </div>

      <h2 className={HEADING}>
        <Route className="h-5 w-5 text-gold-400" />
        How to Read &amp; Study It Today
      </h2>
      <p className={TEXT}>{guide.howToRead}</p>

      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        <section className="rounded-2xl border border-emerald-500/25 bg-emerald-500/5 p-5">
          <h2 className="flex items-center gap-2 text-lg font-bold text-[var(--text-primary)]">
            <ThumbsUp className="h-4 w-4 text-emerald-300" />
            What Still Holds Up
          </h2>
          <p className={`mt-2 text-sm ${TEXT}`}>{guide.holdsUp}</p>
        </section>
        <section className="rounded-2xl border border-rose-500/25 bg-rose-500/5 p-5">
          <h2 className="flex items-center gap-2 text-lg font-bold text-[var(--text-primary)]">
            <History className="h-4 w-4 text-rose-300" />
            What Has Changed Since
          </h2>
          <p className={`mt-2 text-sm ${TEXT}`}>{guide.changed}</p>
        </section>
      </div>

      <h2 className={HEADING}>
        <Compass className="h-5 w-5 text-gold-400" />
        Critical Reading Checklist
      </h2>
      <ul className="space-y-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
        <li className="flex items-start gap-2.5">
          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-400" />
          <span>
            <strong className="text-[var(--text-primary)]">Separate observation from interpretation:</strong> Note
            which claims rest directly on repeatable measurements, geometric proofs, or field records, and which rely
            on period-specific theoretical models.
          </span>
        </li>
        <li className="flex items-start gap-2.5">
          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-400" />
          <span>
            <strong className="text-[var(--text-primary)]">Track terminology shifts:</strong> Technical terms in{' '}
            {subjects} often carried narrower or broader meanings when {author} wrote than they do in contemporary
            peer-reviewed literature.
          </span>
        </li>
        <li className="flex items-start gap-2.5">
          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-400" />
          <span>
            <strong className="text-[var(--text-primary)]">Cross-reference with modern explainers:</strong> Pair the
            historical chapters with the contemporary articles and scientist profiles linked below to see how modern
            instruments and theory extend the argument.
          </span>
        </li>
      </ul>

      <h2 className={HEADING}>
        <CircleHelp className="h-5 w-5 text-gold-400" />
        Frequently Asked Questions
      </h2>
      <div className="space-y-5">
        {guide.faqs.map((faq) => (
          <div key={faq.question}>
            <h3 className="font-semibold text-[var(--text-primary)]">{faq.question}</h3>
            <p className={`mt-1.5 text-sm ${TEXT}`}>{faq.answer}</p>
          </div>
        ))}
      </div>

      <nav aria-labelledby="book-read-next" className="mt-10 rounded-2xl border border-[var(--border-color)] bg-white/[0.02] p-5">
        <h2 id="book-read-next" className="text-sm font-bold uppercase tracking-wider text-[var(--text-primary)]">Read Next</h2>
        <ul className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
          {guide.related.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="text-[var(--text-secondary)] transition-colors hover:text-gold-300">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
