# Course Roadmap

The library is shelved by **field** (the subject area) and, within each field, by **tier** (difficulty). **Tier F** foundations sit below college level; **Tier 0** refreshers reactivate dormant knowledge (short, fast-paced); **Tier 1** bridge courses build the rigor and machinery grad-level material assumes; **Tier 2** is the destination material. Courses unlock when their prerequisites reach the ~60% mark — you don't need to finish a prereq to start.

**Target:** every course ends at "enough to be dangerous" — defined per course by a concrete *Dangerous Checklist* in its syllabus (can-do statements, not topics covered).

Field expansion (Foundations, CS, Chemistry, Engineering, Earth/Space, Life Sciences, and the Philosophy / Politics & Society / Catholic Theology fields) is planned in [EXPANSION.md](EXPANSION.md); the three prose fields follow [HUMANITIES-BUILD-BRIEF.md](HUMANITIES-BUILD-BRIEF.md), and History (Phase 12) follows [HISTORY-BUILD-BRIEF.md](HISTORY-BUILD-BRIEF.md); [roadmap.json](roadmap.json) is the machine-readable companion — keep the two in sync.

## Fields

| Field | Status |
|---|---|
| Foundations | seeding (Tier F) |
| Mathematics | established |
| Computer Science | seeding |
| Physics | established |
| Chemistry | seeding |
| Engineering | seeding (nuclear = flagship) |
| Earth & Space | seeding |
| Life Sciences | seeding |
| Economics & Finance | established |
| Politics & Society | planned |
| Philosophy | planned |
| Catholic Theology | planned |
| History | seeding (44 courses, ranked) |

## Dependency graph

The graph is by tier (the difficulty axis); field is the orthogonal shelving axis.

```mermaid
graph TD
    subgraph T0["Tier 0 — Refreshers"]
        proofs[Proofs Primer]
        calc[Calculus]
        linalg[Linear Algebra]
        ode[Differential Equations]
        prob0[Probability & Stats]
        mech[Newtonian Mechanics]
        em[Electromagnetism]
        game0[Game Theory]
        micro0[Mathematical Micro]
        macro0[Macroeconomics]
    end
    subgraph T1["Tier 1 — Bridges"]
        ra[Real Analysis]
        ca[Complex Analysis]
        top[Topology]
        pt[Probability Theory]
        am[Analytical Mechanics]
        pde[PDEs]
        fa[Functional Analysis]
        dg[Differential Geometry]
        aa[Abstract Algebra]
        dyn[Dynamical Systems]
        sc[Stochastic Calculus]
        it[Information Theory]
        intl[International Economics]
        io[Industrial Organization]
        acf[Accounting & Corporate Finance]
        ehist[Economic History]
    end
    subgraph T2["Tier 2 — Destinations"]
        ggt[Grad Game Theory]
        gmicro[Grad Micro]
        qm[Quantum Mechanics]
        sm[Statistical Mechanics]
        rel[Relativity SR+GR]
        astro[Astrophysics]
        rt[Representation Theory]
        qft[Quantum Field Theory]
        fluid[Fluid Dynamics]
        gmacro[Grad Macro]
        econ[Econometrics]
        mfin[Mathematical Finance]
        sl[Statistical Learning]
    end

    calc --> ode
    calc --> prob0
    calc --> mech
    calc --> em
    proofs --> ra
    proofs --> top
    calc --> ra
    ra --> ca
    ra --> top
    ra --> pt
    prob0 --> pt
    ode --> mech
    ode --> em
    mech --> am
    calc --> micro0
    prob0 --> game0
    game0 --> ggt
    pt --> ggt
    ra --> ggt
    micro0 --> gmicro
    micro0 --> macro0
    micro0 --> intl
    macro0 --> intl
    micro0 --> io
    game0 --> io
    micro0 --> acf
    prob0 --> acf
    micro0 --> ehist
    macro0 --> ehist
    macro0 --> gmacro
    ra --> gmicro
    linalg --> gmicro
    linalg --> qm
    am --> qm
    ca --> qm
    pt --> sm
    am --> sm
    mech --> rel
    em --> rel
    am --> rel
    top --> rel
    linalg --> rel
    sm --> astro
    mech --> astro
    em --> astro
    rel --> astro
    qm --> astro

    calc --> pde
    ode --> pde
    ra --> pde
    ra --> fa
    linalg --> fa
    top --> fa
    calc --> dg
    linalg --> dg
    top --> dg
    proofs --> aa
    linalg --> aa
    ode --> dyn
    linalg --> dyn
    ra --> dyn
    pt --> sc
    ra --> sc
    pt --> it
    linalg --> it
    aa --> rt
    linalg --> rt
    qm --> qft
    rel --> qft
    am --> qft
    pde --> fluid
    mech --> fluid
    gmicro --> gmacro
    ra --> gmacro
    pt --> gmacro
    pt --> econ
    linalg --> econ
    prob0 --> econ
    sc --> mfin
    pt --> mfin
    gmicro --> mfin
    pt --> sl
    linalg --> sl
    prob0 --> sl

    pde -.-> qm
    fa -.-> qm
    rt -.-> qm
    dg -.-> rel
    it -.-> sm
```

*(Dashed edges are "deepens/illuminates" relationships, not hard prerequisites. Foundations sit below Tier 0 as an optional floor and are omitted from the graph to keep the refresher roots prereq-free. The graph shows the established core; expansion courses (see [EXPANSION.md](EXPANSION.md)) are listed in the field tables below with their prerequisites.)*

---

## Foundations

Below college level — the on-ramp for genuinely-from-scratch or very rusty fundamentals. No prerequisites.

| id | Course | Tier | Prereqs | Notes |
|---|---|---|---|---|
| `arithmetic-number-sense` | Arithmetic & Number Sense | F | — | Fractions, ratios, percents, estimation, mental math. The floor below algebra. |
| `algebra-foundations` | Algebra I & II | F | arithmetic | Equations, factoring, functions, exponents & logs. The language everything downstream is written in. |
| `geometry` | Euclidean Geometry | F | algebra | Congruence, similarity, circles, area — proof-based. The classic first taste of rigor. |
| `trigonometry` | Trigonometry | F | geometry, algebra | Unit circle, identities, triangle-solving, waves. The bridge from geometry to calculus. |
| `precalculus` | Precalculus | F | algebra, trig | Functions, polynomials, conics, sequences. Assembles the toolkit calculus assumes. |
| `discrete-math-intro` | Discrete Math for Beginners | F | arithmetic, algebra | Counting, logic, sets, basic proof. The gentle on-ramp to `proofs-primer` and CS. |

## Mathematics

