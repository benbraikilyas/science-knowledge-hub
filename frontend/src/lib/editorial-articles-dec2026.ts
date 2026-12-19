import { getNewsArticleImage } from './news-article';

// December 2026 topical-authority explainers expanding biology, scientific theories,
// precision gene editing, and AI reasoning clusters.

interface Dec2026ArticleInput {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: { id: string; name: string; slug: string; color: string; icon: string };
  tags: string[];
  readTime: number;
  publishedAt: string;
  isFeatured?: boolean;
}

const biology = { id: '8', name: 'Biology', slug: 'biology', color: '#2dd4bf', icon: '🧬' };
const theories = { id: '6', name: 'Scientific Theories', slug: 'scientific-theories', color: '#34d399', icon: '📐' };
const ai = { id: '9', name: 'Artificial Intelligence', slug: 'artificial-intelligence', color: '#a78bfa', icon: '🤖' };

const makeArticle = (article: Dec2026ArticleInput) => ({
  ...article,
  featuredImage: getNewsArticleImage(article.category.slug, undefined, article.id),
  thumbnail: getNewsArticleImage(article.category.slug, undefined, article.id),
  author: { id: 'sciencehub-editorial-team', displayName: 'ScienceHub Editorial Team' },
  isPublished: true,
  isFeatured: article.isFeatured ?? false,
  viewsCount: 0,
  likesCount: 0,
  metaTitle: article.title,
  metaDescription: article.excerpt,
  createdAt: article.publishedAt,
  updatedAt: article.publishedAt,
});

