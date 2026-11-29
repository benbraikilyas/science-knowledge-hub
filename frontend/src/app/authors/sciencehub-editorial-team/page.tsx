import Link from 'next/link';
import InfoPageShell from '@/components/InfoPageShell';
import { CONTACT_EMAIL } from '@/lib/site';

export const metadata = {
  alternates: { canonical: '/authors/sciencehub-editorial-team' },
  title: 'ScienceHub Editorial Team',
  description: 'About the editorial desk, founder leadership, and verification standards responsible for content on Science Knowledge Hub.',
};

export default function EditorialTeamPage() {
  return (
    <InfoPageShell
      eyebrow="Author & Editorial Profile"
      title="ScienceHub Editorial Team"
      description="The editorial desk responsible for researching, writing, fact-checking, and maintaining educational articles, study guides, and scientist biographies on Science Knowledge Hub."
      updated="November 2026"
    >
      <div className="space-y-6 text-[var(--text-secondary)]">
        <section className="rounded-3xl border border-[var(--border-color)] bg-[var(--bg-card)]/60 p-8">
          <h2 className="text-xl font-bold text-[var(--text-primary)]">Editorial leadership &amp; responsibility</h2>
          <p className="mt-4 leading-relaxed">
            The <strong className="text-[var(--text-primary)]">ScienceHub Editorial Team</strong> is led by Founder &amp; Managing Editor <strong className="text-[var(--text-primary)]">Ilyas Benbraik</strong>. We use this transparent institutional byline rather than invented academic personas or fictional medical reviewers. Where an article synthesizes peer-reviewed research or institutional technical reports, the primary sources are cited directly at the bottom of the page so readers can inspect the original evidence for themselves.
          </p>
        </section>

        <section className="rounded-3xl border border-[var(--border-color)] bg-[var(--bg-card)]/60 p-8">
          <h2 className="text-xl font-bold text-[var(--text-primary)]">How we research and verify articles</h2>
          <ul className="mt-4 space-y-3 leading-relaxed">
            <li>• <strong className="text-[var(--text-primary)]">Primary scientific sources first:</strong> Every 2025–2026 research explainer and evergreen guide cites 2 to 4 verifiable primary references—including peer-reviewed journals (<em>Nature</em>, <em>Science</em>, <em>NEJM</em>, <em>Physical Review</em>), arXiv preprints, and official releases from NASA, ESA, CERN, NIST, and the Nobel Foundation.</li>
            <li>• <strong className="text-[var(--text-primary)]">Quantitative and methodological clarity:</strong> We include the governing equations, physical units, experimental sample sizes, and known limitations rather than repeating press-release headlines.</li>
            <li>• <strong className="text-[var(--text-primary)]">Historical accuracy in biographies and book guides:</strong> Dates, original treatise titles, and scientific priority claims are cross-checked against historical archives, with common myths explicitly separated from documented facts.</li>
            <li>• <strong className="text-[var(--text-primary)]">Open corrections policy:</strong> Confirmed factual errors are corrected promptly upon receipt of a verifiable source at <a href={`mailto:${CONTACT_EMAIL}`} className="text-gold-300 hover:underline">{CONTACT_EMAIL}</a>.</li>
          </ul>
        </section>

        <div className="flex flex-wrap gap-3">
          <Link href="/editorial-policy" className="rounded-xl bg-gold-500 px-5 py-2.5 text-sm font-semibold text-navy-950 hover:bg-gold-400">
            Editorial Policy
          </Link>
          <Link href="/about" className="rounded-xl border border-[var(--border-color)] px-5 py-2.5 text-sm font-semibold text-[var(--text-primary)] hover:border-gold-500/40">
            About the Project
          </Link>
          <Link href="/contact" className="rounded-xl border border-[var(--border-color)] px-5 py-2.5 text-sm font-semibold text-[var(--text-primary)] hover:border-gold-500/40">
            Request a Correction
          </Link>
        </div>
      </div>
    </InfoPageShell>
  );
}