| id | Course | Tier | Prereqs | Notes |
|---|---|---|---|---|
| `proofs-primer` | How to Read & Write Proofs | 0 | algebra, discrete-intro | Logic, sets, induction, epsilon-delta reading, proof patterns. The on-ramp to analysis and topology. |
| `calc-refresher` | Calculus (single + multivariable) | 0 | precalc | Through vector calculus (grad/div/curl, line & surface integrals) — E&M needs it. |
| `linalg-refresher` | Linear Algebra | 0 | precalc | Through spectral theorem and SVD; inner-product spaces (QM needs them). |
| `ode-refresher` | Differential Equations | 0 | calc | ODEs, linear systems, phase portraits, intro PDEs (separation of variables). |
| `prob-stat-refresher` | Probability & Statistics | 0 | calc | Distributions, expectation, LLN/CLT, Bayes, basic inference. |
| `real-analysis` | Real Analysis | 1 | proofs, calc | Sequences, limits, continuity, differentiation, Riemann integration, uniform convergence. |
| `complex-analysis` | Complex Analysis | 1 | real-analysis (½) | Holomorphy, Cauchy's theorem, residues, conformal maps. |
| `topology` | Topology | 1 | proofs, real-analysis (½) | Point-set core + taste of algebraic (fundamental group). |
| `probability-theory` | Probability Theory | 1 | prob-stat, real-analysis (½) | Measure-theoretic-lite: sigma-algebras, modes of convergence, conditional expectation, martingales intro. |
| `pdes` | Partial Differential Equations | 1 | calc, ode, real-analysis | Heat/wave/Laplace, separation of variables, Fourier & Green's functions, Sturm–Liouville. The workhorse QM/EM/GR lean on. |
| `functional-analysis` | Functional Analysis | 1 | real-analysis, linalg, topology | Banach/Hilbert spaces, operators, the spectral theorem. The rigorous home of QM. |
| `differential-geometry` | Differential Geometry | 1 | calc, linalg, topology | Manifolds, tensors, forms, connections, curvature. The honest foundation for GR & gauge theory. |
| `abstract-algebra` | Abstract Algebra | 1 | proofs, linalg | Groups, rings, fields, quotients, homomorphisms. Foundation for representation theory & coding. |
| `dynamical-systems` | Dynamical Systems & Chaos | 1 | ode, linalg, real-analysis | Flows, stability, bifurcations, chaos, strange attractors, routes to chaos. |
| `bayesian-statistics` | Bayesian Statistics | 1 | prob-stat, linalg | Priors, posteriors and predictions: estimating rates and averages, pooling many groups, Markov chain Monte Carlo, multilevel regression, model checking, and turning beliefs into decisions. |
| `stochastic-calculus` | Stochastic Calculus | 1 | probability-theory, real-analysis | Brownian motion, Itô calculus, SDEs, Girsanov, Feynman–Kac. The engine for mathematical finance. |
| `information-theory` | Information Theory | 1 | probability-theory, linalg | Entropy, mutual information, source & channel coding, max-entropy. Bridges stat-mech ↔ ML ↔ econ. |
| `discrete-mathematics` | Discrete Mathematics | 0 | discrete-intro | Logic, sets, combinatorics, recurrences, graphs — the mathematics of the discrete, and the backbone of CS. |
| `number-theory` | Number Theory | 1 | proofs | Primes, congruences, Diophantine equations, quadratic reciprocity, and the arithmetic behind RSA. |
| `graph-theory` | Graph Theory | 1 | proofs | Connectivity, trees, matchings, coloring, planarity, flows, and a taste of spectral graph theory. |
| `combinatorics` | Enumerative & Algebraic Combinatorics | 1 | proofs | Bijections, generating functions, inclusion–exclusion, permutations & partitions, Ramsey theory. |
| `numerical-analysis` | Numerical Analysis | 1 | calc, linalg | Floating point, root-finding, interpolation, quadrature, linear solvers, ODE integrators — with error & stability. |
| `convex-optimization` | Convex Optimization | 1 | calc, linalg, real-analysis | Convex sets & functions, duality, KKT conditions, gradient/Newton/interior-point methods. |
| `fourier-analysis` | Fourier & Harmonic Analysis | 1 | calc, ode, real-analysis | Fourier series & transforms, convergence, Parseval, distributions, applications to signals & PDEs. |
| `mathematical-logic` | Logic & Set Theory | 1 | proofs | Propositional & first-order logic, soundness & completeness, ZFC, ordinals & cardinals, a taste of Gödel. |
| `representation-theory` | Group & Representation Theory | 2 | abstract-algebra, linalg | Representations, characters, Lie groups/algebras. SU(2)/SO(3) = angular momentum & spin; the language of gauge symmetry. |
| `measure-theory` | Measure Theory | 2 | real-analysis | σ-algebras, Lebesgue measure & integration, the convergence theorems, and Lᵖ spaces. |
| `algebraic-topology` | Algebraic Topology | 2 | topology, abstract-algebra | Homotopy, the fundamental group, covering spaces, and homology — the tools past π₁. |
| `algebraic-geometry` | Algebraic Geometry | 2 | abstract-algebra, topology | Affine & projective varieties, the Nullstellensatz, sheaves, and a first look at schemes. |
| `category-theory` | Category Theory | 2 | abstract-algebra | Categories, functors, natural transformations, universal properties, limits, and adjunctions. |

## Physics

| id | Course | Tier | Prereqs | Notes |
|---|---|---|---|---|
| `mechanics-refresher` | Newtonian Mechanics | 0 | calc, ode | Kinematics through rotation, oscillations, central forces. |
| `em-refresher` | Electromagnetism | 0 | calc, ode | Maxwell's equations and what they mean; circuits light. |
| `analytical-mechanics` | Analytical Mechanics | 1 | mechanics, ode | Calculus of variations, Lagrangian, Hamiltonian, symmetry & Noether. **The gateway to QM and field theory.** |
| `waves-optics` | Waves & Optics | 0 | calc, ode | Oscillations, the wave equation, interference, diffraction, polarization, and geometric & physical optics. |
| `thermodynamics-physics` | Classical Thermodynamics | 0 | calc | The four laws, heat engines, entropy, and thermodynamic potentials — before the statistical picture. |
| `mathematical-methods-physics` | Mathematical Methods for Physics | 1 | calc, ode, linalg | The physicist's toolbox: vector calculus, special functions, complex methods, tensors, Green's functions. |
| `quantum-mechanics` | Quantum Mechanics | 2 | linalg, analytical-mechanics, complex (light) | State vectors, operators, Schrödinger equation, spin, entanglement, perturbation theory. |
| `stat-mech` | Statistical Mechanics | 2 | probability-theory, analytical-mechanics | Ensembles, entropy, partition functions, phase transitions. Bridges probability ↔ physics; feeds astro. |
| `relativity` | Relativity (SR + GR) | 2 | mechanics, em, analytical-mechanics, linalg, topology (light) | SR from postulates, a **classical field theory** module, then geodesics, Einstein equations, black holes, cosmology. Leans on `differential-geometry`. |
| `astrophysics` | Astrophysics | 2 | mechanics, em, stat-mech, relativity (light), qm (light) | Stellar structure, compact objects, galaxies, cosmology. The capstone — uses everything. |
| `qft` | Quantum Field Theory | 2 | quantum-mechanics, relativity, analytical-mechanics | Canonical quantization, Feynman diagrams, QED, path integrals, renormalization. The physics summit. |
| `fluid-dynamics` | Fluid Dynamics | 2 | calc, ode, pdes, mechanics | Euler & Navier–Stokes, vorticity, viscous flow, waves, instability & turbulence. |
| `nuclear-particle-physics` | Nuclear & Particle Physics | 2 | quantum-mechanics | Nuclear structure & decay, scattering, the particle zoo, symmetries, and the Standard Model. |
| `condensed-matter` | Condensed Matter / Solid State | 2 | quantum-mechanics, stat-mech | Crystal lattices, band structure, phonons, semiconductors, magnetism, and superconductivity. |
| `plasma-physics` | Plasma Physics | 2 | em, stat-mech | Single-particle motion, kinetic theory, MHD, and waves & instabilities — the bridge to fusion. |
| `biophysics` | Biophysics | 2 | stat-mech | The statistical physics of life: random walks, polymers, membranes, molecular motors, reaction kinetics. |
| `photonics-quantum-optics` | Quantum Optics & Photonics | 2 | quantum-mechanics, em | Quantized light, coherence, cavity QED, single photons, and the optics behind lasers. |
| `quantum-networking` | Quantum Networking | 2 | photonics-quantum-optics, quantum-computing | Entanglement distribution in real fiber: sources, polarization compensation, memories, swapping & repeaters, QKD — built around Qunnect, with a business lens. |
| `cosmology` | Cosmology | 2 | relativity | The expanding universe, the FLRW model & ΛCDM, the CMB, nucleosynthesis, inflation, and structure formation. |

