// ===================================================================
// Science Knowledge Hub — Free & Legal Public Domain Science Books
// Curated from Project Gutenberg and Internet Archive public-access editions.
// Copyright status can vary by jurisdiction, so each record links to its source.
// ===================================================================

import { GUTENBERG_BOOK_SPECS } from './gutenberg-books';
import { BOOK_COVERS } from './book-covers';

export interface BookDetails {
  originalAuthor: string;
  firstPublished: number | string;
  pages: number;
  subjects: string[];
  license: string;
  readOnlineUrl: string;
  downloadPdfUrl?: string;
  downloadEpubUrl?: string;
  iaDetailsUrl?: string;
  archiveName?: string;
}

export interface ScienceBook {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  featuredImage: string;
  thumbnail?: string;
  category: {
    id: string;
    name: string;
    slug: string;
    color: string;
    icon: string;
  };
  author: {
    id: string;
    displayName: string;
    avatar?: string;
  };
  tags: string[];
  readTime: number;
  isFeatured: boolean;
  viewsCount: number;
  likesCount: number;
  publishedAt: string;
  bookDetails: BookDetails;
}

const ARCHIVE_BOOKS: ScienceBook[] = [
  {
    id: 'book-1',
    title: 'On the Origin of Species',
    slug: 'on-the-origin-of-species',
    excerpt: 'Charles Darwin’s 1859 book setting out evolution by natural selection, argued from a mass of evidence; the foundation of modern biology.',
    featuredImage: 'https://archive.org/services/img/originofspeciesb00darw_0',
    thumbnail: 'https://archive.org/services/img/originofspeciesb00darw_0',
    category: {
      id: '12',
      name: 'Books',
      slug: 'books',
      color: '#818cf8',
      icon: '📚',
    },
    author: {
      id: 'charles-darwin',
      displayName: 'Charles Darwin',
      avatar: '/images/scientists/charles-darwin.webp',
    },
    tags: ['Biology', 'Evolution', 'Natural Selection', 'Darwin', 'Classics'],
    readTime: 25,
    isFeatured: false,
    viewsCount: 1420,
    likesCount: 384,
    publishedAt: '2024-12-18T10:00:00Z',
    bookDetails: {
      originalAuthor: 'Charles Darwin, M.A.',
      firstPublished: 1859,
      pages: 502,
      subjects: ['Evolutionary Biology', 'Natural Selection', 'Genetics Origins', 'Biodiversity'],
      license: 'Public-domain archive edition — free access; verify local copyright rules.',
      readOnlineUrl: 'https://archive.org/details/originofspeciesb00darw_0/mode/2up',
      downloadPdfUrl: 'https://archive.org/download/originofspeciesb00darw_0/originofspeciesb00darw_0.pdf',
      // The Archive scan has no EPUB; Gutenberg #2009 is the same revised (sixth-edition) text.
      downloadEpubUrl: 'https://www.gutenberg.org/ebooks/2009.epub3.images',
      iaDetailsUrl: 'https://archive.org/details/originofspeciesb00darw_0',
    },
    content: `Published in London on 24 November 1859, On the Origin of Species by Means of Natural Selection, or the Preservation of Favoured Races in the Struggle for Life established evolutionary biology as a rigorous empirical discipline. Rather than merely proposing that species change over time—an idea floated earlier without a convincing mechanism by Lamarck and Erasmus Darwin—Charles Darwin demonstrated a testable population-level mechanism: natural selection acting on heritable variation.

Drawing on more than twenty years of notes that began during his 1831–1836 voyage aboard HMS Beagle, alongside correspondence with breeders, naturalists, and geologists worldwide, Darwin structured the book as “one long argument.” He opens with artificial selection in domestic pigeons, livestock, and crops to show how cumulative selection alters morphology across generations, then demonstrates how Malthusian population pressure in nature creates an ongoing struggle for existence in which variants better adapted to local ecological niches leave more surviving offspring.

In the middle chapters, Darwin confronts the hardest possible scientific objections head-on: the rarity of transitional fossils in an imperfectly preserved geological record, the step-by-step evolution of complex organs such as the vertebrate eye and social insect instincts, sterility in interspecific hybrids, oceanic island biogeography, and the nested hierarchy of comparative anatomy and embryology.

Combined in the twentieth century with Gregor Mendel’s particulate genetics, population statistics, and molecular DNA sequencing (the Modern Evolutionary Synthesis), common descent with modification remains the central unifying framework of the life sciences. The public-domain edition referenced here reproduces the revised sixth edition text.`,
  },
  {
    id: 'book-2',
    title: 'Philosophiæ Naturalis Principia Mathematica',
    slug: 'philosophiae-naturalis-principia-mathematica',
    excerpt: 'Isaac Newton’s 1687 treatise setting out the three laws of motion and universal gravitation, here in Andrew Motte’s English translation.',
    featuredImage: 'https://archive.org/services/img/bub_gb_KaAIAAAAIAAJ',
    thumbnail: 'https://archive.org/services/img/bub_gb_KaAIAAAAIAAJ',
    category: {
      id: '12',
      name: 'Books',
      slug: 'books',
      color: '#818cf8',
      icon: '📚',
    },
    author: {
      id: 'isaac-newton',
      displayName: 'Isaac Newton',
      avatar: '/images/scientists/newton.webp',
    },
    tags: ['Physics', 'Newton', 'Classical Mechanics', 'Gravitation', 'Calculus'],
    readTime: 30,
    isFeatured: false,
    viewsCount: 1890,
    likesCount: 512,
    publishedAt: '2024-12-16T12:00:00Z',
    bookDetails: {
      originalAuthor: 'Sir Isaac Newton',
      firstPublished: 1687,
      pages: 588,
      subjects: ['Classical Mechanics', 'Celestial Gravitation', 'Fluid Dynamics', 'Calculus'],
      license: 'Public-domain archive edition — free access; verify local copyright rules.',
      readOnlineUrl: 'https://archive.org/details/bub_gb_KaAIAAAAIAAJ/mode/2up',
      downloadPdfUrl: 'https://archive.org/download/bub_gb_KaAIAAAAIAAJ/bub_gb_KaAIAAAAIAAJ.pdf',
      downloadEpubUrl: 'https://archive.org/download/bub_gb_KaAIAAAAIAAJ/bub_gb_KaAIAAAAIAAJ.epub',
      iaDetailsUrl: 'https://archive.org/details/bub_gb_KaAIAAAAIAAJ',
    },
    content: `First published in Latin on 5 July 1687 with the encouragement and financial backing of astronomer Edmond Halley, Isaac Newton’s Philosophiæ Naturalis Principia Mathematica (Mathematical Principles of Natural Philosophy) laid the axiomatic foundations of classical mechanics, fluid dynamics, and celestial gravitation.

Newton opens with precise quantitative definitions of mass (quantity of matter), momentum (quantity of motion), and impressed and centripetal forces, followed by his three Axioms, or Laws of Motion: the law of inertia; the proportionality of change in momentum to impressed force; and the equality of action and opposite reaction between interacting bodies.

In Book I, using geometric limit arguments (“first and ultimate ratios”) that bridge classical Euclidean geometry and infinitesimal calculus, Newton analyses motion under central forces in free space. He proves that Kepler’s second law (equal areas swept in equal times) holds for any central force, and that elliptical, parabolic, or hyperbolic conic-section orbits uniquely correspond to a force varying inversely with the square of distance (1/r²). He also proves his celebrated **shell theorem**: a spherically symmetric body attracts external masses as though its entire mass were concentrated at its centre.

Book II investigates motion through resisting fluids, pendulum damping, wave propagation, and the speed of sound while mathematically refuting René Descartes’s vortex cosmology. Book III (“The System of the World”) opens with Newton’s four Rules of Reasoning in Philosophy and applies universal gravitation to the real Solar System—calculating the relative masses of Jupiter, Saturn, and Earth from their satellites, explaining Earth’s oblate equatorial bulge, deriving the lunar and solar ocean tides, accounting for the precession of the equinoxes, and computing the trajectories of comets such as the Great Comet of 1680.`,
  },
  {
    id: 'book-3',
    title: 'Relativity: The Special and General Theory',
    slug: 'relativity-the-special-and-general-theory',
    excerpt: 'Albert Einstein’s own accessible exposition of special and general relativity, crafted for readers curious about the spacetime universe without advanced mathematics.',
    featuredImage: 'https://archive.org/services/img/cu31924011804774',
    thumbnail: 'https://archive.org/services/img/cu31924011804774',
    category: {
      id: '12',
      name: 'Books',
      slug: 'books',
      color: '#818cf8',
      icon: '📚',
    },
    author: {
      id: 'albert-einstein',
      displayName: 'Albert Einstein',
      avatar: '/images/scientists/einstein.webp',
    },
    tags: ['Physics', 'Relativity', 'Einstein', 'Spacetime', 'Quantum'],
    readTime: 18,
    isFeatured: false,
    viewsCount: 2310,
    likesCount: 680,
    publishedAt: '2024-12-14T09:30:00Z',
    bookDetails: {
      originalAuthor: 'Albert Einstein, Ph.D.',
      firstPublished: 1916,
      pages: 168,
      subjects: ['Theoretical Physics', 'Special Relativity', 'General Relativity', 'Cosmology'],
      license: 'Public-domain archive edition — free access; verify local copyright rules.',
      readOnlineUrl: 'https://archive.org/details/cu31924011804774/mode/2up',
      downloadPdfUrl: 'https://archive.org/download/cu31924011804774/cu31924011804774.pdf',
      downloadEpubUrl: 'https://archive.org/download/cu31924011804774/cu31924011804774.epub',
      iaDetailsUrl: 'https://archive.org/details/cu31924011804774',
    },
    content: `Written by Albert Einstein in Berlin late in 1916—just months after completing his gravitational field equations—and translated into English by physicist Robert W. Lawson in 1920, Relativity: The Special and the General Theory was crafted for educated general readers who wanted to follow the physical logic of spacetime without tensor calculus.

In Part I (The Special Theory of Relativity), Einstein begins by scrutinizing how we measure spatial coordinates with rigid rods and time with synchronized clocks. Resolving the apparent conflict between the principle of relativity in mechanics and the constant speed of light c in Maxwell’s electrodynamics, he uses his famous railway-embankment lightning thought experiment to demonstrate that simultaneity is relative to the observer’s state of motion. From that foundation he derives kinematic time dilation, Lorentz-FitzGerald length contraction, the relativistic velocity-addition theorem, Hermann Minkowski’s four-dimensional spacetime continuum, and the unification of conservation of mass and conservation of energy through E = mc².

In Part II (The General Theory of Relativity), Einstein shows why inertial reference frames should not hold an unexplained monopoly in physics. Using the equivalence of gravitational and inertial mass—illustrated by an observer inside a windowless chest being accelerated smoothly through empty space—he demonstrates that light rays must curve across a gravitational field, clocks must tick more slowly near massive bodies, and Euclidean geometry breaks down on a rotating disk or in curved spacetime.

Part III (Considerations on the Universe as a Whole) explores the cosmological difficulties of an infinite Newtonian universe and introduces a finite yet unbounded spherical three-dimensional spatial geometry, while the appendices provide an elementary algebraic derivation of the Lorentz transformation and review early empirical confirmations including Mercury’s perihelion shift and the 1919 solar-eclipse starlight deflection.`,
  },
  {
    id: 'book-4',
    title: 'Sidereus Nuncius (The Starry Messenger)',
    slug: 'sidereus-nuncius-starry-messenger',
    excerpt: 'Galileo’s 1610 report of what his telescope revealed: the Moon’s mountains, countless stars and four moons of Jupiter. The first published book of telescope observations.',
    featuredImage: 'https://www.gutenberg.org/cache/epub/46036/pg46036.cover.medium.jpg',
    thumbnail: 'https://www.gutenberg.org/cache/epub/46036/pg46036.cover.medium.jpg',
    category: {
      id: '12',
      name: 'Books',
      slug: 'books',
      color: '#818cf8',
      icon: '📚',
    },
    author: {
      id: 'galileo-galilei',
      displayName: 'Galileo Galilei',
      avatar: '/images/scientists/galileo-galilei.webp',
    },
    tags: ['Astronomy', 'Galileo', 'Telescopes', 'Jupiter', 'Space Missions'],
    readTime: 12,
    isFeatured: false,
    viewsCount: 1120,
    likesCount: 295,
    publishedAt: '2024-12-12T14:15:00Z',
    bookDetails: {
      originalAuthor: 'Galileo Galilei',
      firstPublished: 1610,
      pages: 118,
      subjects: ['Observational Astronomy', 'Lunar Topography', 'Moons of Jupiter', 'Milky Way'],
      license: 'Public-domain archive edition — free access; verify local copyright rules.',
      readOnlineUrl: 'https://www.gutenberg.org/ebooks/46036',
      downloadEpubUrl: 'https://www.gutenberg.org/ebooks/46036.epub3.images',
      iaDetailsUrl: 'https://www.gutenberg.org/ebooks/46036',
      archiveName: 'Project Gutenberg',
    },
    content: `Published in Venice in March 1610 and selling out its initial press run of 550 copies within days, Sidereus Nuncius (The Starry Messenger) was the first scientific treatise in history based on observations made through a telescope. After hearing in mid-1609 of a Dutch spyglass invention, Galileo Galilei worked out the optical geometry of a plano-convex objective lens paired with a plano-concave eyepiece, ground his own glass lenses in Padua, and built an instrument with roughly twentyfold linear magnification (four hundredfold area magnification).

Turning this perspicillum toward the heavens during the autumn and winter of 1609–1610, Galileo recorded three revolutionary empirical findings:
- **Lunar topography and mountain heights:** Contrary to the Aristotelian doctrine that celestial bodies were perfectly smooth, unblemished spheres of quintessential matter, Galileo observed that the lunar terminator—the boundary dividing sunlit and shadowed hemispheres—was jagged and uneven. Tracking isolated bright peaks catching sunlight inside the dark hemisphere and applying Euclidean geometry to the distance from the terminator, he calculated that lunar mountains rose more than four miles above surrounding plains, higher than the Alps known on Earth.
- **Resolution of the Milky Way and nebulous clusters:** Galileo showed that planets magnified into smooth little disks whereas fixed stars remained point-like bursts of light, and that the pale band of the Milky Way as well as “nebulous” star clusters in Orion, Cancer (Praesepe), and the Pleiades resolved into dense multitudes of faint stars unseen by the naked eye.
- **The four Galilean moons of Jupiter:** Beginning on the evening of 7 January 1610 and continuing through 2 March, Galileo kept a dated, hour-by-hour visual log of four small star-like bodies aligned along the ecliptic on either side of Jupiter. Watching them swap sides, disappear behind the planet, and vary in brightness, he proved they were four satellites revolving around Jupiter—removing a major objection to Copernican heliocentrism by showing that a moving planet could retain moons of its own.`,
  },
  {
    id: 'book-5',
    title: 'Euclid’s Elements of Geometry',
    slug: 'euclids-elements-of-geometry',
    excerpt: 'Euclid’s Elements, the most influential mathematics textbook in history, building geometry and number theory step by step from definitions and postulates.',
    featuredImage: 'https://archive.org/services/img/bub_gb_UhgPAAAAIAAJ',
    thumbnail: 'https://archive.org/services/img/bub_gb_UhgPAAAAIAAJ',
    category: {
      id: '12',
      name: 'Books',
      slug: 'books',
      color: '#818cf8',
      icon: '📚',
    },
    author: {
      id: 'euclid-alexandria',
      displayName: 'Euclid of Alexandria',
    },
    tags: ['Mathematics', 'Geometry', 'Euclid', 'Proofs', 'Number Theory'],
    readTime: 28,
    isFeatured: false,
    viewsCount: 1670,
    likesCount: 440,
    publishedAt: '2024-12-10T11:00:00Z',
    bookDetails: {
      originalAuthor: 'Euclid of Alexandria (trans. Sir Thomas L. Heath)',
      firstPublished: 'c. 300 BCE',
      pages: 439,
      subjects: ['Plane Geometry', 'Incommensurable Ratios', 'Prime Number Theory', 'Solid Geometry'],
      license: 'Public-domain archive edition — free access; verify local copyright rules.',
      readOnlineUrl: 'https://archive.org/details/bub_gb_UhgPAAAAIAAJ/mode/2up',
      downloadPdfUrl: 'https://archive.org/download/bub_gb_UhgPAAAAIAAJ/bub_gb_UhgPAAAAIAAJ.pdf',
      downloadEpubUrl: 'https://archive.org/download/bub_gb_UhgPAAAAIAAJ/bub_gb_UhgPAAAAIAAJ.epub',
      iaDetailsUrl: 'https://archive.org/details/bub_gb_UhgPAAAAIAAJ',
    },
    content: `Compiled around 300 BCE in Alexandria, Egypt, Euclid’s Elements (Stoicheia) synthesized and organized three centuries of Greek geometry, proportion theory, and number theory—including the discoveries of Pythagoras, Hippocrates of Chios, Eudoxus of Cnidus, and Theaetetus—into a single axiomatic edifice of thirteen books and 465 propositions.

Its enduring breakthrough was architectural: Euclid demonstrated how an entire mathematical discipline can be constructed from a minimal list of explicit starting definitions, five geometric postulates (characterizing what can be drawn with an unmarked straightedge and a collapsing compass, culminating in the famous Fifth or Parallel Postulate), and five common notions of equality. Every proposition that follows is proved using only previously established propositions and those initial axioms, avoiding circular reasoning.

Book I builds plane triangle and parallelogram geometry from constructing an equilateral triangle (Proposition 1) up to Euclid’s celebrated bridal-chair area proof of the Pythagorean theorem (Proposition 47) and its converse (Proposition 48). Book II develops “geometric algebra,” proving distributive and quadratic area identities without symbolic notation. Later books in the full treatise cover circle chords and tangents (Books III–IV), Eudoxus’s rigorous theory of proportions capable of handling irrational magnitudes (Books V–VI), elementary number theory including the Euclidean GCD algorithm and the infinitude of prime numbers (Books VII–IX), a classification of quadratic irrational lines (Book X), and three-dimensional solid geometry culminating in the proof that exactly five regular Platonic solids exist (Books XI–XIII).

The edition linked here is Volume I of Sir Thomas L. Heath’s monumental 1908 Cambridge commentary, containing Books I and II alongside an exhaustive historical introduction on Greek manuscripts, Arabic translations by Al-Hajjaj and Ishaq ibn Hunayn, and two millennia of attempts to prove the parallel postulate.`,
  },
  {
    id: 'book-6',
    title: 'The Chemical History of a Candle',
    slug: 'the-chemical-history-of-a-candle',
    excerpt: 'Michael Faraday’s celebrated Royal Institution lecture series using a burning candle to explain combustion, respiration, and atmospheric chemistry.',
    featuredImage: 'https://archive.org/services/img/chemicalhistoryo00faraiala',
    thumbnail: 'https://archive.org/services/img/chemicalhistoryo00faraiala',
    category: {
      id: '12',
      name: 'Books',
      slug: 'books',
      color: '#818cf8',
      icon: '📚',
    },
    author: {
      id: 'michael-faraday',
      displayName: 'Michael Faraday',
      avatar: '/images/scientists/michael-faraday.webp',
    },
    tags: ['Chemistry', 'Physics', 'Faraday', 'Experiments', 'Combustion'],
    readTime: 14,
    isFeatured: false,
    viewsCount: 890,
    likesCount: 230,
    publishedAt: '2024-12-08T15:20:00Z',
    bookDetails: {
      originalAuthor: 'Michael Faraday, D.C.L., F.R.S.',
      firstPublished: 1861,
      pages: 226,
      subjects: ['Combustion Chemistry', 'Gaseous Elements', 'Atmospheric Physics', 'Respiration'],
      license: 'Public-domain archive edition — free access; verify local copyright rules.',
      readOnlineUrl: 'https://archive.org/details/chemicalhistoryo00faraiala/mode/2up',
      downloadPdfUrl: 'https://archive.org/download/chemicalhistoryo00faraiala/chemicalhistoryo00faraiala.pdf',
      downloadEpubUrl: 'https://archive.org/download/chemicalhistoryo00faraiala/chemicalhistoryo00faraiala.epub',
      iaDetailsUrl: 'https://archive.org/details/chemicalhistoryo00faraiala',
    },
    content: `Delivered at the Royal Institution of Great Britain during the Christmas season of 1860–1861 and transcribed shorthand by chemist William Crookes for publication in 1861, Michael Faraday’s six juvenile lectures on The Chemical History of a Candle show one of history’s greatest experimentalists teaching foundational chemistry and physics through a single household object.

Faraday begins Lecture I with candle manufacturing—tallow, stearin, spermaceti, and paraffin wax—and asks a deceptively simple fluid-mechanics question: how does solid fuel reach the flame, and why does the molten wax form a neat horizontal cup around the base of the wick rather than running down the outside? Using table-salt brine and camphor demonstrations, he shows how upward warm air convection currents cool the outer rim of the candle while capillary attraction draws liquid wax up the braided cotton fibres into the hot zone of vaporization.

In Lectures II through V, Faraday probes the internal structure of the flame itself. Inserting a glass tube into the dark inner core above the wick, he siphons off unburned wax vapour and re-ignites it at the far end; holding a cold spoon or potassium test tube above the flame, he condenses liquid water and uses a voltaic pile and hot iron filings to decompose that water into flammable hydrogen gas and combustion-supporting oxygen. He reveals that the bright yellow light of a candle comes not from burning gas alone, but from incandescent solid carbon soot particles heated to white heat before oxidizing at the outer air boundary.

In the sixth and final lecture, Faraday tests the invisible carbonic acid gas (CO₂) produced by the candle with limewater, weighs the atmosphere to explain hot-air buoyancy, and demonstrates that human and animal respiration is a slow, flameless chemical combustion consuming oxygen and exhaling carbon dioxide that green plants subsequently recycle in sunlight.`,
  },
  {
    id: 'book-7',
    title: 'Dialogue Concerning Two New Sciences',
    slug: 'dialogue-concerning-two-new-sciences',
    excerpt: 'Galileo’s culminating masterpiece exploring kinematic acceleration, free fall, projectile arcs, and the resistance of solid structures to fracture.',
    featuredImage: 'https://archive.org/services/img/dialoguesconcern00galiuoft',
    thumbnail: 'https://archive.org/services/img/dialoguesconcern00galiuoft',
    category: {
      id: '12',
      name: 'Books',
      slug: 'books',
      color: '#818cf8',
      icon: '📚',
    },
    author: {
      id: 'galileo-galilei',
      displayName: 'Galileo Galilei',
      avatar: '/images/scientists/galileo-galilei.webp',
    },
    tags: ['Physics', 'Galileo', 'Kinematics', 'Materials Science', 'Mechanics'],
    readTime: 22,
    isFeatured: false,
    viewsCount: 950,
    likesCount: 260,
    publishedAt: '2024-12-06T13:00:00Z',
    bookDetails: {
      originalAuthor: 'Galileo Galilei',
      firstPublished: 1638,
      pages: 300,
      subjects: ['Strength of Materials', 'Uniform & Accelerated Motion', 'Projectile Parabolic Paths', 'Pendulums'],
      license: 'Public-domain archive edition — free access; verify local copyright rules.',
      readOnlineUrl: 'https://archive.org/details/dialoguesconcern00galiuoft/mode/2up',
      downloadPdfUrl: 'https://archive.org/download/dialoguesconcern00galiuoft/dialoguesconcern00galiuoft.pdf',
      downloadEpubUrl: 'https://archive.org/download/dialoguesconcern00galiuoft/dialoguesconcern00galiuoft.epub',
      iaDetailsUrl: 'https://archive.org/details/dialoguesconcern00galiuoft',
    },
    content: `Smuggled out of Italy in manuscript while an elderly, blind Galileo Galilei lived under house arrest at Arcetri and printed by Louis Elzevir in Leiden in 1638, the Discorsi e dimostrazioni matematiche intorno a due nuove scienze (Dialogues Concerning Two New Sciences) is the crowning scientific achievement of Galileo’s career—looking back across forty years of mechanical experiments initiated during his professorship in Padua.

Cast as a four-day conversation in Venice among three returning interlocutors from his earlier 1632 cosmological dialogue—Salviati (speaking for Galileo), Sagredo (an acute, open-minded layman), and Simplicio (defender of traditional Peripatetic scholasticism)—the work establishes two quantitative disciplines from scratch:

- **The First New Science (Days I and II — Strength of Materials and Scaling):** Inspired by shipwrights at the Venetian Arsenal who noticed that large warships needed disproportionate scaffolding on dry land lest they crack under their own weight, Galileo analyses cantilever beam bending and tensile fracture. He formulates the **square-cube scaling law**: when any beam, machine, tree, or animal is scaled up linearly by a factor L, its cross-sectional load-bearing area grows as L² while its volume and gravitational weight grow as L³—explaining why a giant animal must have disproportionately thick, stout bones or else live buoyant in water like a whale. Day I also includes landmark analyses of infinity (matching natural numbers one-to-one with their squares), terminal velocity in fluids, pendulum isochronism, musical string harmonics, and an early lantern-shutter experiment to test whether light travels at a finite speed.
- **The Second New Science (Days III and IV — Kinematics and Projectile Motion):** Switching to a formal Latin treatise within the dialogue, Galileo defines uniform acceleration (where equal increments of speed are acquired in equal intervals of time), proves the mean-speed theorem and the odd-numbers law (1, 3, 5, 7...) by rolling bronze balls down grooved inclined planes timed with a water clock, establishes that distance fallen grows with the square of elapsed time (d ∝ t²), and proves in Day IV by superposing horizontal inertia and vertical gravitational acceleration that any projectile fired in a vacuum traces a geometric parabola.`,
  },
  {
    id: 'book-8',
    title: 'A Short History of Astronomy',
    slug: 'a-short-history-of-astronomy',
    excerpt: 'Arthur Berry’s classic historical narrative tracing observational and theoretical astronomy from Babylonian sky-watchers to Victorian astrophysics.',
    featuredImage: 'https://archive.org/services/img/shorthistoryofas00berruoft',
    thumbnail: 'https://archive.org/services/img/shorthistoryofas00berruoft',
    category: {
      id: '12',
      name: 'Books',
      slug: 'books',
      color: '#818cf8',
      icon: '📚',
    },
    author: {
      id: 'arthur-berry',
      displayName: 'Arthur Berry, M.A.',
    },
    tags: ['Astronomy', 'History of Science', 'Copernicus', 'Kepler', 'Astrophysics'],
    readTime: 24,
    isFeatured: false,
    viewsCount: 780,
    likesCount: 195,
    publishedAt: '2024-12-04T16:40:00Z',
    bookDetails: {
      originalAuthor: 'Arthur Berry, M.A.',
      firstPublished: 1898,
      pages: 428,
      subjects: ['Ancient Astronomy', 'Copernican Revolution', 'Planetary Orbits', 'Spectroscopy Origins'],
      license: 'Public-domain archive edition — free access; verify local copyright rules.',
      readOnlineUrl: 'https://archive.org/details/shorthistoryofas00berruoft/mode/2up',
      downloadPdfUrl: 'https://archive.org/download/shorthistoryofas00berruoft/shorthistoryofas00berruoft.pdf',
      downloadEpubUrl: 'https://archive.org/download/shorthistoryofas00berruoft/shorthistoryofas00berruoft.epub',
      iaDetailsUrl: 'https://archive.org/details/shorthistoryofas00berruoft',
    },
    content: `Published in London in 1898 as part of the University Extension Manuals by Arthur Berry, Fellow and Assistant Tutor of King’s College, Cambridge, A Short History of Astronomy provides a lucid, mathematically informed narrative of how humanity’s model of the heavens evolved from antiquity to the close of the nineteenth century.

Berry’s method is explicitly diagnostic: at every historical stage he asks what observational facts astronomers actually possessed, how their geometric or dynamical hypotheses accounted for those facts, and which stubborn discrepancies eventually forced a replacement of the model. The early chapters trace primitive calendar-keeping, the spherical Earth and homocentric crystal spheres of Eudoxus and Aristotle, Aristarchus of Samos’s early trigonometric estimates of lunar and solar distances, Hipparchus’s discovery of the precession of the equinoxes, and Claudius Ptolemy’s synthesis of eccentrics, deferents, and epicycles in the *Almagest*.

After surveying medieval astronomical tables and observatory instruments developed in Baghdad, Damascus, Cairo, Samarkand, and Moorish Spain—including Al-Battani, Ibn Yunus, Nasir al-Din al-Tusi, and Ulugh Beg—Berry devotes the heart of the volume to the sixteenth- and seventeenth-century transformation: Nicolaus Copernicus’s *De revolutionibus* (1543), Tycho Brahe’s sub-arcminute mural quadrant measurements on Hven, Johannes Kepler’s arduous war on the orbit of Mars that yielded his three planetary laws, Galileo’s telescopic discoveries, and Isaac Newton’s gravitational synthesis.

The later chapters follow eighteenth-century analytical mechanics (Euler, Clairaut, Lagrange, Laplace) and the great nineteenth-century expansion into stellar and physical astronomy led by William, Caroline, and John Herschel, Friedrich Wilhelm Bessel, and the pioneers of dry-plate astrophotography and solar and stellar spectroscopy.`,
  },
  {
    id: 'book-9',
    title: 'Science and Hypothesis',
    slug: 'science-and-hypothesis',
    excerpt: 'Henri Poincaré’s classic inquiry into which parts of science are experimental fact, which are convention and which are hypothesis, from geometry to mechanics.',
    featuredImage: 'https://archive.org/services/img/scienceandhypoth00poinuoft',
    thumbnail: 'https://archive.org/services/img/scienceandhypoth00poinuoft',
    category: {
      id: '12',
      name: 'Books',
      slug: 'books',
      color: '#818cf8',
      icon: '📚',
    },
    author: {
      id: 'henri-poincare',
      displayName: 'Henri Poincaré',
    },
    tags: ['Mathematics', 'Philosophy of Science', 'Physics', 'Poincaré', 'Geometry'],
    readTime: 20,
    isFeatured: false,
    viewsCount: 1340,
    likesCount: 390,
    publishedAt: '2024-12-02T10:15:00Z',
    bookDetails: {
      originalAuthor: 'Henri Poincaré',
      firstPublished: 1902,
      pages: 244,
      subjects: ['Mathematical Reasoning', 'Non-Euclidean Geometries', 'Classical Mechanics Limits', 'Electrodynamics'],
      license: 'Public-domain archive edition — free access; verify local copyright rules.',
      readOnlineUrl: 'https://archive.org/details/scienceandhypoth00poinuoft/mode/2up',
      downloadPdfUrl: 'https://archive.org/download/scienceandhypoth00poinuoft/scienceandhypoth00poinuoft.pdf',
      downloadEpubUrl: 'https://archive.org/download/scienceandhypoth00poinuoft/scienceandhypoth00poinuoft.epub',
      iaDetailsUrl: 'https://archive.org/details/scienceandhypoth00poinuoft',
    },
    content: `Published in Paris in 1902 by France’s foremost mathematician and theoretical physicist Henri Poincaré (and translated into English in 1905 with a preface by Joseph Larmor), Science and Hypothesis (La Science et l’Hypothèse) is one of the founding texts of the modern philosophy of science—a book studied intensely by the young Albert Einstein, Maurice Solovine, and Conrad Habicht in their Bern “Olympia Academy” reading circle just before Einstein’s 1905 miracle year.

Poincaré opens with a sharp epistemological puzzle: if mathematics were purely deductive tautology—merely restating in different words what was already contained in its definitions—how could mathematics ever generate genuinely new knowledge? And if physical theories rely on hypotheses that go beyond raw data, why is scientific physics not as fragile and arbitrary as metaphysics?

He resolves this across four parts:
- **Part I (Number and Magnitude):** Analyses proof by recurrence (mathematical induction), arguing that induction is the creative core of arithmetic because it condenses an infinite cascade of syllogisms into a single mental principle, and traces how the mathematical continuum was constructed to resolve physical measurement paradoxes.
- **Part II (Space):** Examines the non-Euclidean geometries of Lobachevsky (hyperbolic) and Riemann (elliptic) and gives a famous dictionary showing that every theorem of Lobachevskian geometry can be translated into an ordinary Euclidean theorem without contradiction. Poincaré argues for **geometric conventionalism**: geometric axioms are neither synthetic a priori truths (as Kant held) nor simple empirical facts, but disguised conventions guided by experience and chosen because Euclidean geometry is the simplest framework for rigid bodies.
- **Part III (Force) and Part IV (Nature):** Scrutinizes Newton’s laws of motion, conservation of energy, thermodynamics, the role of probability, and the crisis of late-nineteenth-century optics and Hendrik Lorentz’s electrodynamics—distinguishing verifiable empirical generalizations from coordinate conventions and dispensable mechanical metaphors.`,
  },
  {
    id: 'book-10',
    title: 'The Descent of Man',
    slug: 'the-descent-of-man',
    excerpt: 'Darwin’s groundbreaking extension of evolutionary theory to human species origins, social morality, and sexual selection across the animal kingdom.',
    featuredImage: 'https://www.gutenberg.org/cache/epub/2300/pg2300.cover.medium.jpg',
    thumbnail: 'https://www.gutenberg.org/cache/epub/2300/pg2300.cover.medium.jpg',
    category: {
      id: '12',
      name: 'Books',
      slug: 'books',
      color: '#818cf8',
      icon: '📚',
    },
    author: {
      id: 'charles-darwin',
      displayName: 'Charles Darwin',
      avatar: '/images/scientists/charles-darwin.webp',
    },
    tags: ['Biology', 'Evolution', 'Anthropology', 'Darwin', 'Sexual Selection'],
    readTime: 26,
    isFeatured: false,
    viewsCount: 1150,
    likesCount: 310,
    publishedAt: '2024-11-30T09:00:00Z',
    bookDetails: {
      originalAuthor: 'Charles Darwin, M.A., F.R.S.',
      firstPublished: 1871,
      pages: 450,
      subjects: ['Human Evolution', 'Comparative Anatomy', 'Sexual Dimorphism', 'Evolutionary Ethics'],
      license: 'Public-domain archive edition — free access; verify local copyright rules.',
      readOnlineUrl: 'https://www.gutenberg.org/ebooks/2300',
      downloadEpubUrl: 'https://www.gutenberg.org/ebooks/2300.epub3.images',
      iaDetailsUrl: 'https://www.gutenberg.org/ebooks/2300',
      archiveName: 'Project Gutenberg',
    },
    content: `Published in London in 1871—twelve years after On the Origin of Species—Charles Darwin’s The Descent of Man, and Selection in Relation to Sex fulfilled his earlier promise that “light will be thrown on the origin of man and his history.” Encouraged by the comparative anatomical work of Thomas Henry Huxley, Ernst Haeckel, and Carl Vogt, Darwin assembled a vast body of evidence placing Homo sapiens firmly inside the evolutionary tree of life.

In Part I, Darwin marshals three independent lines of physical evidence for human descent from an ancient primate progenitor:
- **Homologous anatomical structure and communicable diseases:** Sharing the exact same skeletal architecture, visceral layout, and susceptibility to parasites and infections with other mammals and anthropoid apes.
- **Embryological development:** Showing that the early human embryo passes through developmental stages featuring gill arches, a tail-like coccyx projection, and circulatory patterns indistinguishable from those of other vertebrates.
- **Rudimentary (vestigial) organs:** Documenting reduced muscles of the external ear, wisdom teeth, the vermiform appendix, body hair, and the nictitating membrane (plica semilunaris) in the corner of the eye that serve no full mechanical function in humans except as inherited traces of ancestral forms. Darwin then argues in chapters III to V that human intelligence, tool use, curiosity, communication, and social sympathy differ from the cognitive capacities of higher social animals in degree rather than in fundamental kind, and predicts on biogeographical grounds (since gorillas and chimpanzees inhabit Africa) that the earliest human ancestors would likely be found in Africa.

Parts II and III (comprising more than half the work) develop Darwin’s theory of **sexual selection**—explaining why traits that actually hinder individual survival, such as the peacock’s heavy train, the Argus pheasant’s ocelli, or the stag’s antlers, evolve because they confer an advantage in male-male competition or female mate choice. Modern readers should note critically that alongside these enduring biological breakthroughs, Darwin’s nineteenth-century chapters on human racial differences and gender hierarchy repeat Victorian colonial and patriarchal prejudices that twentieth- and twenty-first-century population genetics and anthropology have thoroughly refuted.`,
  },
  {
    id: 'book-11',
    title: 'Opticks: Or, A Treatise of Light and Colour',
    slug: 'opticks-treatise-of-light-colour',
    excerpt: 'Newton’s 1704 book of experiments on light, showing that white light is a mixture of colours and studying refraction, coloured rings and diffraction.',
    featuredImage: 'https://www.gutenberg.org/cache/epub/33504/pg33504.cover.medium.jpg',
    thumbnail: 'https://www.gutenberg.org/cache/epub/33504/pg33504.cover.medium.jpg',
    category: {
      id: '12',
      name: 'Books',
      slug: 'books',
      color: '#818cf8',
      icon: '📚',
    },
    author: {
      id: 'isaac-newton',
      displayName: 'Sir Isaac Newton',
      avatar: '/images/scientists/newton.webp',
    },
    tags: ['Physics', 'Optics', 'Light', 'Newton', 'Experiments'],
    readTime: 21,
    isFeatured: false,
    viewsCount: 840,
    likesCount: 215,
    publishedAt: '2024-11-27T12:00:00Z',
    bookDetails: {
      originalAuthor: 'Sir Isaac Newton, Knt.',
      firstPublished: 1704,
      pages: 382,
      subjects: ['Dispersion of Light', 'Prism Experiments', 'Newtonian Rings', 'Reflecting Telescopes'],
      license: 'Public-domain archive edition — free access; verify local copyright rules.',
      readOnlineUrl: 'https://www.gutenberg.org/ebooks/33504',
      downloadEpubUrl: 'https://www.gutenberg.org/ebooks/33504.epub3.images',
      iaDetailsUrl: 'https://www.gutenberg.org/ebooks/33504',
      archiveName: 'Project Gutenberg',
    },
    content: `Published in London in 1704 (and expanded through the fourth edition of 1730 reproduced here), Isaac Newton’s Opticks: Or, A Treatise of the Reflections, Refractions, Inflections and Colours of Light became the eighteenth century’s supreme model of experimental laboratory physics. Whereas the *Principia* was written in austere Latin and deductive Euclidean geometry for mathematical specialists, Newton composed *Opticks* in lucid English around a sequence of concrete, reproducible optical experiments.

In Book I, Newton overthrows the two-thousand-year-old Aristotelian and Cartesian doctrine that pure white sunlight is homogeneous and that glass prisms or surfaces somehow stain or modify white light to manufacture colour. Admitting a narrow beam of sunlight through a small shutter hole into a darkened room and passing it through a triangular glass prism, Newton observed an elongated spectrum five times longer than it was wide. In his celebrated *experimentum crucis* (crucial experiment), he isolated a single narrow coloured ray through an aperture in a wooden board and passed it through a second prism: the isolated red or violet ray bent at its exact characteristic index of refraction ("degree of refrangibility") without splitting into any further colours, whereas recombining all the separated spectral rays with a converging lens restored white light.

In Part II of Book I, Newton applies this dispersion law to explain both primary and secondary rainbows and shows why single-element glass telescope objectives inevitably suffer from chromatic aberration—motivating his invention and construction of the Newtonian reflecting telescope using a polished concave speculum-metal mirror.

Book II measures the periodic concentric coloured interference rings formed in a thin air film pressed between a convex lens and a flat glass plate (now called **Newton’s rings**), tabulating film thicknesses to a fraction of a hundred-thousandth of an inch and introducing periodic “fits of easy reflection and easy transmission.” Book III examines diffraction ("inflection") fringes around hair and knife edges, and concludes with Newton’s famous **31 Queries**—bold speculative essays on double refraction (polarization) in Iceland spar, short-range chemical and atomic forces, heat, and the particulate structure of matter.`,
  },
  {
    id: 'book-12',
    title: 'The Principles of Psychology',
    slug: 'the-principles-of-psychology',
    excerpt: 'William James’s monumental exploration of consciousness, habit formation, memory, attention, and the biological foundations of human mental experience.',
    featuredImage: 'https://archive.org/services/img/theprinciplesofp01jameuoft',
    thumbnail: 'https://archive.org/services/img/theprinciplesofp01jameuoft',
    category: {
      id: '12',
      name: 'Books',
      slug: 'books',
      color: '#818cf8',
      icon: '📚',
    },
    author: {
      id: 'william-james',
      displayName: 'William James',
    },
    tags: ['Psychology', 'Neuroscience', 'Consciousness', 'Brain', 'Life Sciences'],
    readTime: 32,
    isFeatured: false,
    viewsCount: 1220,
    likesCount: 345,
    publishedAt: '2024-11-24T14:30:00Z',
    bookDetails: {
      originalAuthor: 'William James, M.D.',
      firstPublished: 1890,
      pages: 689,
      subjects: ['Stream of Consciousness', 'Neurophysiology', 'Habit Architecture', 'Emotion Theories'],
      license: 'Public-domain archive edition — free access; verify local copyright rules.',
      readOnlineUrl: 'https://archive.org/details/theprinciplesofp01jameuoft/mode/2up',
      downloadPdfUrl: 'https://archive.org/download/theprinciplesofp01jameuoft/theprinciplesofp01jameuoft.pdf',
      downloadEpubUrl: 'https://archive.org/download/theprinciplesofp01jameuoft/theprinciplesofp01jameuoft.epub',
      iaDetailsUrl: 'https://archive.org/details/theprinciplesofp01jameuoft',
    },
    content: `Completed in 1890 after twelve years of labour by Harvard physician, physiologist, and philosopher William James, The Principles of Psychology (here Volume I of the original two-volume work) established experimental and functional psychology in the English-speaking world. Trained in anatomy and medicine under Jeffries Wyman and Louis Agassiz and deeply influenced by Darwinian biology and German psychophysics (Helmholtz, Wundt), James insisted that human consciousness must be studied as an evolved biological organ whose primary function is guiding adaptive action in a complex environment.

Volume I opens with chapters on the scope of psychology and the neuroanatomy of the cerebral hemispheres before delivering four of the most influential chapters in cognitive science:
- **Chapter IV (Habit):** Treats habit formation as a physical property of nervous tissue—what modern neuroscience calls **neuroplasticity**. Just as a sheet of paper once folded creases more easily along the same line, nerve currents leave structural pathways in the brain that automate routine skills and free higher conscious attention for novel problems.
- **Chapter IX (The Stream of Thought):** Rejects John Locke and David Hume’s atomistic “empiricist” claim that experience is built out of discrete, static elementary sensations glued together by association. James shows that consciousness is personal, continuously changing, sensibly continuous like a flowing river ("the stream of consciousness"), and selective—complete with “transitive” feelings of relation and a surrounding halo or “fringe” of context.
- **Chapter XI (Attention) and Chapter XVI (Memory):** Provides the classic definition of selective focal attention ("the taking possession by the mind, in clear and vivid form, of one out of what seem several simultaneously possible objects or trains of thought") and distinguishes primary (short-term working) memory from secondary (long-term consolidated) memory, explaining why elaborative associative encoding beats rote repetition.`,
  },
  {
    id: 'book-13',
    title: 'An Introduction to Mathematics',
    slug: 'an-introduction-to-mathematics',
    excerpt: 'Alfred North Whitehead’s short, clear introduction to the ideas behind mathematics: variables, coordinate geometry, and the symbolic language of science.',
    featuredImage: 'https://www.gutenberg.org/cache/epub/41568/pg41568.cover.medium.jpg',
    thumbnail: 'https://www.gutenberg.org/cache/epub/41568/pg41568.cover.medium.jpg',
    category: {
      id: '12',
      name: 'Books',
      slug: 'books',
      color: '#818cf8',
      icon: '📚',
    },
    author: {
      id: 'alfred-north-whitehead',
      displayName: 'Alfred North Whitehead',
    },
    tags: ['Mathematics', 'Philosophy', 'Logic', 'Calculus', 'Computing Foundations'],
    readTime: 16,
    isFeatured: false,
    viewsCount: 910,
    likesCount: 275,
    publishedAt: '2024-11-20T11:45:00Z',
    bookDetails: {
      originalAuthor: 'Alfred North Whitehead, Sc.D., F.R.S.',
      firstPublished: 1911,
      pages: 256,
      subjects: ['Symbolic Notation', 'Variables & Functions', 'Coordinate Geometry', 'Infinitesimal Calculus'],
      license: 'Public-domain archive edition — free access; verify local copyright rules.',
      readOnlineUrl: 'https://www.gutenberg.org/ebooks/41568',
      downloadPdfUrl: 'https://www.gutenberg.org/files/41568/41568-pdf.pdf',
      iaDetailsUrl: 'https://www.gutenberg.org/ebooks/41568',
      archiveName: 'Project Gutenberg',
    },
    content: `Published in 1911 for the Home University Library of Modern Knowledge right as Alfred North Whitehead and Bertrand Russell were completing *Principia Mathematica*, An Introduction to Mathematics was written to cure a chronic defect in science education: students are drilled for years in mechanical algebraic manipulation without ever being shown the grand conceptual purpose of the ideas they are using.

Whitehead strips away technical pedantry to focus on the few foundational abstractions that give mathematics its power over nature:
- **Abstraction and the variable:** Why stepping back from concrete apples or stones to the arbitrary symbol x or y allows one single line of algebraic reasoning to hold simultaneously across economics, mechanics, and geometry.
- **The cognitive ergonomics of good notation:** Comparing Roman numerals with Indo-Arabic positional notation and algebraic symbols, Whitehead explains how well-chosen notation relieves the conscious mind of mechanical burden so human attention can focus on deeper structural relationships.
- **Generalization of number and coordinate geometry:** Tracing how the requirements of algebraic closure forced mathematicians to expand from natural counting numbers to negative numbers, fractions, irrationals, and two-dimensional complex numbers (a + bi), and how René Descartes’s coordinate axes unified algebra and geometry by turning curves into equations and equations into geometric loci.
- **Periodicity, trigonometry, and differential calculus:** Showing how periodic functions and Fourier harmonic analysis model oscillating waves, tides, alternating electric currents, and planetary orbits, before concluding with a crystal-clear exposition of limits, rates of change, and the differential calculus of Newton and Leibniz.`,
  },
  {
    id: 'book-14',
    title: 'The Expression of the Emotions in Man and Animals',
    slug: 'the-expression-of-the-emotions-in-man-and-animals',
    excerpt: 'Darwin’s pioneering 1872 study of facial expressions in humans and animals, one of the first science books illustrated with photographs.',
    featuredImage: 'https://archive.org/services/img/expressionofemot1872darw',
    thumbnail: 'https://archive.org/services/img/expressionofemot1872darw',
    category: {
      id: '12',
      name: 'Books',
      slug: 'books',
      color: '#818cf8',
      icon: '📚',
    },
    author: {
      id: 'charles-darwin',
      displayName: 'Charles Darwin',
      avatar: '/images/scientists/charles-darwin.webp',
    },
    tags: ['Biology', 'Psychology', 'Darwin', 'Artificial Intelligence', 'Neuroscience'],
    readTime: 19,
    isFeatured: false,
    viewsCount: 760,
    likesCount: 205,
    publishedAt: '2024-11-17T08:30:00Z',
    bookDetails: {
      originalAuthor: 'Charles Darwin, M.A., F.R.S.',
      firstPublished: 1872,
      pages: 374,
      subjects: ['Facial Muscle Mechanics', 'Universal Expressions', 'Animal Ethology', 'Neuromuscular Responses'],
      license: 'Public-domain archive edition — free access; verify local copyright rules.',
      readOnlineUrl: 'https://archive.org/details/expressionofemot1872darw/mode/2up',
      downloadPdfUrl: 'https://archive.org/download/expressionofemot1872darw/expressionofemot1872darw.pdf',
      downloadEpubUrl: 'https://archive.org/download/expressionofemot1872darw/expressionofemot1872darw.epub',
      iaDetailsUrl: 'https://archive.org/details/expressionofemot1872darw',
    },
    content: `Originally intended as a single chapter inside *The Descent of Man* before growing into a standalone 1872 monograph, Charles Darwin’s The Expression of the Emotions in Man and Animals founded evolutionary ethology, nonverbal communication research, and comparative affective neuroscience.

At the time, anatomist Sir Charles Bell had argued in *Anatomy and Philosophy of Expression* that human facial muscles were specially created exclusively to express human spiritual sentiments. Darwin dismantled that claim by showing functional and anatomical continuity between human facial expressions (grief, weeping, laughter, snarling anger, disgust, fear, surprise, and blushing) and the visceral and muscular actions of dogs, cats, horses, and non-human primates.

To gather cross-cultural and physiological data, Darwin combined six innovative empirical methods:
1. Detailed developmental observations of newborn infants (including his firstborn son William Erasmus Darwin) before they could learn expressions by social imitation.
2. Clinical reports from psychiatrist James Crichton-Browne on emotional expression in patients at the West Riding Lunatic Asylum.
3. Experiments showing galvanized electrical photographs of facial muscle contractions produced by French neurologist Guillaume-Benjamin Duchenne de Boulogne to blind observers to see which emotions they recognized.
4. Studying classical sculpture and painting to test whether artistic conventions exaggerated real muscular anatomy.
5. Direct behavioural observation of domestic and zoo animals (such as hair erection, ear flattening, and teeth baring).
6. A 16-question cross-cultural survey distributed in 1867 to thirty-six observers and missionaries across Africa, Asia, Australia, and the Americas to test whether isolated human populations displayed and recognized the same core facial movements.

Produced using Oscar Rejlander’s heliotype photographic plates, it became one of the earliest scientific treatises in publishing history to incorporate mechanical photographic reproductions as primary biological evidence.`,
  },
  {
    id: 'book-15',
    title: 'Astronomy for Amateurs',
    slug: 'astronomy-for-amateurs',
    excerpt: 'Camille Flammarion’s poetic guide to observational stargazing, constellations, lunar landscapes, and planetary wonders for the curious night-sky observer.',
    featuredImage: 'https://archive.org/services/img/astronomyforamat00flamrich',
    thumbnail: 'https://archive.org/services/img/astronomyforamat00flamrich',
    category: {
      id: '12',
      name: 'Books',
      slug: 'books',
      color: '#818cf8',
      icon: '📚',
    },
    author: {
      id: 'camille-flammarion',
      displayName: 'Camille Flammarion',
    },
    tags: ['Astronomy', 'Stargazing', 'Constellations', 'Planets', 'Space'],
    readTime: 17,
    isFeatured: false,
    viewsCount: 820,
    likesCount: 220,
    publishedAt: '2024-11-14T15:00:00Z',
    bookDetails: {
      originalAuthor: 'Camille Flammarion',
      firstPublished: 1904,
      pages: 324,
      subjects: ['Naked-Eye Astronomy', 'Solar System Exploration', 'Stellar Constellations', 'Comets & Meteors'],
      license: 'Public-domain archive edition — free access; verify local copyright rules.',
      readOnlineUrl: 'https://archive.org/details/astronomyforamat00flamrich/mode/2up',
      downloadPdfUrl: 'https://archive.org/download/astronomyforamat00flamrich/astronomyforamat00flamrich.pdf',
      downloadEpubUrl: 'https://archive.org/download/astronomyforamat00flamrich/astronomyforamat00flamrich.epub',
      iaDetailsUrl: 'https://archive.org/details/astronomyforamat00flamrich',
    },
    content: `Written by French astronomer, observatory founder at Juvisy-sur-Orge, and founder of the Société Astronomique de France Camille Flammarion (1842–1925) and published in Frances A. Welby’s authorized English translation in 1904, Astronomy for Amateurs ( originally *L’Astronomie des Dames*) was designed to turn passive readers into active observers of the night sky.

Flammarion begins with an invitation to contemplation and observation, explaining how Earth’s diurnal rotation and annual orbital revolution create the shifting canopy of the constellations. Step by step, he teaches the reader to orient by Ursa Major (the Great Bear) and Polaris, trace the zodiacal belt along the ecliptic, and identify first-magnitude stars and coloured binary systems across the northern and equatorial skies.

Moving inward to the Solar System, Flammarion explains the spectroscopy and sunspot cycles of the Sun, the phases, volcanic ring-mountains, and rilles of the Moon, and the telescopic appearance of Mercury, Venus, Mars, Jupiter, Saturn, Uranus, and Neptune, followed by chapters on periodic comets, shooting stars (meteoroids), and variable and multiple stars. While Flammarion’s romantic enthusiasm for the plurality of inhabited worlds—particularly his optimistic interpretation of Martian surface changes—belongs to pre-spacecraft Victorian and Belle Époque astronomy, his visual observing guidance and geometric explanations of celestial motions remain an inspiring gateway to practical skywatching.`,
  },
];

