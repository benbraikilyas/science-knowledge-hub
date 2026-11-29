export interface GutenbergBookSpec {
  title: string;
  slug: string;
  author: string;
  authorId: string;
  firstPublished: number | string;
  ebookId: number;
  excerpt: string;
  subjects: string[];
  tags: string[];
  overview: string;
  pdfUrl?: string;
  hasEpub?: boolean;
}

// Every record below links to an official Project Gutenberg catalog entry.
// The descriptions are original ScienceHub summaries, not publisher copy.
export const GUTENBERG_BOOK_SPECS: GutenbergBookSpec[] = [
  {
    title: 'Astronomy for Beginners',
    slug: 'astronomy-for-beginners-carrington',
    author: 'Hereward Carrington',
    authorId: 'hereward-carrington',
    firstPublished: 1925,
    ebookId: 78112,
    excerpt: 'A compact, approachable tour of the Solar System, stars, observing tools, calendars, and the scale of the universe.',
    subjects: ['Introductory Astronomy', 'Solar System', 'Stars', 'Observing'],
    tags: ['Astronomy', 'Beginner', 'Stargazing', 'Solar System'],
    overview: `Hereward Carrington’s 1925 handbook was written for general readers who wanted an accessible conceptual map of observational astronomy before confronting spherical trigonometry or celestial mechanics. Moving systematically outward from Earth, the text explains diurnal rotation, seasonal axial tilt, lunar phases, and the geometry of solar and lunar eclipses before touring the terrestrial and giant planets, comets, meteor streams, and the sidereal universe.

A particularly instructive feature of the book is its attention to practical astronomical measurement. Carrington explains how meridian transit instruments regulate civil timekeeping, how parallax triangles establish the distance to the Moon and nearby stars, and how early spectroscopes allowed observers to identify chemical elements in solar and stellar atmospheres from dark absorption lines.

Because it was published in 1925, the volume captures popular astronomy at a dramatic historical hinge. Edwin Hubble was just demonstrating using Cepheid variable stars at Mount Wilson that spiral nebulae such as Andromeda are independent island universes far outside the Milky Way, and nuclear fusion had not yet been identified as the engine powering stellar luminosity. Reading Carrington today offers both a clear primer on naked-eye sky geometry and a primary window into how astronomy looked on the eve of modern extragalactic cosmology.`,
  },
  {
    title: 'The Story of the Heavens',
    slug: 'the-story-of-the-heavens',
    author: 'Robert Stawell Ball',
    authorId: 'robert-stawell-ball',
    firstPublished: 1885,
    ebookId: 27378,
    excerpt: 'A richly illustrated nineteenth-century journey through planets, stars, telescopes, and the history of astronomical discovery.',
    subjects: ['Astronomy', 'Celestial Mechanics', 'Observational History', 'Planets'],
    tags: ['Astronomy', 'History of Science', 'Stars', 'Planets'],
    overview: `Sir Robert Stawell Ball—Royal Astronomer of Ireland at Dunsink Observatory and later Lowndean Professor of Astronomy and Geometry at Cambridge—combined formidable mathematical skill in classical mechanics with the narrative gifts of one of Victorian Britain’s most celebrated scientific lecturers. First published in 1885, The Story of the Heavens became a benchmark of serious public science communication.

Rather than treating astronomy as a static catalogue of celestial facts, Ball reconstructs the chains of physical and geometric inference by which astronomers measure objects they can never touch. He walks the reader through transits of Venus and the determination of the astronomical unit, the aberration of starlight, Bessel’s first successful measurement of stellar parallax at 61 Cygni, Adams and Le Verrier’s mathematical prediction of Neptune from perturbations in the orbit of Uranus, and the gravitational theory of ocean tides.

Later chapters tour solar sunspots and prominences, lunar crater topography, the satellites of Mars, Jupiter’s dynamic belts, Saturn’s rings, periodic comet orbits, double-star dynamics, and unresolved nebulae. Even where twentieth-century nuclear astrophysics and space probes transformed physical details—such as replacing Helmholtz-Kelvin gravitational contraction with hydrogen fusion in the solar core—Ball’s exposition of classical celestial mechanics and observational reasoning remains a masterclass in scientific pedagogy.`,
  },
  {
    title: 'Cosmos, Volume I',
    slug: 'cosmos-physical-description-universe-volume-one',
    author: 'Alexander von Humboldt',
    authorId: 'alexander-von-humboldt',
    firstPublished: 1845,
    ebookId: 14565,
    excerpt: 'Humboldt’s ambitious attempt to connect astronomy, geography, climate, geology, and life into one evidence-based portrait of nature.',
    subjects: ['Cosmography', 'Physical Geography', 'Astronomy', 'History of Science'],
    tags: ['Cosmos', 'Earth Science', 'Astronomy', 'Nature'],
    overview: `Published in German in 1845 after decades of field expeditions across the Orinoco, the Andes, Mexico, and Central Asia, Volume I of Alexander von Humboldt’s Cosmos (Kosmos: Entwurf einer physischen Weltbeschreibung) attempted an unprecedented intellectual synthesis: portraying the physical universe from distant nebulae down to terrestrial lichens and human cultures as one interconnected dynamical whole governed by empirical law.

Humboldt opens with two influential methodological essays on the scientific study of nature and the physical limits of human observation, arguing that quantitative measurement and aesthetic appreciation reinforce rather than contradict each other. He then constructs a “portrait of nature” in two grand movements: first the celestial realm—double stars, nebulae, solar-system architecture, comets, and meteoric stones—and second the terrestrial realm of geophysics.

In the terrestrial chapters, Humboldt synthesizes global datasets on Earth’s figure, internal geothermal heat, terrestrial magnetism, seismic waves, volcanic chains along crustal fissures, ocean currents, isothermal climate zones, and the altitudinal biogeography of plants and animals. Although written before plate tectonics, radiometric dating, and Darwinian natural selection, Humboldt’s insistence on mapping isolines, comparing global instrument networks, and treating climate, geology, and living ecosystems as coupled variables laid the conceptual foundations of modern Earth-system science and biogeography.`,
  },
  {
    title: 'A Field Book of the Stars',
    slug: 'a-field-book-of-the-stars',
    author: 'William Tyler Olcott',
    authorId: 'william-tyler-olcott',
    firstPublished: 1907,
    ebookId: 20769,
    excerpt: 'A practical constellation guide designed to help beginners identify stars and seasonal patterns without advanced equipment.',
    subjects: ['Constellations', 'Observational Astronomy', 'Star Maps', 'Stargazing'],
    tags: ['Astronomy', 'Constellations', 'Field Guide', 'Stargazing'],
    overview: `William Tyler Olcott—an amateur astronomer who later co-founded the American Association of Variable Star Observers (AAVSO) in 1911 alongside Harvard College Observatory director Edward C. Pickering—designed A Field Book of the Stars in 1907 to solve a practical problem faced by every beginning observer: complex celestial atlases cluttered with faint stars and coordinate grids are nearly impossible to decode outdoors in the dark.

Olcott strips each constellation chart down to the naked-eye asterism—the bright geometric skeleton of first-, second-, and third-magnitude stars that strikes the eye immediately. Organizing the sky into four seasonal quarters (Spring, Summer, Autumn, and Winter evenings for mid-northern latitudes), he uses “star-hopping” pointer lines from unmistakable landmarks such as Ursa Major, Cassiopeia, Orion, and Cygnus to guide the observer systematically to neighbouring constellations.

Alongside each diagram, Olcott provides concise observational notes on visual double stars resolvable in field glasses or small refractors (such as Albireo and Mizar-Alcor), prominent variable stars like Algol (Beta Persei) and Mira (Omicron Ceti), open clusters such as the Pleiades and Beehive, and the classical Arabic and Graeco-Roman etymologies of star names. Because stellar proper motions alter constellation outlines imperceptibly over a single century, Olcott’s geometric star-hopping sequences remain directly usable under dark skies today.`,
  },
  {
    title: 'Curiosities of the Sky',
    slug: 'curiosities-of-the-sky',
    author: 'Garrett Putman Serviss',
    authorId: 'garrett-putman-serviss',
    firstPublished: 1909,
    ebookId: 6630,
    excerpt: 'A lively exploration of dark nebulae, star clusters, auroras, comets, meteors, and questions that challenged early astrophysics.',
    subjects: ['Astronomical Phenomena', 'Nebulae', 'Comets', 'Aurora'],
    tags: ['Astronomy', 'Nebulae', 'Comets', 'Aurora'],
    overview: `Published in 1909 by American astronomy writer and lecturer Garrett Putman Serviss, Curiosities of the Sky departs from the conventional planet-by-planet textbook format to focus on the most puzzling observational anomalies that confronted astronomers at the dawn of twentieth-century astrophysics.

Serviss devotes chapters to the enigmatic “coal sacks” and dark rifts in the Milky Way—asking whether they were literal empty tunnels peering through the stellar stratum or vast obscuring clouds of cold dark matter, a debate soon settled in favour of interstellar dust by E. E. Barnard’s wide-field long-exposure photographs. He examines star streaming and stellar migrations, the sudden flaring of novae (“temporary stars”), the dynamical stability of globular star clusters, the mystery of the zodiacal light and Gegenschein, and the connection between solar magnetic storms and terrestrial auroral curtains.

In the solar-system chapters, Serviss explores comet tail repulsion by radiation pressure, the breakup of Biela’s Comet into meteor showers, the architecture of Saturn’s ring system, and the habitability debates surrounding Mars and Venus. Reading these essays today demonstrates how physical astronomy progresses: disciplined visual and photographic anomaly-hunting identifies the exact puzzles that later spectroscopy, plasma physics, and space missions eventually solve.`,
  },
  {
    title: 'The New Physics and Its Evolution',
    slug: 'the-new-physics-and-its-evolution',
    author: 'Lucien Poincaré',
    authorId: 'lucien-poincare',
    firstPublished: 1908,
    ebookId: 15207,
    excerpt: 'A contemporary account of physics as X-rays, radioactivity, ions, and new ideas about matter disrupted older frameworks.',
    subjects: ['Modern Physics', 'Radioactivity', 'Electromagnetism', 'Matter'],
    tags: ['Physics', 'Radioactivity', 'History of Science', 'Matter'],
    overview: `Written at the height of the turn-of-the-century experimental revolution by French physicist and Inspecteur Général of Public Instruction Lucien Poincaré (cousin of mathematician Henri Poincaré), The New Physics and Its Evolution captures physical science in the middle of a profound structural transition between 1895 and 1908.

Within a single decade, Wilhelm Röntgen’s discovery of X-rays, Henri Becquerel and Marie and Pierre Curie’s isolation of radioactive elements, J. J. Thomson’s identification of the subatomic electron in cathode rays, and Hendrik Lorentz and Pieter Zeeman’s magneto-optical measurements had shattered the nineteenth-century assumption that atoms were immutable, indivisible hard spheres.

Poincaré surveys precision metrology, the conservation of energy, carnot thermodynamics, kinetic gas theory, electrolytic dissociation in solutions, wireless telegraphy via Hertzian electromagnetic waves, cathode and canal rays, radium emanations, and the crisis surrounding the luminiferous ether and electromagnetic mass. Because the book was written just before Ernest Rutherford’s 1911 nuclear atom, Niels Bohr’s 1913 quantum orbitals, and the widespread adoption of Einstein’s relativity, it offers historians and physics students an invaluable primary record of how leading experimentalists reasoned while the old classical framework was visibly cracking.`,
  },
  {
    title: "Five of Maxwell's Papers",
    slug: 'five-of-maxwells-papers',
    author: 'James Clerk Maxwell',
    authorId: 'james-clerk-maxwell',
    firstPublished: '1855–1871',
    ebookId: 4908,
    excerpt: 'Five papers spanning colour perception, rotational dynamics, experimental physics, and Maxwell’s view of scientific education.',
    subjects: ['Optics', 'Colour Vision', 'Rotational Dynamics', 'Experimental Physics'],
    tags: ['Physics', 'Maxwell', 'Optics', 'Experiments'],
    overview: `While James Clerk Maxwell is universally celebrated for his 1865 and 1873 electromagnetic field equations and the Maxwell-Boltzmann distribution in kinetic gas theory, this curated five-paper anthology reveals his equal mastery as an ingenious experimentalist, geometric mechanician, and philosopher of scientific education.

The collection opens with Maxwell’s early Edinburgh investigations (1855–1856) into quantitative colour vision and trichromatic colorimetry. Using his custom spinning colour top to blend calibrated sectors of vermilion, ultramarine, and emerald green against mixtures of black and white, Maxwell proved mathematically that human colour perception operates in a three-dimensional vector space of red-, green-, and blue-sensitive receptors—confirming Thomas Young’s hypothesis, diagnosing red-green colour blindness quantitatively, and laying the physical foundation for RGB colour photography and modern digital displays.

Also included are Maxwell’s paper on his dynamical top—which uses six adjusting screws and a coloured disk to visualize Euler’s equations of rigid-body rotation and Earth’s free nutation—his reflection on the classification of physical quantities into vectors and fluxes, and his landmark 1871 Introductory Lecture as the first Cavendish Professor of Experimental Physics at Cambridge, where he sets out the enduring philosophy of hands-on precision laboratory research.`,
  },
  {
    title: 'The Theory of Spectra and Atomic Constitution',
    slug: 'theory-of-spectra-and-atomic-constitution',
    author: 'Niels Bohr',
    authorId: 'niels-bohr',
    firstPublished: 1922,
    ebookId: 47464,
    excerpt: 'Three essays from the formative years of quantum theory connecting atomic structure with the spectral lines of elements.',
    subjects: ['Atomic Physics', 'Spectroscopy', 'Quantum Theory', 'Elements'],
    tags: ['Quantum Physics', 'Atoms', 'Spectroscopy', 'Bohr'],
    overview: `Published by Cambridge University Press in 1922—the same year Niels Bohr received the Nobel Prize in Physics—this volume brings together three milestone lectures written between 1913 and 1921 that trace the birth and maturation of the quantum theory of atomic structure.

In the first essay, “On the Spectrum of Hydrogen” (delivered in Copenhagen in December 1913), Bohr confronts the fatal instability of Ernest Rutherford’s nuclear atom under classical electrodynamics: an orbiting electron accelerating continuously around a positive nucleus should radiate away its energy in a fraction of a microsecond and spiral inward. Bohr introduces two radical quantum postulates—that atoms exist in discrete stationary energy states without radiating, and that electromagnetic radiation is emitted or absorbed only during transitions between two states according to Planck’s relation hν = E₁ - E₂—and derives the empirical Balmer and Rydberg spectral formulas from fundamental constants.

The second essay introduces Bohr’s **Correspondence Principle**, showing how quantum transition probabilities and frequencies must asymptotically merge with classical orbital harmonics in the limit of large quantum numbers. The longest third essay, “The Structure of the Atom and the Physical and Chemical Properties of the Elements,” uses X-ray and optical spectra to build the periodic table shell by shell from hydrogen to uranium, predicting that the undiscovered element 72 (hafnium) must be a zirconium homologue rather than a rare-earth metal—a prediction confirmed in Bohr’s Copenhagen institute months later.`,
  },
  {
    title: 'The Theory of Heat Radiation',
    slug: 'the-theory-of-heat-radiation',
    author: 'Max Planck',
    authorId: 'max-planck',
    firstPublished: 1906,
    ebookId: 40030,
    excerpt: 'Planck’s systematic treatment of thermal radiation and the problem that led to the quantum of action.',
    subjects: ['Thermal Radiation', 'Thermodynamics', 'Electromagnetism', 'Quantum Origins'],
    tags: ['Physics', 'Planck', 'Radiation', 'Quantum Theory'],
    overview: `Translated by Morton Masius from the 1913 second edition of Max Planck’s Vorlesungen über die Theorie der Wärmestrahlung (first published in 1906), The Theory of Heat Radiation is the definitive primary treatise in which the founder of quantum theory systematically links classical electrodynamics, macroscopic thermodynamics, statistical entropy, and the hypothesis of elementary energy quanta.

Planck begins by establishing the foundational laws of cavity (black-body) radiation: Gustav Kirchhoff’s proof that the ratio of emissive power to absorptive power inside a thermal enclosure depends only on frequency and temperature regardless of wall material; Maxwell’s electromagnetic radiation pressure; Josef Stefan and Ludwig Boltzmann’s T⁴ law for total energy density; and Wilhelm Wien’s displacement law derived from Adiabatic Doppler compression of reflected light waves.

He then demonstrates why classical equipartition of energy leads inevitably to the ultraviolet catastrophe (the Rayleigh-Jeans divergence at short wavelengths). To reconcile Ludwig Boltzmann’s combinatorial definition of entropy S = k ln W with precision infrared bolometer measurements at the Physikalisch-Technische Reichsanstalt in Berlin, Planck divides phase space into finite elementary cells of size h (Planck’s quantum of action) and derives his universal black-body distribution law—the equation that inaugurated twentieth-century quantum physics.`,
  },
  {
    title: 'Space—Time—Matter',
    slug: 'space-time-matter-hermann-weyl',
    author: 'Hermann Weyl',
    authorId: 'hermann-weyl',
    firstPublished: 1918,
    ebookId: 43006,
    excerpt: 'A geometric synthesis of relativity, gravitation, and matter written during the early development of modern spacetime physics.',
    subjects: ['General Relativity', 'Differential Geometry', 'Spacetime', 'Gravitation'],
    tags: ['Relativity', 'Mathematics', 'Spacetime', 'Geometry'],
    overview: `First published in German as Raum—Zeit—Materie in 1918 and translated into English by Henry L. Brose from the expanded fourth edition, Hermann Weyl’s treatise was hailed by Albert Einstein himself as a comprehensive and symphonic mathematical synthesis of special and general relativity.

Weyl constructs the architecture of spacetime physics from first principles. Chapter I develops Euclidean space and affine linear algebra; Chapter II builds Riemannian differential geometry, tensor analysis, and parallel transport of vectors on curved manifolds without embedding them in a higher-dimensional Euclidean space. Chapter III formulates special relativity, Hermann Minkowski’s four-dimensional world-geometry, and Maxwell-Lorentz electrodynamics in covariant tensor form.

Chapter IV presents Einstein’s general theory of relativity, deriving the gravitational field equations from David Hilbert’s variational action principle, solving the exterior Schwarzschild metric for planetary perihelion precession and light deflection, and analysing gravitational energy-momentum conservation and relativistic cosmology. Most famously, Weyl introduces the concept of **gauge invariance (Eichinvarianz)**—proposing that local length standards as well as vector directions might depend on path history. Although Einstein showed that Weyl’s original scale-gauge theory would make atomic spectral line frequencies history-dependent, Weyl’s reformulation of gauge symmetry as a local quantum phase invariance in 1929 became the mathematical cornerstone of quantum electrodynamics and the entire Standard Model of particle physics.`,
  },
  {
    title: 'Elementary Principles in Statistical Mechanics',
    slug: 'elementary-principles-statistical-mechanics',
    author: 'J. Willard Gibbs',
    authorId: 'j-willard-gibbs',
    firstPublished: 1902,
    ebookId: 50992,
    excerpt: 'The foundational ensemble approach connecting microscopic mechanical states with macroscopic thermodynamic behaviour.',
    subjects: ['Statistical Mechanics', 'Thermodynamics', 'Probability', 'Dynamics'],
    tags: ['Physics', 'Statistics', 'Thermodynamics', 'Gibbs'],
    overview: `Published in 1902 for the bicentennial of Yale University just a year before his death, Josiah Willard Gibbs’s Elementary Principles in Statistical Mechanics Developed with Special Reference to the Rational Foundation of Thermodynamics transformed how physicists connect microscopic dynamics to macroscopic heat, work, and entropy.

Where James Clerk Maxwell and Ludwig Boltzmann had focused primarily on the kinetic collisions of individual gas molecules, Gibbs introduced a far more general and abstract mathematical framework: the **statistical ensemble** in 2n-dimensional Hamiltonian phase space. Instead of tracking one system of n degrees of freedom over time, Gibbs considers an infinite conceptual collection of independent copies of the system distributed smoothly across phase space according to a probability density ρ(q, p), and applies Liouville’s theorem to prove that phase-space volume is conserved under Hamiltonian flow.

Gibbs systematically defines and analyses the **canonical ensemble** (systems in thermal equilibrium with a heat bath, governed by the exponential modulus e^(-E/Θ)), the **microcanonical ensemble** (isolated systems confined to a constant-energy shell), and the **grand canonical ensemble** (“petit” and “grand” ensembles allowing particle exchange via chemical potentials). By showing that ensemble averages obey exact formal analogies to the differential equations of classical thermodynamics—and by confronting the Gibbs paradox for mixing identical particles—Gibbs created a statistical architecture so general that it survived the transition from classical mechanics to quantum mechanics virtually intact.`,
  },
  {
    title: 'Treatise on Thermodynamics',
    slug: 'treatise-on-thermodynamics-planck',
    author: 'Max Planck',
    authorId: 'max-planck',
    firstPublished: 1897,
    ebookId: 50880,
    excerpt: 'A rigorous account of energy, entropy, equilibrium, phase change, gases, and chemical thermodynamics.',
    subjects: ['Thermodynamics', 'Entropy', 'Phase Equilibrium', 'Physical Chemistry'],
    tags: ['Physics', 'Thermodynamics', 'Entropy', 'Chemistry'],
    overview: `First published in 1897 and translated by Alexander Ogg, Max Planck’s Treatise on Thermodynamics (Vorlesungen über Thermodynamik) represents the pinnacle of classical macroscopic thermodynamics—deducing the physical and chemical equilibrium of matter strictly from two universal empirical postulates without relying on speculative mechanical hypotheses about the internal shapes of atoms.

Part I establishes fundamental empirical facts and definitions: thermometry, the equation of state of ideal and real Van der Waals gases, calorimetry, and heat capacities. Part II develops the First Law of Thermodynamics—the universal equivalence of mechanical work, electrical energy, and heat—and applies it to thermochemistry and heats of reaction.

Part III presents Planck’s celebrated formulation of the Second Law of Thermodynamics. Rejecting the popular but imprecise notion that the Second Law merely concerns the “unavailability” of mechanical work by human engineers, Planck grounds the law in the objective irreversibility of natural processes and proves the existence of a state function—entropy—that strictly increases in any spontaneous change inside an isolated system. Part IV then applies thermodynamic potentials and the Gibbs phase rule to derive the Clausius-Clapeyron equation for melting and vaporization, the law of mass action in gas reactions, osmotic pressure, freezing-point depression, and electrolytic dissociation in dilute solutions.`,
  },
  {
    title: 'On Growth and Form',
    slug: 'on-growth-and-form',
    author: "D'Arcy Wentworth Thompson",
    authorId: 'darcy-wentworth-thompson',
    firstPublished: 1917,
    ebookId: 55264,
    excerpt: 'A landmark study of how geometry, scaling, forces, and material constraints contribute to biological shape.',
    subjects: ['Mathematical Biology', 'Morphology', 'Scaling', 'Biomechanics'],
    tags: ['Biology', 'Mathematics', 'Morphology', 'Biomechanics'],
    overview: `Published in 1917 by Scottish zoologist, mathematician, and classical Greek scholar D’Arcy Wentworth Thompson, On Growth and Form is one of the great cross-disciplinary works of twentieth-century science—a book that founded modern mathematical biology and comparative biomechanics by asking how physical forces and geometric constraints directly shape living organisms.

Thompson opens with his famous chapter “On Magnitude,” applying Galileo’s square-cube scaling law across ten orders of magnitude in organismal size. Because an animal’s mass and weight grow with the cube of its linear dimension (L³) while muscle cross-sectional strength, bone load-bearing area, and respiratory surface area grow only with the square (L²), size dictates which physical forces dominate life: gravity rules elephants and whales, surface tension traps insects on a water film, and viscosity and Brownian motion govern bacteria.

Subsequent chapters analyse the differential rates of organic growth, the minimal-surface geometry of soap films and cellular tissues (Plateau’s laws), the logarithmic (equiangular) spiral in nautilus shells, rams’ horns, and sunflower phyllotaxis, and the engineering truss architecture of trabecular bone inside the human femur (where bone fibres align along principal stress trajectories like a Fairbairn crane). The final chapter introduces Thompson’s **Theory of Transformations**, showing how deforming a Cartesian coordinate grid maps the skull of an early Eocene horse or the body of a sunfish (*Orthagoriscus*) onto related species through smooth mathematical gradients of growth.`,
  },
  {
    title: 'Experimental Researches in Electricity, Volume I',
    slug: 'experimental-researches-electricity-volume-one',
    author: 'Michael Faraday',
    authorId: 'michael-faraday',
    firstPublished: 1839,
    ebookId: 14986,
    excerpt: 'Faraday’s laboratory record of induction, electrochemistry, fields, and the experimental foundations of electrical science.',
    subjects: ['Electromagnetic Induction', 'Electrochemistry', 'Electricity', 'Experiments'],
    tags: ['Physics', 'Electricity', 'Faraday', 'Experiments'],
    overview: `Collected and published in 1839 from fourteen series of papers read before the Royal Society of London between 1831 and 1838, Volume I of Michael Faraday’s Experimental Researches in Electricity is one of the greatest primary laboratory records in the history of physical science. Organized into 1,748 consecutively numbered paragraphs, it allows the reader to trace the exact experimental birth of electromagnetic engineering and modern field theory.

In the First and Second Series (November 1831 – January 1832), Faraday solves the puzzle that had eluded physicists for a decade after Hans Christian Ørsted discovered that an electric current deflects a magnetic compass needle: how to convert magnetism back into electricity. Winding two insulated copper coils onto opposite sides of an iron ring and plunging a permanent bar magnet into a helix connected to a galvanometer, Faraday proves that **electromagnetic induction is a dynamical effect**—current is induced only while magnetic lines of force are changing or being cut by a moving conductor. He immediately constructs the first continuous-current electromagnetic generator (the Faraday disk dynamo).

In Series III through VIII, Faraday proves the identity of electricities produced by voltaic batteries, frictional electrostatic machines, magneto-induction, thermoelectricity, and electric fishes, then establishes his **Two Laws of Electrolysis**: the mass of chemical decomposition at an electrode is strictly proportional to total electric charge passed and to the chemical equivalent weight of the ion. Along the way, working with William Whewell, he coins the enduring vocabulary of electrical science—*electrode, anode, cathode, ion, anion, cation, electrolyte, and dielectric*—and replaces action-at-a-distance with curved **lines of magnetic and electric force** filling space.`,
  },
  {
    title: 'Science and the Modern World',
    slug: 'science-and-the-modern-world',
    author: 'Alfred North Whitehead',
    authorId: 'alfred-north-whitehead',
    firstPublished: 1925,
    ebookId: 68611,
    excerpt: 'A philosophical history of how scientific concepts reshaped modern thought, culture, and assumptions about nature.',
    subjects: ['Philosophy of Science', 'Scientific Revolution', 'Modernity', 'Nature'],
    tags: ['Science', 'Philosophy', 'History', 'Whitehead'],
    overview: `Delivered as the Lowell Lectures at Harvard University in February 1925 and published later that year, Alfred North Whitehead’s Science and the Modern World examines how three centuries of mathematical physics reshaped Western civilization’s deepest unspoken assumptions about matter, time, causality, and value.

Whitehead begins by asking why modern experimental science erupted in seventeenth-century Europe. Paradoxically, he traces its psychological root not to pure rationalism alone, but to an inherited medieval conviction that nature is ordered down to its smallest detail combined with a stubborn anti-rationalist empiricism— embodied by Galileo, Francis Bacon, Newton, and the Royal Society—that insisted on looking at “stubborn and irreducible facts.”

Through chapters on the Century of Genius, the eighteenth-century Enlightenment, the nineteenth-century synthesis of energy conservation, evolution, and industrial technology, and the twentieth-century revolutions of relativity and early quantum theory, Whitehead diagnoses what he famously termed the **Fallacy of Misplaced Concreteness**: mistaking a brilliantly successful mathematical abstraction (instantaneous point-masses moving through passive Euclidean space void of intrinsic relationships or qualities) for concrete physical reality itself. To reconcile the mechanistic physics of Newton and Maxwell with biological organism, evolutionary emergence, and quantum discontinuity, Whitehead outlines an alternative “philosophy of organism” in which interconnected events and processes rather than isolated inert particles are the fundamental units of nature.`,
  },
  {
    title: 'The Voyage of the Beagle',
    slug: 'the-voyage-of-the-beagle',
    author: 'Charles Darwin',
    authorId: 'charles-darwin',
    firstPublished: 1839,
    ebookId: 944,
    excerpt: 'Darwin’s field journal of geology, wildlife, environments, and people encountered during the global voyage that shaped his science.',
    subjects: ['Natural History', 'Geology', 'Biogeography', 'Exploration'],
    tags: ['Biology', 'Darwin', 'Geology', 'Natural History'],
    overview: `First published in 1839 as Darwin’s Journal and Remarks (and revised in 1845 into its classic form), The Voyage of the Beagle chronicles the five-year circumnavigation of the globe (December 1831 – October 1836) aboard the Royal Navy survey brig HMS Beagle under Captain Robert FitzRoy that transformed twenty-two-year-old Charles Darwin from an amateur beetle collector into one of history’s most penetrating geological and biological thinkers.

Equipped with the first volume of Charles Lyell’s *Principles of Geology*, Darwin tested uniformitarian geology—the thesis that slow, continuous processes acting over immense spans of time build and erode Earth’s crust—against the landscapes of South America and the Pacific. At Punta Alta and along the Pampas of Argentina, he excavated giant fossil quadrupeds (*Megatherium*, *Glyptodon*, *Toxodon*) whose skeletal anatomy closely resembled living diminutive South American sloths and armadillos, establishing the “law of the succession of types” on the same continent.

In Chile, after experiencing the devastating February 1835 Concepción earthquake first-hand, Darwin measured freshly uplifted mussel beds along the coast and discovered petrified marine seashells and fossilized forest trees high in the Andes, proving that mountain chains rise gradually through repeated seismic elevations. In the Galápagos archipelago and the Keeling (Cocos) Islands, he documented how distinct mockingbird, finch, and giant tortoise varieties inhabited neighbouring volcanic islands, and formulated his deductive theory of how fringing coral reefs evolve into barrier reefs and ring-shaped atolls as volcanic islands slowly subside into the ocean.`,
  },
  {
    title: "Man's Place in Nature and Other Essays",
    slug: 'mans-place-in-nature-and-other-essays',
    author: 'Thomas Henry Huxley',
    authorId: 'thomas-henry-huxley',
    firstPublished: 1863,
    ebookId: 40257,
    excerpt: 'Comparative anatomy, fossils, evolution, and scientific reasoning in essays that brought human origins into public debate.',
    subjects: ['Human Evolution', 'Comparative Anatomy', 'Zoology', 'Scientific Method'],
    tags: ['Biology', 'Evolution', 'Anatomy', 'Huxley'],
    overview: `Published in 1863—four years after Charles Darwin’s Origin of Species and eight years before Darwin published The Descent of Man—Thomas Henry Huxley’s Evidence as to Man’s Place in Nature was the first major scientific monograph to apply evolutionary comparative anatomy directly to the question of human origins.

Huxley organizes the core treatise into three tightly argued chapters. First, he critically reviews the historical reports and behavioral natural history of the anthropoid (man-like) apes—the gibbon, orangutan, chimpanzee, and gorilla. Second, he conducts a bone-by-bone, muscle-by-muscle, and brain-by-brain embryological and anatomical comparison across primates. Refuting anatomist Richard Owen’s claim that the human brain possessed unique structures (such as the hippocampus minor) absent in apes, Huxley establishes his famous **pithecoid rule**: in every measurable anatomical character—dentition, pelvis, hand and foot bones, cranial capacity, and cerebral convolutions—the structural differences between Homo sapiens and the gorilla or chimpanzee are smaller than the differences separating the gorilla from lower monkeys.

In the third chapter, Huxley examines the sparse fossil hominin crania then known to science, notably the Engis skull from Belgium and the Neanderthal calvaria discovered in Germany in 1856, concluding that while Neanderthals were fully human rather than a missing link, they demonstrated ancient morphological variation consistent with descent from a common primate stock. The volume also includes Huxley’s classic methodological lectures on how paleontology and everyday deductive reasoning operate by identical rules of evidence.`,
  },
  {
    title: 'The Evolution of Modern Medicine',
    slug: 'the-evolution-of-modern-medicine',
    author: 'William Osler',
    authorId: 'william-osler',
    firstPublished: 1921,
    ebookId: 1566,
    excerpt: 'A physician’s historical survey from ancient healing traditions to anatomy, circulation, microscopy, and laboratory medicine.',
    subjects: ['History of Medicine', 'Anatomy', 'Physiology', 'Medical Science'],
    tags: ['Medicine', 'History of Science', 'Biology', 'Public Health'],
    overview: `Delivered as the Silliman Memorial Lectures at Yale University in April 1913 and published posthumously in 1921, The Evolution of Modern Medicine by Sir William Osler—founding Physician-in-Chief at Johns Hopkins Hospital, author of The Principles and Practice of Medicine, and Regius Professor of Medicine at Oxford—traces the long struggle to transform healing from magical and dogmatic authority into an empirical, bedside-and-laboratory science.

Across six sweeping chapters, Osler examines prehistoric trepanning and Egyptian papyri (such as the Edwin Smith and Ebers papyri) before analysing the pivotal Greek breakthrough of the Hippocratic school: treating disease as a natural physiological process recorded through systematic clinical case histories, coupled with Galen’s experimental physiology and anatomical synthesis.

Crucially, Osler devotes extensive attention to medieval and Islamic Golden Age medicine—highlighting how Nestorian translators at Jundishapur and Baghdad, alongside clinicians and encyclopedists such as Al-Razi (Rhazes, who distinguished smallpox from measles), Ibn Sina (Avicenna, whose Canon of Medicine organized clinical pharmacology and diagnosis for five centuries), and Andalusian surgeons and physicians preserved, critiqued, and expanded medical practice. The final chapters chart the Renaissance anatomical revolution of Leonardo da Vinci and Andreas Vesalius (*De humani corporis fabrica*, 1543), William Harvey’s quantitative proof of blood circulation (*De Motu Cordis*, 1628), the rise of morbid pathology, physical percussion and Laennec’s stethoscope, surgical anaesthesia, and the nineteenth-century triumph of Pasteur, Koch, and Lister’s germ theory and preventive public sanitation.`,
  },
  {
    title: 'The Natural History of Selborne',
    slug: 'the-natural-history-of-selborne',
    author: 'Gilbert White',
    authorId: 'gilbert-white',
    firstPublished: 1789,
    ebookId: 1408,
    excerpt: 'Detailed letters and observations showing how patient attention to one place can reveal migration, behaviour, weather, and ecology.',
    subjects: ['Natural History', 'Birds', 'Ecology', 'Phenology'],
    tags: ['Biology', 'Ecology', 'Birds', 'Field Observation'],
    overview: `First published in 1789 and never out of print since, The Natural History and Antiquities of Selborne compiles 110 scientific letters written by the curate and field naturalist Gilbert White (1720–1793) to two leading British zoologists: Thomas Pennant (author of *British Zoology*) and the Hon. Daines Barrington of the Royal Society.

Whereas most eighteenth-century naturalists worked inside museum cabinets examining dead dried specimens sent back from colonial expeditions, White pioneered **in situ field ecology and ethology**—studying living organisms within their native habitat across decades of continuous daily observation in one small Hampshire parish of chalk downs, beech hangers, and sunken lanes.

White’s letters made lasting empirical contributions to zoology. Listening carefully to avian vocalizations and nesting habits rather than relying on nearly identical plumage in dead skins, he became the first English naturalist to distinguish three separate species of *Phylloscopus* leaf warblers (the chiffchaff, willow warbler, and wood warbler). He identified Britain’s smallest native mammal, the harvest mouse (*Micromys minutus*), analysed the vital soil-building and aerating work of earthworms (a four-page letter that directly inspired Charles Darwin’s final 1881 monograph on earthworms), and kept meticulous multi-decade phenological calendars of spring bird arrivals, insect emergences, rainfall, and frosts that still serve modern climate and biodiversity researchers as a pre-industrial baseline.`,
  },
];