## Computer Science

New field (Phase 7 in [EXPANSION.md](EXPANSION.md)).

| id | Course | Tier | Prereqs | Notes |
|---|---|---|---|---|
| `programming-foundations` | Programming & Data Structures | 0 | — | Programming fundamentals plus the core data structures: lists, stacks, trees, hashing, graphs — with Big-O. |
| `algorithms` | Algorithms | 1 | programming-foundations, discrete-mathematics | Divide-and-conquer, dynamic programming, greedy methods, graph algorithms, and complexity analysis. |
| `theory-of-computation` | Automata & Computability | 1 | discrete-mathematics | Regular & context-free languages, automata, Turing machines, decidability, and reductions. |
| `computer-architecture` | Computer Architecture | 1 | digital-logic | From logic gates to CPUs: instruction sets, pipelining, caches, and the memory hierarchy. |
| `operating-systems` | Operating Systems | 1 | programming-foundations, computer-architecture | Processes & threads, scheduling, virtual memory, file systems, and concurrency. |
| `computer-networks` | Networking | 1 | programming-foundations | The TCP/IP stack, routing, reliable transport, congestion control, and security basics. |
| `databases` | Database Systems | 1 | programming-foundations | The relational model, SQL, normalization, indexing, transactions, and query processing. |
| `computational-complexity` | Complexity Theory | 2 | theory-of-computation | Hierarchy theorems, Cook-Levin and NP-completeness, space and the polynomial hierarchy, counting, randomness and interaction, circuits, approximation barriers, and fine-grained lower bounds. |
| `programming-languages` | Programming Languages & Compilers | 2 | theory-of-computation, algorithms | Lexing & parsing, semantics, the lambda calculus, type systems and inference, language design choices, runtime, and compilation. |
| `cryptography` | Cryptography | 2 | number-theory, algorithms | One-way functions, symmetric & public-key crypto (AES/RSA/ECC), hashing, protocols, and zero-knowledge. |
| `distributed-systems` | Distributed Systems | 2 | operating-systems, computer-networks | Time & consistency, replication, consensus (Paxos/Raft), the CAP theorem, and fault tolerance. |
| `machine-learning` | Machine Learning | 2 | linalg, prob-stat, convex-optimization | Regression, SVMs, trees, clustering, and model selection — the applied companion to statistical-learning. |
| `deep-learning` | Deep Learning | 2 | machine-learning | Neural networks, backpropagation, CNNs, RNNs, transformers, and training at scale. |
| `reinforcement-learning` | Reinforcement Learning | 2 | machine-learning, probability-theory | MDPs, dynamic programming, TD & Q-learning, policy gradients, and deep RL. |
| `computer-graphics` | Computer Graphics | 2 | linalg, programming-foundations | Rasterization, ray tracing, transformations, shading, and the linear algebra of rendering. |
| `quantum-computing` | Quantum Computing | 2 | linalg, quantum-mechanics | Qubits, gates & circuits, teleportation & CHSH, Deutsch-Jozsa/Grover/Shor, error correction, and the honest resource count. |

## Chemistry

New field (Phase 8 in [EXPANSION.md](EXPANSION.md)).

| id | Course | Tier | Prereqs | Notes |
|---|---|---|---|---|
| `general-chemistry` | General Chemistry | 0 | algebra | Atoms, stoichiometry, bonding, thermochemistry, equilibrium, acids & bases, and redox. |
| `organic-chemistry` | Organic Chemistry I & II | 1 | general-chemistry | Structure & bonding, functional groups, reaction mechanisms, stereochemistry, and synthesis. |
| `inorganic-chemistry` | Inorganic Chemistry | 1 | general-chemistry | Periodic trends, coordination complexes, crystal-field theory, symmetry, and organometallics. |
| `analytical-chemistry` | Analytical & Instrumental Chemistry | 1 | general-chemistry | Quantitative analysis, equilibria, chromatography, spectroscopy, and mass spectrometry. |
| `physical-chemistry` | Physical Chemistry | 2 | general-chemistry, quantum-mechanics | Chemical thermodynamics, kinetics, and quantum chemistry — chemistry from physical first principles. |
| `quantum-chemistry` | Quantum Chemistry | 2 | physical-chemistry | Molecular-orbital theory, the variational & Hartree-Fock methods, DFT, and computational chemistry. |
| `biochemistry` | Biochemistry | 2 | organic-chemistry | Proteins & enzymes, metabolism, nucleic acids, and bioenergetics. |
| `electrochemistry` | Electrochemistry | 2 | physical-chemistry | Redox thermodynamics, the Nernst equation, electrode kinetics, batteries, fuel cells, and corrosion. |
| `polymer-chemistry` | Polymer & Materials Chemistry | 2 | organic-chemistry, physical-chemistry | Polymerization, molecular weight, chain conformations, the glass transition, and self-assembly. |

## Engineering

New field (Phases 4–6 in [EXPANSION.md](EXPANSION.md)); the nuclear shelf (Phase 5) is the flagship.