export const DEC2026_EDITORIAL_ARTICLES = [
  makeArticle({
    id: 'editorial-germ-theory-pasteur',
    title: 'Germ Theory of Disease: How Louis Pasteur and Robert Koch Proved Microbes Cause Illness',
    slug: 'germ-theory-of-disease-louis-pasteur-swan-neck-flask',
    excerpt:
      'Before the late nineteenth century, medicine blamed bad air and imbalanced humours for epidemics. Controlled flask experiments and laboratory postulates turned microbiology into an evidence-based science.',
    category: biology,
    tags: ['Louis Pasteur', 'Germ Theory', 'Biology', 'Scientific Theories', 'Scientific Experiments'],
    readTime: 8,
    publishedAt: '2026-12-19T09:00:00Z',
    isFeatured: true,
    content: `## Why did doctors doubt that invisible organisms caused disease?

For more than two millennia, physicians across Europe and the Mediterranean explained infectious outbreaks through **miasma theory** (poisonous vapours rising from swamps, sewers, or decaying matter) or **humoral imbalance**. Even after Antonie van Leeuwenhoek observed single-celled microbes through handcrafted single-lens microscopes in the 1670s, seeing "animalcules" in pond water did not automatically prove those microscopic organisms caused cholera, anthrax, or surgical sepsis.

Two obstacles blocked acceptance of the **germ theory of disease**. First, many chemists and naturalists believed in **spontaneous generation**—the idea that simple living organisms arose directly from non-living broth or rotting tissue whenever oxygen touched it. Second, early microscopes often introduced optical artefacts, and diseased tissue already teemed with harmless scavenger bacteria, making it hard to separate cause from consequence.

## How did Louis Pasteur’s swan-neck flask disprove spontaneous generation?

In the early 1860s, [Louis Pasteur](/scientists/louis-pasteur) designed one of the cleanest controlled experiments in the history of biology. Previous critics argued that sealing boiled broth inside glass jars excluded air—what they called the "vital force" needed for life to ignite.

Pasteur solved that objection with **swan-neck flasks**:
- **Open access to air:** He poured nutrient broth into glass flasks and heated their necks over a flame to draw them into long, curved S-shaped tubes left open at the tip.
- **Sterilization by boiling:** Boiling the broth killed all pre-existing microbes inside the flask and forced steam out through the open neck.
- **Gravity trap for dust:** As the flask cooled, room air flowed freely back inside, yet airborne dust particles and fungal or bacterial spores settled inside the lower bend of the S-curve without ever reaching the broth.
- **Controlled test:** As long as a flask sat upright, its broth stayed clear and sterile for months or years. The moment Pasteur tilted a flask so sterile liquid washed into the dust trap—or snapped off the curved neck—microbial colonies clouded the broth within days.

The implication was decisive: life came only from pre-existing microbes carried on dust, water, or contact surfaces, not from air or broth alone. Coupled with Joseph Lister’s adoption of carbolic-acid antisepsis in Glasgow operating theatres, Pasteur’s work transformed hospital survival rates long before antibiotics existed.

## What did Robert Koch’s postulates add to germ theory?

Proving that microbes do not appear out of thin air still left a clinical question: how do you prove that **one specific microbe** causes **one specific disease**? In the 1870s and 1880s, German physician [Robert Koch](/scientists/robert-koch)—who identified the bacteria behind anthrax, tuberculosis, and cholera—formalized four experimental criteria known as **Koch’s postulates**:

| Criterion | Experimental requirement | Why it matters |
| --- | --- | --- |
| **1. Association** | The suspect microorganism must be found in every case of the disease, ideally not in healthy individuals. | Separates consistent pathogens from random background flora. |
| **2. Isolation** | The organism must be isolated from the diseased host and grown in pure culture outside the body. | Koch’s agar-plate methods prevented mixed-species contamination. |
| **3. Inoculation** | Introducing the pure culture into a healthy susceptible host must reproduce the original disease. | Establishes direct causation rather than passive correlation. |
| **4. Re-isolation** | The identical microorganism must be recovered again from the newly infected host. | Confirms the cultured agent actually drove the symptoms. |

Like any [scientific theory](/articles/scientific-theory-vs-law-vs-hypothesis), germ theory evolved as tools improved. Virologists later recognized viruses that cannot replicate on lifeless agar plates, and clinicians discovered asymptomatic carriers (individuals harbouring *Salmonella Typhi* or SARS-CoV-2 without falling ill themselves). Modern molecular microbiology adapts Koch’s logic using genomic sequencing and gene-knockout tests while keeping his core demand: rigorous causal proof.

## How did germ theory lead to modern vaccination and antibiotics?

Once researchers knew specific pathogens caused specific illnesses, prevention no longer depended on superstition or guesswork. Building on [Edward Jenner](/scientists/edward-jenner)’s 1796 smallpox variolation with cowpox, Pasteur and his collaborators demonstrated that pathogens could be deliberately **attenuated** (weakened in the laboratory by aging, heat, or passage through different hosts) so they trained the immune system without causing lethal disease—yielding vaccines for chicken cholera, anthrax (1881), and rabies (1885).

Half a century later, [Alexander Fleming](/scientists/alexander-fleming)’s 1928 observation of *Penicillium* mould inhibiting *Staphylococcus* bacteria—and Howard Florey and Ernst Chain’s wartime purification of penicillin—opened the antibiotic era. Together with clean municipal water systems and pasteurization, germ theory doubled human life expectancy across much of the world by cutting infant mortality and infectious death rates.

## References

- [Science History Institute: Louis Pasteur](https://www.sciencehistory.org/education/scientific-biographies/louis-pasteur/)
- [Nobel Prize: Robert Koch — Physiology or Medicine 1905](https://www.nobelprize.org/prizes/medicine/1905/koch/biographical/)
- [CDC: Principles of Epidemiology — Chain of Infection](https://archive.cdc.gov/www_cdc_gov/csels/dsepd/ss1978/lesson1/section10.html)`,
  }),

  makeArticle({
    id: 'editorial-scientific-paradigms',
    title: 'How Scientific Paradigms Shift: From Phlogiston and Luminiferous Aether to Modern Physics',
    slug: 'how-scientific-paradigms-shift-phlogiston-aether-relativity',
    excerpt:
      'Science rarely advances by simply throwing away old textbooks. Examining discarded concepts like phlogiston and the luminiferous aether shows how anomalies force deeper theories.',
    category: theories,
    tags: ['Scientific Theories', 'History of Science', 'General Relativity', 'Quantum Physics', 'Thermodynamics'],
    readTime: 8,
    publishedAt: '2026-12-18T09:00:00Z',
    content: `## What makes a scientific paradigm shift instead of just tweaking formulas?

In everyday speech, calling an idea "disproved" makes past scientists sound foolish. In reality, overturned frameworks in the [history of science](/categories/history-of-science) were usually clever explanatory models that worked well within the precision limits of earlier instruments. When philosopher Thomas Kuhn analysed scientific revolutions in 1962, he distinguished **normal science**—solving puzzles inside an accepted framework—from a **paradigm shift**, which happens when stubborn measurement **anomalies** force scientists to rewrite the underlying rules.

Understanding how phlogiston gave way to oxygen chemistry and how the **luminiferous aether** gave way to [general relativity](/articles/general-relativity-curved-spacetime-working-gps) and quantum mechanics clarifies why science is self-correcting rather than arbitrary.

## Why did chemists abandon phlogiston theory?

During the eighteenth century, European chemists explained combustion and metal rusting (calcination) through **phlogiston**, proposed by Georg Ernst Stahl. Whenever wood burned or a metal rusted in air, phlogiston theory held that an invisible fire-like substance escaped from the material into the surrounding air; charcoal-rich fuels burned vigorously because they were supposedly rich in phlogiston.

At first the idea unified many qualitative observations. However, precise analytical balances exposed a glaring quantitative anomaly:
- **Metals gained mass when heated:** When mercury, tin, or lead oxidized in air, the resulting powdery calx weighed **more** than the starting metal, not less.
- **Unphysical workarounds:** Some defenders claimed phlogiston carried "negative weight," an ad-hoc patch that explained nothing else.
- **Closed-vessel conservation:** In the 1770s and 1780s, Antoine Lavoisier (building on oxygen experiments by Joseph Priestley and Carl Wilhelm Scheele) weighed sealed reaction vessels before and after heating. Total mass never changed, and the metal’s weight gain matched the exact mass of gas removed from the air inside the vessel.

Combustion was not the escape of phlogiston—it was chemical combination with oxygen. Rather than discarding lab measurements, Lavoisier’s oxygen paradigm accounted for all the old observations plus the precision mass balance data that phlogiston could not explain.

## How did the failure to detect luminiferous aether lead to relativity?

A century later, physics faced an even deeper puzzle. After Thomas Young’s [double-slit experiment](/articles/double-slit-experiment-explained) proved light behaves as a wave and [James Clerk Maxwell](/scientists/james-clerk-maxwell) unified electricity and magnetism into electromagnetic waves moving at speed *c*, nineteenth-century physicists assumed light must travel through an unseen mechanical medium filling all of space: the **luminiferous aether**.

If Earth orbited the Sun at roughly 30 kilometres per second through a stationary aether, then light measured along Earth’s direction of motion should travel at a slightly different apparent speed than light measured at right angles. In 1887, Albert Michelson and Edward Morley built a split-beam optical interferometer sensitive enough to detect that tiny drift. Their result was completely null: the speed of light remained identical in every direction, regardless of Earth’s orbital motion.

In 1905, [Albert Einstein](/scientists/albert-einstein) resolved the crisis not by adding extra patches to the aether, but by discarding the aether altogether and taking two postulates seriously: the laws of physics hold identically in all inertial frames, and the speed of light in vacuum is constant for every observer. That shift unified space and time into four-dimensional spacetime, later generalized into curved spacetime gravity in 1915.

## Do new theories erase old laws completely?

A vital insight across [scientific theories](/categories/scientific-theories) is the **correspondence principle**: a successful new framework must reproduce the tested predictions of the older theory inside the domain where the older theory already succeeded.

| Historical framework | Replaced by | Where the old model still works |
| --- | --- | --- |
| **Newtonian gravity** | Einstein’s general relativity | Bridges, aircraft, and almost all planetary trajectories at low speeds and weak fields |
| **Classical thermodynamics** | Statistical mechanics & quantum theory | Engines, refrigerators, and macroscopic heat transfer |
| **Dalton’s indivisible atom** | Quantum atomic & nuclear physics | Everyday chemical stoichiometry and mass balance |

Engineers still use Isaac Newton’s equations to send spacecraft across the solar system, switching to relativistic corrections only where extreme timing precision (such as GPS satellites) or intense gravity demands it. Scientific progress rarely burns everything down—it draws a sharper map showing exactly where an older approximation ends.

## References

- [Stanford Encyclopedia of Philosophy: Thomas Kuhn](https://plato.stanford.edu/entries/thomas-kuhn/)
- [American Chemical Society: Antoine-Laurent Lavoisier and the Chemical Revolution](https://www.acs.org/education/whatischemistry/landmarks/lavoisier.html)
- [NIST: Relativity and precision timing](https://www.nist.gov/pml/time-and-frequency-division/time-realization/gps-and-relativity)`,
  }),

  makeArticle({
    id: 'editorial-gene-editing-comparison',
    title: 'CRISPR vs Base Editing vs Prime Editing: Comparing Precision Gene-Editing Tools',
    slug: 'crispr-vs-base-editing-vs-prime-editing-explained',
    excerpt:
      'Standard CRISPR-Cas9 cuts both strands of DNA, while newer base and prime editors rewrite single letters or short sequences with fewer unintended breaks. Here is how the three platforms compare.',
    category: biology,
    tags: ['CRISPR', 'Base Editing', 'Genetics', 'Biology', 'DNA'],
    readTime: 8,
    publishedAt: '2026-12-17T09:00:00Z',
    content: `## Why did biologists build alternatives to classic CRISPR-Cas9?

When Jennifer Doudna, Emmanuelle Charpentier, and collaborators turned bacterial **CRISPR-Cas9** into a programmable genome-editing tool in 2012, it transformed genetics overnight. Instead of engineering custom DNA-binding proteins for every target locus, researchers needed only a short **guide RNA** to steer the Cas9 enzyme to a matching 20-letter DNA address.

However, standard Cas9 acts like molecular scissors: it creates a **double-strand break (DSB)** across both backbones of the DNA helix. Inside a living cell, a DSB triggers emergency DNA-repair pathways—most commonly **non-homologous end joining (NHEJ)**, which stitches broken ends together quickly but often inserts or deletes random letters. That makes classic Cas9 superb for **disabling** a disease-causing gene or regulatory switch, yet messy when clinicians want to **precisely correct** a single misspelled DNA base without risking large chromosomal rearrangements.

## How do CRISPR-Cas9, base editing, and prime editing differ?

Building on the structural DNA insights pioneered by [Rosalind Franklin](/scientists/rosalind-franklin) and classical inheritance genetics traced back to [Gregor Mendel](/scientists/gregor-mendel), molecular biologists developed two gentler editing generations—**base editing** (introduced by David Liu’s lab in 2016) and **prime editing** (2019)—that modify DNA without severing both strands simultaneously.

| Feature | Classic CRISPR-Cas9 | Base Editing | Prime Editing |
| --- | --- | --- | --- |
| **DNA cut type** | Double-strand break (cuts both strands) | Single-strand nick + enzymatic base conversion | Single-strand nick + reverse transcription |
| **Best suited for** | Gene knockouts & disrupting regulatory switches | Correcting single-letter point mutations (C→T, G→A, A→G, T→C) | Any single-base swap, plus small insertions and deletions |
| **Indel / rearrangement risk** | Higher due to NHEJ emergency repair | Low (avoids double-strand breaks) | Low (avoids double-strand breaks) |
| **Donor DNA template needed?** | Yes for precise edits (HDR) | No | No separate template (built into pegRNA) |
| **Clinical status** | Approved therapies (e.g., Casgevy for sickle cell) | Active clinical trials & bespoke patient cases | Early human clinical trials |

## When is base editing the best tool—and what are its limits?

Think of a **base editor** as a chemical pencil fused to a crippled Cas9 **nickase** that cannot cut both DNA strands. Instead of breaking the helix, a deaminase enzyme chemically converts one DNA letter directly into another inside a narrow "editing window" of roughly 4 to 7 nucleotides.

This high efficiency with minimal DNA breakage made base editing the platform chosen for **bespoke N-of-1 therapies**, such as the 2025 Philadelphia clinical case in which researchers designed a custom adenine base editor in six months to treat [infant KJ’s severe CPS1 deficiency](/articles/personalized-base-editing-infant-cps1-deficiency-2025).

Still, base editors face clear boundaries:
- **Transition-only swaps:** Standard cytosine and adenine base editors perform transition mutations (C↔T and A↔G) efficiently, whereas transversions (such as turning A into C or T) are harder or require specialized variants.
- **Bystander edits:** If another identical letter sits right next to the target letter inside the enzyme’s active editing window, the base editor may alter that neighbouring letter too.

## How does prime editing work like a "search-and-replace" word processor?

**Prime editing** solves both the mutation-type limit and much of the bystander problem by pairing a Cas9 nickase with a **reverse transcriptase** enzyme and an engineered **prime-editing guide RNA (pegRNA)**. The pegRNA does two jobs at once: it locates the exact genomic target and carries an RNA template encoding the desired replacement text. After nicking one DNA strand, the reverse transcriptase writes the corrected DNA sequence directly onto the nicked flap.

Because prime editors can install all 12 possible single-letter substitutions as well as targeted multi-base insertions and deletions without double-strand breaks or external donor DNA, they dramatically expand what geneticists can repair. The trade-off is larger molecular size (making delivery via viral vectors such as AAV more challenging than smaller [CRISPR gene-editing](/articles/crispr-gene-editing-capabilities-limits) constructs) and the ongoing need to test long-term off-target safety across diverse human tissues.

## References

- [Broad Institute: Questions and Answers about CRISPR](https://www.broadinstitute.org/what-broad/areas-focus/project-spotlight/questions-and-answers-about-crispr)
- [Nature Reviews Genetics: Base editing and prime editing](https://www.nature.com/articles/s41576-020-00303-5)
- [U.S. National Human Genome Research Institute: Genome Editing](https://www.genome.gov/about-genomics/policy-issues/what-is-Genome-Editing)`,
  }),

  makeArticle({
    id: 'editorial-ai-reasoning-models',
    title: 'How AI Reasoning Models Work: Test-Time Compute, Verification, and Limits',
    slug: 'how-ai-reasoning-models-work-test-time-compute',
    excerpt:
      'Instead of answering complex math or coding prompts in a single forward pass, reasoning models allocate extra compute at inference time to test intermediate steps. Here is how they differ from standard LLMs.',
    category: ai,
    tags: ['Artificial Intelligence', 'Reasoning Models', 'Large Language Models', 'Machine Learning', 'AI Agents'],
    readTime: 8,
    publishedAt: '2026-12-16T09:00:00Z',
    content: `## What changed when AI shifted from pretraining scale to test-time compute?

For several years after [transformer models](/articles/how-transformer-models-process-language-and-fail) reshaped language AI, progress followed a straightforward recipe: train a larger neural network on more tokens during **pretraining**, then answer every user prompt with roughly the same fixed amount of computation per generated token. Whether you asked for a weather summary or a multi-step competitive programming proof, the model emitted its response in one continuous stream.

Between 2024 and 2026, a second scaling axis matured: **test-time compute** (also called inference-time reasoning). Pioneered publicly by systems ranging from OpenAI’s o-series to open-weight [DeepSeek-R1](/articles/deepseek-r1-open-weight-reasoning-model-2025), [Gemini 2.5](/articles/gemini-2-5-thinking-model-reasoning-2025), and [Claude 4](/articles/claude-4-long-running-ai-agents-coding-2025), reasoning models spend extra compute **after receiving a prompt**—generating structured **chain-of-thought** traces to propose paths, check constraints, backtrack from dead ends, and refine code before presenting a final answer.

## How are reasoning models trained using reinforcement learning?

Rather than relying solely on human annotators grading style and politeness (standard RLHF), reasoning training leans heavily on **reinforcement learning with verifiable rewards (RLVR)** in domains where correctness can be checked automatically:
- **Mathematics competitions:** Final numerical or symbolic expressions can be checked deterministically against ground-truth proofs or formal proof assistants such as Lean.
- **Software engineering:** Candidate patches can be executed inside sandboxed compilers and unit-test suites to verify whether tests actually pass.
- **Algorithmic search & formal logic:** Automated evaluators—like the verification loops used in [AlphaEvolve](/articles/alphaevolve-ai-agent-algorithm-discovery-2025)—score solutions objectively without human bias.

During RLVR, the model explores multiple reasoning paths for hard problems and receives positive reward when a chain of steps reaches a verified correct output. Over thousands of training iterations, strategies that look almost cognitive—breaking problems into subgoals, sanity-checking edge cases, and catching arithmetic slips—emerge because they systematically raise pass rates.

## How do standard LLMs compare with reasoning models in practice?

| Dimension | Standard Instruction LLM | Reasoning Model (Test-Time Compute) |
| --- | --- | --- |
| **Compute per query** | Low and fixed per output token | Adaptive—scales up for harder multi-step tasks |
| **Latency & cost** | Fast (milliseconds to a few seconds) | Slower and costlier due to hidden/visible thinking tokens |
| **Best use cases** | Summarization, translation, creative drafts, quick lookups | Multi-file debugging, math, logic puzzles, agentic planning |
| **Failure mode** | Shallow "System 1" guesses on tricky constraints | Overthinking simple prompts or hallucinating confidently in unverified domains |

Since [Alan Turing](/scientists/alan-turing) formalized computability and questioned machine intelligence in 1950, computer scientists have known that verification is often far easier than original search. Test-time compute exploits exactly that asymmetry when an external tool—a Python interpreter, compiler, or theorem prover—can reject faulty steps mid-flight.

## Where do reasoning models still fail?

Stronger benchmark scores on math Olympiads and coding suites do not mean reasoning models possess infallible human-like understanding. Three structural limits remain critical:
1. **Unverifiable open-ended domains:** When tasks lack crisp automated truth checks—such as historical interpretation, medical judgement under uncertainty, or messy policy trade-offs—extra thinking tokens can reinforce plausible-sounding rationalizations rather than truth.
2. **Context and specification gaps:** A reasoning model can solve the wrong problem brilliantly if a prompt omits subtle domain assumptions or if retrieved documents contain contradictions.
3. **Latency and energy economics:** Generating 5,000 internal reasoning tokens to answer a question that needed 50 tokens wastes time, money, and compute—driving modern routing systems that dynamically decide when deep reasoning is warranted.

## References

- [Anthropic Research: Evaluating reasoning and thinking models](https://www.anthropic.com/research)
- [Google DeepMind: Gemini thinking and algorithmic discovery](https://deepmind.google/discover/blog/)
- [NIST AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework)`,
  }),
];