const GUTENBERG_BOOKS: ScienceBook[] = GUTENBERG_BOOK_SPECS.map((book, index) => ({
  id: `gutenberg-${book.ebookId}`,
  title: book.title,
  slug: book.slug,
  excerpt: book.excerpt,
  content: book.overview,
  featuredImage: BOOK_COVERS[book.slug] ?? `https://www.gutenberg.org/cache/epub/${book.ebookId}/pg${book.ebookId}.cover.medium.jpg`,
  thumbnail: BOOK_COVERS[book.slug] ?? `https://www.gutenberg.org/cache/epub/${book.ebookId}/pg${book.ebookId}.cover.medium.jpg`,
  category: {
    id: '12',
    name: 'Books',
    slug: 'books',
    color: '#818cf8',
    icon: '📚',
  },
  author: {
    id: book.authorId,
    displayName: book.author,
  },
  tags: book.tags,
  readTime: Math.max(10, Math.min(30, 12 + book.subjects.length * 2)),
  isFeatured: index < 4,
  viewsCount: 0,
  likesCount: 0,
  publishedAt: '2026-09-17T09:00:00Z',
  bookDetails: {
    originalAuthor: book.author,
    firstPublished: book.firstPublished,
    pages: 0,
    subjects: book.subjects,
    license: 'Public domain in the USA — free access; readers outside the USA should check local copyright law.',
    readOnlineUrl: `https://www.gutenberg.org/ebooks/${book.ebookId}`,
    downloadPdfUrl: book.pdfUrl,
    downloadEpubUrl: book.hasEpub === false
      ? undefined
      : `https://www.gutenberg.org/ebooks/${book.ebookId}.epub3.images`,
    iaDetailsUrl: `https://www.gutenberg.org/ebooks/${book.ebookId}`,
    archiveName: 'Project Gutenberg',
  },
}));

const NORMALIZED_ARCHIVE_BOOKS: ScienceBook[] = ARCHIVE_BOOKS.map((book) => ({
  ...book,
  featuredImage: BOOK_COVERS[book.slug] ?? book.featuredImage,
  thumbnail: BOOK_COVERS[book.slug] ?? book.thumbnail,
  bookDetails: {
    ...book.bookDetails,
    license: 'Public-domain archive edition — free access; readers should check the copyright rules that apply where they live.',
    archiveName: book.bookDetails.archiveName ?? 'Internet Archive',
  },
}));

export const SCIENCE_BOOKS: ScienceBook[] = [
  ...NORMALIZED_ARCHIVE_BOOKS,
  ...GUTENBERG_BOOKS,
];