| id | Course | Tier | Prereqs | Notes |
|---|---|---|---|---|
| `statics` | Statics | 0 | calc | Forces, moments, equilibrium, trusses & frames, friction, centroids — the engineering foundation for structures. |
| `engineering-dynamics` | Dynamics | 0 | calc, ode | Kinematics & kinetics of particles and rigid bodies, work-energy, impulse-momentum, and vibrations. |
| `circuits` | Circuit Analysis | 0 | calc, ode | Kirchhoff's laws, nodal/mesh analysis, RLC transients, phasors, and AC power. |
| `mechanics-of-materials` | Mechanics of Materials | 1 | statics | Stress & strain, axial/torsion/bending, beam deflection, buckling, and failure criteria. |
| `engineering-thermodynamics` | Engineering Thermodynamics | 1 | calc | Properties, the first & second law for open systems, power & refrigeration cycles. |
| `heat-transfer` | Heat Transfer | 1 | engineering-thermodynamics, ode | Conduction, convection, radiation, heat exchangers, and transient conduction. |
| `control-systems` | Control Systems | 1 | ode, linalg | Feedback, transfer functions, root locus, Bode plots, PID, and state-space control. |
| `signals-systems` | Signals & Systems | 1 | ode, fourier-analysis | LTI systems, convolution, the Fourier/Laplace/z-transforms, sampling, and filtering. |
| `materials-science` | Materials Science & Engineering | 1 | calc | Structure-property relationships: crystals, defects, phase diagrams, mechanical & electronic properties. |
| `electronics` | Electronics & Semiconductors | 1 | circuits | Diodes, BJTs, MOSFETs, amplifiers, op-amps, and digital-gate basics. |
| `digital-logic` | Digital Logic Design | 1 | discrete-mathematics | Boolean algebra, combinational & sequential logic, finite-state machines, and datapaths. |
| `structural-analysis` | Structural Analysis | 1 | mechanics-of-materials | Trusses, frames, beams, deflections, indeterminate structures, and influence lines. |
| `operations-research` | Operations Research | 1 | linalg, convex-optimization | Simplex, duality and sensitivity, integer & dynamic programming, queueing and inventory. |
| `intro-nuclear-engineering` | Intro to Nuclear Engineering & Radiation | 1 | em, ode | Nuclear reactions & cross-sections, fission, ionizing radiation, and dose — the foundations of the field. |
| `reactor-physics` | Reactor Physics & Neutron Transport | 2 | intro-nuclear-engineering, pdes | Neutron diffusion & transport, criticality, the six-factor formula, and reactor kinetics. |
| `reactor-thermal-hydraulics` | Reactor Thermal-Hydraulics | 2 | heat-transfer, fluid-dynamics | Core heat removal, single- & two-phase flow, boiling, and thermal safety margins. |
| `nuclear-materials` | Nuclear Materials | 2 | materials-science, intro-nuclear-engineering | Radiation damage, fuels & cladding, and material behavior under irradiation. |
| `radiation-detection-shielding` | Radiation Detection & Shielding | 2 | intro-nuclear-engineering | Radiation interactions with matter, detectors, dosimetry, and shielding & attenuation. |
| `fusion-plasma` | Fusion & Plasma Engineering | 2 | plasma-physics, intro-nuclear-engineering | Magnetic & inertial confinement, tokamaks, the Lawson criterion, and the path to fusion power. |
| `nuclear-fuel-cycle` | Nuclear Fuel Cycle & Policy | 2 | intro-nuclear-engineering | Mining to waste: enrichment, fuel fabrication, reprocessing, waste, and proliferation & policy. |
| `communications` | Communication Systems | 2 | signals-systems, prob-stat | Modulation (AM/FM/digital), noise, matched filters, and channel capacity. |
| `power-systems` | Power Systems | 2 | circuits, em | Three-phase power, transformers, transmission lines, load flow, and grid stability. |
| `semiconductor-devices` | Semiconductor Devices | 2 | condensed-matter, electronics | Band theory applied: carrier transport out of equilibrium, p-n junctions from Poisson's equation, BJTs, MOSFETs, and photodevices. |
| `aerodynamics` | Aerodynamics | 2 | fluid-dynamics | Airfoils and finite wings, thin-airfoil and lifting-line theory, boundary layers, and compressible/supersonic flow. |
| `orbital-mechanics` | Astrodynamics | 2 | mechanics, ode | Two-body orbits, Kepler's laws, orbital maneuvers, transfers, and rendezvous. |
| `propulsion` | Propulsion | 2 | engineering-thermodynamics, fluid-dynamics | Thrust and nozzles, air-breathing engine cycles, the rocket equation, and the propulsion design space. |
| `robotics` | Robotics & Kinematics | 2 | control-systems, linalg | Forward/inverse kinematics, manipulator dynamics, trajectory planning, and feedback control. |
| `transport-phenomena` | Transport Phenomena | 2 | fluid-dynamics, heat-transfer | Unified momentum, heat, and mass transfer — the chemical-engineering keystone. |
| `reaction-engineering` | Chemical Reaction Engineering | 2 | engineering-thermodynamics | Reaction kinetics, batch/CSTR/PFR reactor design, catalysis, and selectivity. |

## Earth & Space

New field (Phase 9 in [EXPANSION.md](EXPANSION.md)). (Cosmology lives under Physics as a sibling of `astrophysics`.)

| id | Course | Tier | Prereqs | Notes |
|---|---|---|---|---|
| `geology` | Geology | 0 | — | Minerals & rocks, plate tectonics, structural geology & maps, surface processes, geologic time, and Earth history. (~29 lessons) |
| `atmospheric-science` | Atmospheric Science | 1 | calc, thermodynamics-physics | Atmospheric thermodynamics, moisture & stability, radiation, dynamics, vorticity & waves, and weather systems. (~30 lessons) |
| `geophysics` | Geophysics | 2 | mechanics, pdes | Seismology & source physics, gravity, isostasy & flexure, space geodesy, geomagnetism & plate kinematics, heat flow & mantle rheology, the deep Earth, and geophysical inversion. (~33 lessons) |
| `climate-science` | Climate Physics | 2 | atmospheric-science | Radiative forcing, feedbacks & sensitivity, ocean heat uptake, the carbon cycle, impacts, and climate models. (~30 lessons) |
| `oceanography` | Physical Oceanography | 2 | fluid-dynamics | Seawater and stratification, wind-driven gyres and eddies, the deep overturning and what drives it, waves, tides and ENSO, and the ocean's uptake of heat and carbon. (~30 lessons) |
| `planetary-science` | Planetary Science | 2 | mechanics, thermodynamics-physics | Planet formation & cosmochemistry, interiors, surfaces & the Moon, remote measurement (gravity, tides, spectroscopy, magnetospheres), atmospheres & circulation, the outer solar system & small bodies, and exoplanets. (~33 lessons) |

## Life Sciences

New field (Phase 9 in [EXPANSION.md](EXPANSION.md)).

| id | Course | Tier | Prereqs | Notes |
|---|---|---|---|---|
| `general-biology` | General Biology | 0 | — | Cells, energy & metabolism, genetics, evolution, and the organization of life. |
| `molecular-cell-biology` | Molecular & Cell Biology | 1 | general-biology | Biomolecules, DNA to RNA to protein, membranes, organelles, and cell signaling. |
| `genetics` | Genetics | 1 | general-biology | Mendelian & molecular genetics, linkage & mapping, mutation, and population genetics. |
| `evolution-ecology` | Evolution & Ecology | 1 | general-biology, prob-stat | Natural selection, drift, speciation, population dynamics, and community ecology. |
| `physiology` | Human Physiology | 1 | general-biology | Organ systems, homeostasis, nerve & muscle, circulation, and feedback control. |
| `neuroscience` | Neuroscience | 2 | molecular-cell-biology | Neurons & action potentials, synapses, neural circuits, sensory systems, and plasticity. |
| `psychology` | Psychology | 1 | prob-stat | Why people see, remember, choose, love and suffer as they do, and how anyone could find out: effect sizes and the replication crisis, the limits of the senses, conditioning and memory, how to study, shortcuts and biases, babies and first bonds, IQ, personality and twins, happiness, obedience and prejudice, and what therapy, drugs and time do for disorders. |
| `computational-biology` | Computational Biology | 2 | molecular-cell-biology, algorithms | Sequence alignment, phylogenetics, genomics, and modeling biological data. |
| `systems-biology` | Systems Biology | 2 | molecular-cell-biology, dynamical-systems | Gene-regulatory & metabolic networks, dynamics, feedback, and modeling the cell. |
| `immunology` | Immunology | 2 | molecular-cell-biology | Innate & adaptive immunity, antibodies, T & B cells, and the logic of immune defense. |

