import Link from 'next/link';
import InfoPageShell from '@/components/InfoPageShell';
import { CONTACT_EMAIL } from '@/lib/site';

export const metadata = {
  alternates: { canonical: '/about' },
  title: 'About Us',
  description: 'Learn about the mission, editorial standards, research verification workflow, and leadership behind Science Knowledge Hub.',
};

export default function AboutPage() {
  return (
    <InfoPageShell
      eyebrow="About the Project"
      title="Science should be rigorous, cited, and understandable"
      description="Science Knowledge Hub is an independent scientific education and research-analysis platform connecting landmark discoveries, primary scientific sources, interactive mathematical tools, and the pioneers who built modern science."
      updated="November 2026"
    >
      <div className="space-y-8 text-[var(--text-secondary)]">
        <section className="rounded-3xl border border-[var(--border-color)] bg-[var(--bg-card)]/60 p-7 sm:p-9">
          <h2 className="text-2xl font-bold text-[var(--text-primary)]">Our mission and educational purpose</h2>
          <p className="mt-4 leading-relaxed">
            Modern readers looking for scientific explanations often face two opposite problems: paywalled academic papers written in dense specialist jargon, or shallow popular summaries that strip away equations, experimental limits, and primary sources. Science Knowledge Hub bridges that gap by building structured, source-cited entry points into physics, astronomy, spaceflight engineering, quantum mechanics, biology, mathematics, artificial intelligence, and the history of science.
          </p>
          <p className="mt-4 leading-relaxed">
            We do not pretend that an educational explainer replaces formal university coursework or peer-reviewed primary literature. Instead, every article, reading guide, scientist profile, and interactive physics calculator is designed to expose the underlying mechanism—the experimental setup, the mathematical relationship, the primary references, and the boundaries where current evidence stops.
          </p>
        </section>

        <div className="grid gap-6 sm:grid-cols-2">
          <section className="rounded-3xl border border-[var(--border-color)] bg-[var(--bg-card)]/60 p-7">
            <h2 className="text-xl font-bold text-[var(--text-primary)]">What we publish</h2>
            <ul className="mt-3 space-y-2.5 text-sm leading-relaxed">
              <li>• <strong className="text-[var(--text-primary)]">In-depth science explainers:</strong> Long-form articles examining physical laws, experiments, and engineering architectures.</li>
              <li>• <strong className="text-[var(--text-primary)]">Sourced 2025–2026 research analyses:</strong> Reports grounded directly in peer-reviewed journals, arXiv technical reports, and agency releases from NASA, ESA, CERN, NIST, and NIH.</li>
              <li>• <strong className="text-[var(--text-primary)]">Scientist deep-dive biographies:</strong> Profiles of 60 pioneers across the physical sciences, life sciences, computing, and the Islamic Golden Age.</li>
              <li>• <strong className="text-[var(--text-primary)]">Interactive Science Tools Lab &amp; Study Guides:</strong> Browser-based physics calculators with visible SI formulas alongside critical study guides to classic public-domain scientific monographs.</li>
            </ul>
          </section>

          <section className="rounded-3xl border border-[var(--border-color)] bg-[var(--bg-card)]/60 p-7">
            <h2 className="text-xl font-bold text-[var(--text-primary)]">Verification &amp; research methodology</h2>
            <p className="mt-3 text-sm leading-relaxed">
              Every published article follows a strict source-verification checklist before going live:
            </p>
            <ul className="mt-3 space-y-2.5 text-sm leading-relaxed">
              <li>• <strong className="text-[var(--text-primary)]">Primary-source grounding:</strong> Quantitative claims, dates, physical constants, and experimental milestones are checked against primary papers and official institutional datasets (such as NIST CODATA and NASA mission archives).</li>
              <li>• <strong className="text-[var(--text-primary)]">Separation of fact and hypothesis:</strong> Established empirical measurements are explicitly separated from theoretical models, open questions, and engineering limitations.</li>
              <li>• <strong className="text-[var(--text-primary)]">No fabricated authority:</strong> We never use fictional doctorates, invented quotations, or unverified image licenses.</li>
            </ul>
          </section>
        </div>

        <section className="rounded-3xl border border-gold-500/25 bg-gold-500/8 p-7 sm:p-9">
          <h2 className="text-xl font-bold text-[var(--text-primary)]">Editorial leadership &amp; accountability</h2>
          <p className="mt-3 leading-relaxed">
            Science Knowledge Hub was founded and is edited by <strong className="text-[var(--text-primary)]">Ilyas Benbraik</strong> (Founder &amp; Managing Editor), who oversees the platform&apos;s technical engineering, interactive physics calculators, source verification, and editorial standards under the shared{' '}
            <Link href="/authors/sciencehub-editorial-team" className="font-semibold text-gold-300 hover:underline">
              ScienceHub Editorial Team
            </Link>{' '}
            byline.
          </p>
          <p className="mt-3 leading-relaxed">
            We treat scientific accuracy as an ongoing responsibility. If you spot a factual error, a broken archival link, or an incomplete image attribution anywhere on the site, please contact the editorial desk at{' '}
            <a href={`mailto:${CONTACT_EMAIL}`} className="font-semibold text-gold-300 hover:underline">
              {CONTACT_EMAIL}
            </a>{' '}
            with the page URL and supporting primary source so we can verify and update the record promptly.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/editorial-policy" className="rounded-xl bg-gold-500 px-5 py-2.5 text-sm font-semibold text-navy-950 hover:bg-gold-400">
              Read our Editorial Policy
            </Link>
            <Link href="/sources" className="rounded-xl border border-[var(--border-color)] px-5 py-2.5 text-sm font-semibold text-[var(--text-primary)] hover:border-gold-500/40">
              Sources &amp; Image Credits
            </Link>
            <Link href="/contact" className="rounded-xl border border-[var(--border-color)] px-5 py-2.5 text-sm font-semibold text-[var(--text-primary)] hover:border-gold-500/40">
              Contact the Editor
            </Link>
          </div>
        </section>
      </div>
    </InfoPageShell>
  );
}