## Economics & Finance

| id | Course | Tier | Prereqs | Notes |
|---|---|---|---|---|
| `game-theory-refresher` | Game Theory | 0 | prob (light) | Normal/extensive form, Nash, mixed strategies, repeated games. |
| `micro-refresher` | Mathematical Microeconomics | 0 | calc | Consumer/producer theory with calculus, Lagrangians, comparative statics. |
| `macro-refresher` | Macroeconomics | 0 | calc, micro | GDP, inflation and jobs; growth; money and central banks; IS–LM, the Phillips curve and policy; exchange rates and the trilemma. |
| `international-economics` | International Economics | 1 | micro, macro | Why countries trade and who gains; tariffs, trade wars and industrial policy; deficits and external wealth; exchange rates, pegs and currency crises. |
| `industrial-organization` | Industrial Organization | 1 | micro, game-theory | How firms with market power behave: markups and market definition, pricing and bundling, rivalry, cartels and entry, mergers, supply chains, platforms, innovation, regulation, and measuring it all from data. |
| `accounting-and-finance` | Accounting & Corporate Finance | 1 | micro, prob-stat | Reading a company and putting a price on it: the three statements, returns and break-even, present value, bonds and shares, risk and the cost of capital, debt and equity, start-ups and stock markets, valuation, takeovers and buyouts. |
| `economic-history` | Economic History | 1 | micro, macro | How some countries became rich, and others did not until later or not at all: living standards since the Middle Ages, the Malthusian trap and the Black Death, slavery and the Atlantic, the Industrial Revolution, the first globalization, the Great Depression, and the growth and inequality of the twentieth century. |
| `grad-game-theory` | Grad Game Theory | 2 | game-theory, probability-theory, real-analysis | Optimization & fixed-points module, existence proofs, Bayesian games, mechanism design, repeated games/folk theorems. |
| `grad-micro` | Grad Microeconomics | 2 | micro, real-analysis, linalg | Optimization module (convexity, KKT, duality, DP), choice/preference axioms, GE (Arrow–Debreu), welfare theorems, information economics. |
| `grad-macro` | Grad Macroeconomics | 2 | grad-micro, macro, real-analysis, probability-theory | Recursive methods, growth, OLG, RBC/DSGE, consumption/investment, asset pricing, policy. The pair to grad-micro. |
| `time-series` | Time Series | 1 | prob-stat, linalg | Data that arrive in order: autocorrelation and ARMA, honest forecasting, unit roots and cointegration, the Kalman filter, volatility and risk, vector autoregressions and causal claims. |
| `econometrics` | Econometrics | 2 | probability-theory, linalg, prob-stat | OLS geometry, inference, identification, IV, panel & diff-in-diff, staggered DiD, RD, synthetic control, MLE/GMM. |
| `mathematical-finance` | Mathematical Finance | 2 | stochastic-calculus, probability-theory, grad-micro | No-arbitrage & risk-neutral pricing, Black–Scholes, portfolio theory/SDF, term structure. |
| `public-economics` | Public Economics | 2 | grad-micro | Public goods, externalities, optimal taxation (Mirrlees), social insurance, and fiscal federalism. |
| `economics-of-debt` | Economics of Debt | 2 | grad-micro, grad-macro | Credit rationing, Modigliani-Miller, debt overhang, Fisher and Minsky, leverage cycles, r - g sustainability, sovereign default. Part of the debt thread. |
| `statistical-learning` | Statistical Learning Theory | 2 | probability-theory, linalg, prob-stat | Bias–variance, regularization, VC/PAC generalization, kernels/SVM, trees/boosting, neural nets, unsupervised. |

## Politics & Society

The normative and the positive side by side: political philosophy, institutions, and formal and empirical political economy. Built to [HUMANITIES-BUILD-BRIEF.md](HUMANITIES-BUILD-BRIEF.md).

| id | Course | Tier | Prereqs | Notes |
|---|---|---|---|---|
| `political-philosophy` | Political Philosophy | 1 | ethics | Authority, justice (Rawls/Nozick), liberty, equality, democracy. Prose-driven; the normative companion to political-economy. |
| `political-institutions` | Political Institutions | 1 | — | Electoral systems, presidential vs parliamentary government, federalism, parties, courts, and bureaucracy. |
| `history-of-political-thought` | History of Political Thought | 1 | — | Plato and Aristotle through Augustine, Aquinas, Machiavelli, the contract theorists, Burke, Marx, and Tocqueville. |
| `social-theory` | Social Theory | 1 | — | Durkheim, Weber, Marx as sociologist, social capital, and the secularization debate. |
| `comparative-politics` | Comparative Politics | 1 | political-institutions | Regimes, state formation, nationalism, revolutions, and democratic backsliding, through cases. |
| `international-relations` | International Relations | 1 | political-institutions | Realism, liberalism, constructivism; the history of the state system; international law and organizations. |
| `constitutional-law` | Constitutional Law | 1 | political-institutions | US-focused: judicial review, separation of powers, federalism, rights, and theories of interpretation. |
| `history-of-debt` | A History of Debt | 1 | — | From Mesopotamian clean slates and Solon through the English financial revolution, sovereign default, and Jubilee 2000 to 2008. Entry point of the debt thread. |
| `political-economy` | Political Economy & Social Choice | 2 | social-choice, grad-game-theory | Positive political theory: voters and turnout, electoral competition, collective action, accountability and lobbying, legislative bargaining and redistribution. |
| `philosophy-of-law` | Philosophy of Law | 2 | political-philosophy | Legal positivism from Austin to Raz, natural-law jurisprudence (Aquinas, Finnis, Fuller), Hart vs Dworkin on hard cases and interpretation, the obligation to obey and civil disobedience, whether international law is law, theories of punishment and mercy, and Hohfeld's rights, excuses and legal causation. |
| `social-choice` | Social Choice Theory | 2 | proofs-primer, game-theory-refresher | Beyond Arrow: May's theorem, scoring rules, Sen's liberal paradox, the jury theorem, judgment aggregation, apportionment. |
| `institutions-and-development` | Institutions & Development | 2 | political-economy | Acemoglu-Robinson, North, state capacity, selectorate theory, and the political economy of autocracy. |
| `conflict-and-bargaining` | Conflict & Bargaining | 2 | grad-game-theory, international-relations | Formal IR: the bargaining model of war, commitment problems, alliances, sanctions, and trade politics. |
| `empirical-political-economy` | Empirical Political Economy | 2 | econometrics, political-economy | Close-election RD, diff-in-diff on institutions, text as data — the identification literature on politics. |

## Philosophy

The analytic core plus its history, taught verdict-neutral: every position at the strength its best defenders would recognize. Built to [HUMANITIES-BUILD-BRIEF.md](HUMANITIES-BUILD-BRIEF.md).

| id | Course | Tier | Prereqs | Notes |
|---|---|---|---|---|
| `philosophical-method` | Philosophical Method | 1 | — | Argument reconstruction, validity vs soundness, thought experiments, reflective equilibrium, conceptual analysis. The on-ramp for all three prose fields. |
| `ancient-medieval-philosophy` | Ancient & Medieval Philosophy | 1 | philosophical-method | Presocratics, Plato, Aristotle, Stoics & Epicureans, Augustine, Boethius, Aquinas, Scotus, Ockham. |
| `modern-philosophy` | Modern Philosophy | 1 | philosophical-method | Descartes to Kant — rationalists, empiricists, the critical turn — with a look at Hegel and Nietzsche. |
| `ethics` | Ethics | 1 | philosophical-method | Consequentialism, deontology, virtue ethics, natural law, contractualism, and metaethics. |
| `epistemology` | Epistemology | 1 | philosophical-method | Knowledge, justification, skepticism, testimony, peer disagreement, and Bayesian epistemology. |
| `metaphysics` | Metaphysics | 1 | philosophical-method | Being, universals, substance & essence, identity, causation, modality, free will, persons. |
| `decision-theory` | Decision Theory | 1 | prob-stat-refresher, philosophical-method | vNM & Savage axioms, Newcomb's problem, ambiguity, Harsanyi's aggregation theorem, population ethics. |
| `philosophy-of-religion` | Philosophy of Religion | 1 | metaphysics, epistemology | Arguments for God, the problem of evil, miracles, reformed epistemology, divine attributes. |
| `philosophy-of-mind` | Philosophy of Mind | 2 | metaphysics | Mind-body problem, consciousness, intentionality and perception, the soul as form, and machine minds. |
| `philosophy-of-science` | Philosophy of Science | 2 | epistemology, prob-stat-refresher | Confirmation and the new riddle, Popper to Feyerabend, the statistics wars, explanation and laws, scientific realism. |
| `philosophy-of-physics` | Philosophy of Physics | 2 | philosophy-of-science, quantum-mechanics | The measurement problem and its realist solutions, Bell's theorem and nonlocality, substantivalism and the hole argument, determinism and chaos, time's arrow and probability in statistical mechanics, and what symmetry, gauge and effective field theory say is real. |
| `philosophy-of-language-and-logic` | Philosophy of Language & Logic | 2 | philosophical-method, mathematical-logic | Sense and reference, descriptions and rigid designation, modal logic from Kripke frames to the Barcan formula, meaning as truth conditions and as use, implicature, analyticity, and truth, the liar and the sorites. |
| `phenomenology-and-personalism` | Phenomenology & Personalism | 2 | modern-philosophy | Husserl, Heidegger, Scheler, Edith Stein, Wojtyla — the road into John Paul II's thought. |
| `philosophy-of-economics` | Philosophy of Economics | 2 | ethics, grad-micro | Welfare and well-being, rationality, the moral limits of markets, what economic models explain. |
| `philosophy-of-debt` | Philosophy of Debt | 2 | ethics, history-of-debt | Promising and obligation, the justice of interest, Nietzsche's Schuld, moral hazard vs forgiveness, odious debt. Part of the debt thread. |

## Catholic Theology

Catholic theology taught from within the tradition, on the plan of a pontifical theology degree (STB): fundamental theology, then scripture and history, then dogmatic, moral and sacramental theology, with two apologetics courses. Doctrinal claims carry their level of authority. Built to [HUMANITIES-BUILD-BRIEF.md](HUMANITIES-BUILD-BRIEF.md).

| id | Course | Tier | Prereqs | Notes |
|---|---|---|---|---|
| `fundamental-theology` | Fundamental Theology | 1 | — | Revelation, faith and reason, Scripture-Tradition-Magisterium, levels of doctrinal authority, development of doctrine. |
| `old-testament` | The Old Testament | 1 | fundamental-theology | Pentateuch, historical books, prophets, wisdom literature, and the deuterocanon, read with Catholic exegesis. |
| `new-testament` | The New Testament | 1 | fundamental-theology | The Synoptics, John, Paul, Hebrews, and Revelation; the historical Jesus. |
| `patristics` | The Church Fathers | 1 | fundamental-theology | Ignatius, Irenaeus, Athanasius, the Cappadocians, Augustine — read in primary texts. |
| `church-history` | Church History | 1 | — | From the apostolic Church through the councils, 1054, the Reformation and Trent, to Vatican II. |
| `thomistic-synthesis` | The Thomistic Synthesis | 2 | ancient-medieval-philosophy, metaphysics | The structure of the Summa, act and potency, analogy, the Five Ways — Aquinas as the Church's common doctor. |
| `trinity-and-god` | The Triune God | 2 | thomistic-synthesis, patristics | De Deo Uno et Trino: divine attributes, processions, relations, persons, the filioque. |
| `christology` | Christology | 2 | trinity-and-god, new-testament | Nicaea to Constantinople III, the hypostatic union, Christ's knowledge and wills, theories of atonement. |
| `creation-grace-last-things` | Creation, Grace & the Last Things | 2 | christology | Imago Dei, original sin, grace and justification (Trent), the de auxiliis controversy, eschatology. |
| `ecclesiology-and-mariology` | The Church & Mary | 2 | christology, church-history | The nature of the Church, the papacy and infallibility (Vatican I and II), the Marian dogmas. |
| `sacraments-and-liturgy` | Sacraments & Liturgy | 2 | ecclesiology-and-mariology | The seven sacraments, the Eucharist and transubstantiation, the history and theology of the liturgy. |
| `moral-theology` | Moral Theology | 2 | ethics, fundamental-theology | Natural law in light of revelation, virtue, conscience, double effect, Veritatis Splendor, bioethics. |
| `catholic-social-teaching` | Catholic Social Teaching | 2 | moral-theology | Rerum Novarum to Magnifica Humanitas: dignity, subsidiarity, solidarity, property, labor, just war. |
| `apologetics-foundations` | Apologetics I: God, Christ & the Religions | 2 | philosophy-of-religion, new-testament | The case against atheism and naturalism, the resurrection as history, and Christianity in dialogue with Judaism and Islam. |
| `apologetics-catholic-claims` | Apologetics II: The Catholic Claims | 2 | ecclesiology-and-mariology, sacraments-and-liturgy | The Catholic case on authority, justification, the Church and the sacraments against Lutheran, Reformed, Anglican and Orthodox positions (sola scriptura, sola fide, the canon, the papacy and Anglican orders, the filioque and the energies, the contested distinctives), each stated at its strongest, with the hard history conceded. |
| `theology-of-debt` | Theology of Debt | 2 | old-testament, new-testament, moral-theology | Jubilee and debt slavery, 'forgive us our debts', sin as debt, Anselm, the treasury of merit, usury from Lateran III to Vix Pervenit. Part of the debt thread. |

### The debt thread

Four courses on debt, one in each new field plus one in Economics & Finance, as history, moral problem, theology and economics: [`history-of-debt`](courses/history-of-debt/syllabus.md) is the shared entry point; `philosophy-of-debt`, `theology-of-debt` and `economics-of-debt` build on it. Ownership split in the build brief.

---|---|---|---|---|
| `political-economy` | Political Economy & Social Choice | 2 | grad-game-theory, micro | Social choice, voting & elections, collective action, political agency, coalitions & redistribution. |
| `political-philosophy` | Political Philosophy | 1 | — (proofs optional) | Authority, justice (Rawls/Nozick), liberty, equality, democracy. Prose-driven, no math. The normative companion to `political-economy`. |

---

## History

Human history from the first people to the present: 44 courses, about 1,239 lessons. Within each era the courses run in time order; **Build** is the rank in which they are built (the ranked queue and the reasons are in Phase 12 of [EXPANSION.md](EXPANSION.md)). Prerequisites are kept to direct sequels, so almost any course can be read alone. Built to [HISTORY-BUILD-BRIEF.md](HISTORY-BUILD-BRIEF.md).

### Ancient world

| id | Course | Years | Lessons | Prereqs | Build | Notes |
|---|---|---|---|---|---|---|
| `human-prehistory` | Human Prehistory | to c. 3500 BC | ~28 | — | 19 | Where we came from and how we came to farm: the first humans, the spread out of Africa, Neanderthals, ice-age art, the first farmers and villages, megaliths, and what ancient DNA has changed. |
| `mesopotamia-and-persia` | Mesopotamia & Persia | 3500–330 BC | ~26 | — | 27 | The first cities and the first writing, Hammurabi, the Assyrian war machine, Babylon, and the Persian Empire from Cyrus to Alexander. |
| `ancient-egypt` | Ancient Egypt | 3100–332 BC | ~24 | — | 28 | Pyramids and the state that built them, the Middle and New Kingdoms, Akhenaten, Ramesses, religion and death, and daily life along the Nile. |
| `ancient-greece` | Ancient Greece & Macedon | 1600–30 BC | ~36 | — | 3 | Mycenae and Homer, Athens and Sparta, the Persian and Peloponnesian Wars, Philip and Alexander, and the kingdoms that followed them. |
| `roman-republic` | The Roman Republic | 753–27 BC | ~33 | — | 1 | How a town on the Tiber conquered the Mediterranean and lost its freedom doing it: the constitution, Hannibal, the Gracchi, Marius and Sulla, Caesar, and Octavian. |
| `roman-empire` | The Roman Empire | 27 BC–AD 565 | ~30 | roman-republic | 2 | Augustus and his heirs, the army and the provinces, life in the cities, the third-century crisis, Constantine, the fall of the West, and Justinian. |
| `ancient-china` | Ancient China | 1600 BC–AD 220 | ~26 | — | 20 | Shang and Zhou, the Warring States and their thinkers, the First Emperor, and the Han Empire. |
| `india-to-the-mughals` | India to the Mughals | 2600 BC–1757 | ~30 | — | 39 | The Indus cities, the Vedic age, Ashoka, the Guptas, the Delhi Sultanate, Vijayanagara, and the Mughal Empire. |

### Medieval world

| id | Course | Years | Lessons | Prereqs | Build | Notes |
|---|---|---|---|---|---|---|
| `early-middle-ages` | The Early Middle Ages | 400–1000 | ~28 | — | 4 | The so-called Dark Ages, and how dark they were: the successor kingdoms, monks and missionaries, Charlemagne, the Anglo-Saxons, and the breakup of his empire. |
| `byzantium` | Byzantium | 330–1453 | ~30 | roman-empire | 13 | The Rome that did not fall: Justinian's heirs, the war with Persia and the Arab conquests, iconoclasm, the Macedonian emperors, 1071, 1204, and the last siege. |
| `rise-of-islam` | The Rise of Islam & the Caliphates | 570–1258 | ~28 | — | 14 | Arabia and Muhammad, the conquests, the Sunni-Shia split, Damascus and Baghdad, the translators, the Fatimids and Seljuks, and the Mongol sack. |
| `vikings` | The Vikings | 750–1100 | ~22 | — | 41 | Raiders, traders and settlers: ships and silver, the Danelaw, the Rus rivers, Iceland and Vinland, conversion, and Cnut's empire. |
| `crusades` | The Crusades | 1095–1291 | ~24 | — | 15 | The campaigns, the crusader states, Zengi, Saladin and Baybars, the sack of Constantinople, and the crusades in Europe, seen from every side. |
| `medieval-iberia` | Medieval Iberia | 711–1492 | ~22 | — | 42 | Al-Andalus and the Christian kingdoms: Cordoba, El Cid, Toledo's translators, Granada, how three faiths lived together, and how that ended. |
| `medieval-europe` | High & Late Medieval Europe | 1000–1500 | ~30 | — | 16 | The Normans, lords and peasants, kings and Magna Carta, towns and universities, the Hundred Years' War, and the making of the kingdoms. |
| `black-death` | The Black Death | 1346–1353 and after | ~16 | — | 17 | Where the plague came from and how it spread, what doctors and priests made of it, the persecutions, the revolts, and the plagues that followed. |
| `mongol-empire` | The Mongol Empire | 1206–1405 | ~22 | — | 38 | Genghis Khan and his heirs, how the conquests worked, the four khanates, the roads across Eurasia, and Timur. |
| `eastern-europe` | Eastern Europe & the Balkans | 600–1795 | ~28 | — | 18 | The Slavs and the Byzantine orbit: Bulgaria, Kyivan Rus, Serbia, Hungary, Poland-Lithuania, life under the Ottomans, and the partitions of Poland. |
| `silk-roads` | The Silk Roads & the Indian Ocean | 200 BC–1500 | ~24 | — | 43 | The trade that joined Asia, Africa and Europe: Sogdian merchants, Buddhism on the move, monsoon sailors, Srivijaya and Angkor, Zheng He, and Malacca. |

### Wider and early modern world

| id | Course | Years | Lessons | Prereqs | Build | Notes |
|---|---|---|---|---|---|---|
| `imperial-china` | Imperial China | 220–1839 | ~32 | ancient-china | 31 | The age of division, Tang and Song, the examinations, the Mongol Yuan, the Ming and Zheng He, and the Qing at their height. |
| `japan` | Japan | 700–today | ~32 | — | 35 | The Heian court, the samurai and the shoguns, the Tokugawa peace, the Meiji revolution, empire and defeat, and the postwar recovery. |
| `african-kingdoms` | African Kingdoms | to 1900 | ~26 | — | 40 | Kush and Aksum, Ghana, Mali and Songhai, the Swahili coast, Great Zimbabwe, Kongo, Asante, the Zulu, and the Scramble. |
| `ancient-americas` | The Ancient Americas | to 1572 | ~28 | — | 21 | Olmec, Maya, Teotihuacan, the Aztecs, the Inca, Cahokia and the peoples of the north, and the Spanish conquest seen from both sides. |
| `renaissance-italy` | Renaissance Italy | 1300–1550 | ~24 | — | 29 | The city-states, Florence and the Medici, the humanists, artists and their patrons, Venice, and the wars that ended Italian independence. |
| `wars-of-religion` | Europe's Wars of Religion | 1517–1715 | ~26 | — | 30 | The Peasants' War, France's civil wars, the Dutch Revolt, the Thirty Years' War, the English Civil War, and Louis XIV: how Europe fought over faith and built states. |
| `ottoman-empire` | The Ottoman Empire | 1299–1922 | ~28 | — | 33 | From frontier band to world empire: 1453, Suleiman, ruling many peoples, the long nineteenth century of reform, the Armenian genocide, and collapse. |
| `atlantic-world` | The Atlantic World | 1415–1888 | ~28 | — | 37 | Portuguese sailors, plantations and the slave trade, the Caribbean, resistance and the Haitian Revolution, and the long fight for abolition. |
| `colonial-latin-america` | Colonial Latin America & Independence | 1492–1830 | ~26 | ancient-americas | 22 | After the conquest: silver and labor, the missions, caste, Brazil, the Bourbon reforms, Tupac Amaru, Bolivar and San Martin. |
| `history-of-science` | A History of Science & Technology | antiquity-today | ~30 | — | 44 | From Babylonian astronomy through the Greek, Islamic and Chinese traditions to Copernicus, Newton, Darwin, the laboratory, and the bomb. |

### Modern world

| id | Course | Years | Lessons | Prereqs | Build | Notes |
|---|---|---|---|---|---|---|
| `american-history-1` | American History I | 1607–1848 | ~30 | — | 10 | Colonies, slavery, the Revolution, the founding, Jefferson and Jackson, removal, and the war with Mexico. |
| `american-civil-war` | The American Civil War & Reconstruction | 1848–1877 | ~28 | american-history-1 | 11 | Why the Union broke, how the war was fought and won, emancipation, and how Reconstruction was made and unmade. |
| `american-history-2` | American History II | 1877–today | ~34 | american-civil-war | 12 | The Gilded Age, Jim Crow, the Progressives, Depression and New Deal, world power, civil rights, Vietnam, and the country since. |
| `french-revolution` | The French Revolution & Napoleon | 1789–1815 | ~30 | — | 5 | Why the monarchy fell, 1789, the Terror, the Directory, and Napoleon's reforms and wars, to Waterloo and Vienna. |
| `nineteenth-century-europe` | Europe 1815–1871: Revolution & Nation | 1815–1871 | ~30 | — | 6 | The Vienna order, 1830, the revolutions of 1848 and why they failed, the Crimean War, the unification of Italy and Germany, and the Paris Commune. |
| `road-to-1914` | The Road to 1914 | 1871–1914 | ~28 | nineteenth-century-europe | 7 | Bismarck's alliances and their collapse, mass politics and socialism, Dreyfus, the Scramble for Africa, the naval race, the Balkan crises, and July 1914. |
| `british-empire` | The British Empire | 1600–1997 | ~32 | — | 36 | The East India Company, the loss of America, the Raj, settler colonies, famine and reform, and decolonization from India to Hong Kong. |
| `modern-latin-america` | Modern Latin America | 1830–today | ~30 | colonial-latin-america | 23 | Caudillos and liberals, the Mexican Revolution, Peron and Vargas, Cuba, the coups and the disappeared, the return of democracy, and the drug wars. |
| `russia-and-the-soviet-union` | Russia & the Soviet Union | 1547–1991 | ~34 | — | 24 | Ivan and Peter, serfdom and its end, 1905 and 1917, civil war, Stalin, the war, and the long decline to 1991. |
| `world-war-1` | World War I | 1914–1923 | ~26 | — | 8 | From the first battles to the settlement: the trenches, the global war, the home fronts, the collapse of four empires, and a failed peace. |
| `world-war-2` | World War II | 1931–1945 | ~36 | world-war-1 | 9 | The rise of the dictators, Asia's war from 1931, the fall of France, the Eastern Front, the Pacific, bombing, occupation, and the end. |
| `holocaust` | The Holocaust | 1933–1945 | ~22 | world-war-2 | 26 | From exclusion to mass murder: the perpetrators, the ghettos, the shootings, the camps, resistance, bystanders, the trials, and the denial. |
| `cold-war` | The Cold War | 1945–1991 | ~32 | — | 25 | Two blocs and everyone between them: Berlin, Korea, Cuba, Vietnam, decolonization and the proxy wars, detente, and 1989. |
| `modern-china` | Modern China | 1839–today | ~30 | — | 32 | The Opium Wars and the Taiping, 1911, the warlords, Japan's invasion, Mao, the famine and the Cultural Revolution, and reform and rise. |
| `modern-middle-east` | The Modern Middle East | 1914–today | ~30 | — | 34 | The end of the Ottomans, the mandates, Israel and Palestine, Nasser, oil, the Iranian Revolution, the Gulf wars, and the Arab Spring. |

---

## Future shelf (not yet in the graph)

Planned fields and courses are enumerated phase-by-phase in [EXPANSION.md](EXPANSION.md): **Foundations** (seeded above), **Mathematics** expansion (discrete math, number theory, graph theory, combinatorics, numerical analysis, convex optimization, Fourier/harmonic analysis, logic & set theory; later measure theory, algebraic topology, algebraic geometry, category theory), **Physics** breadth (waves & optics, thermodynamics, mathematical methods, computational physics, nuclear & particle, condensed matter, plasma, biophysics, quantum optics), **Engineering** (core mechanics/thermal/controls shelf, the **nuclear engineering** flagship, EE, aero/mech/chem/civil/materials), **Computer Science**, **Chemistry**, **Earth & Space**, and **Life Sciences**. Also on the shelf: behavioral economics, market design. Philosophy, Politics & Society and Catholic Theology are now enumerated in the field tables above.

## Suggested default path

Run 2 courses at a time — one math, one applied — so lessons cross-pollinate:

1. `calc-refresher` + `mechanics-refresher`
2. `linalg-refresher` + `game-theory-refresher`
3. `proofs-primer` + `micro-refresher`, then `prob-stat-refresher` + `em-refresher`, `macro-refresher`, `ode-refresher`
4. `real-analysis` + `analytical-mechanics`
5. `probability-theory` + `complex-analysis`, then `topology`
6. Tier 2 in any order the graph allows; `astrophysics` last.

The advanced electives (`pdes`, `functional-analysis`, `differential-geometry`, `abstract-algebra`, `dynamical-systems`, `stochastic-calculus`, `information-theory`, and their Tier-2 destinations) slot in wherever their prerequisites are met — pick by interest. Foundations (Tier F) are an optional floor for anything that feels shaky.

## Status

Course status lives in [progress/progress.json](progress/progress.json) — run `/status` for a dashboard.
