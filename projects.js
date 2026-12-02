// ===========================================================================
// projects.js — EVERYTHING EDITABLE ABOUT THE PROJECTS LIVES IN THIS FILE.
// ---------------------------------------------------------------------------
// To ADD a project: copy one entry in PROJECTS, paste it at the end of the
// list (chronological order, oldest first), and fill in the fields.
// To EDIT a project: change its entry here. Nothing else needs touching.
// To FEATURE a project: set featured: true (three at most look right).
// To REMOVE a project: delete its entry.
// Fields:
//   id           short unique name, used in links — do not change once live
//   title        project name, shown on the card and in the detail panel
//   years        dates shown on the card, e.g. "2024" or "2021 – present"
//   era          the year-group heading the project sits under
//   kind         Research / Software / Data science (shown in the detail panel)
//   featured     true puts it in the Featured section at the top
//   summary      one line on the card
//   skills       chips on the card; ds: true marks a data-science skill
//   image        where the picture comes from:
//                  "img:name"  — an embedded figure in images.js
//                  a web address — any image already on the web
//                  "diagram:name" — a drawn diagram in DIAGRAMS below
//   imageAlt     short description of the picture (accessibility)
//   imageCaption what the detail panel says under the picture, licence included
//   fit          "cover" crops the picture to fill the card; "contain" shows
//                the whole picture (use it for square or tall figures)
//   body         the detail panel text, in HTML (keep links and <b> as they are)
//   code         an optional code snippet for the detail panel (or leave it out)
// ===========================================================================

const WORK_IN_PROGRESS = [
  { title: "SAIRA instruments", status: "Ongoing",
    text: "Analysing data from the new balloon- and aircraft-borne radiation instruments, and comparing the measurements against MAIRE+.",
    link: { href: "https://doi.org/10.1029/2026SW004939", text: "SAIRA paper (Space Weather, 2026)" } },
  { title: "MAIRE+ and MAIRE-S", status: "Ongoing",
    text: "Keeping the operational atmospheric radiation nowcast running on Met Office systems and validating it against new measurements.",
    link: { href: "https://spaceweather.surrey.ac.uk/maire-s_nowcast.php", text: "Live MAIRE-S nowcast" } },
  { title: "AniMAIRE", status: "Maintained",
    text: "Maintaining the open-source Python package on PyPI, including the XGBoost cut-off rigidity fast path.",
    link: { href: "https://github.com/ssc-maire/AniMAIRE-public", text: "AniMAIRE-public on GitHub" } },
  { title: "Finding my next role", status: "Open to work",
    text: "Looking for a data science role first, then research software engineering or scientific computing. See the roles I am looking for in the About section.",
    link: null },
];

// Drawn diagrams, for the two projects with no real image. These are simple
// inline drawings, not photographs or data — the detail panel says so.
const DIAGRAMS = {
  "gymnastics": `<svg viewBox="0 0 400 225" role="img" aria-label="Minimal line drawing of gymnastics apparatus"><rect width="400" height="225" fill="#f7f9fb"/><circle cx="73" cy="108" r="60" fill="#e6f2f2"/><circle cx="325" cy="140" r="52" fill="#fdf1d7"/><g fill="none" stroke="#1f3a5f" stroke-width="3" stroke-linecap="round"><line x1="48" y1="28" x2="48" y2="90"/><line x1="98" y1="28" x2="98" y2="90"/><line x1="168" y1="150" x2="168" y2="188"/><line x1="216" y1="150" x2="216" y2="188"/><line x1="292" y1="96" x2="292" y2="188"/><line x1="358" y1="96" x2="358" y2="188"/><line x1="284" y1="188" x2="300" y2="188"/><line x1="350" y1="188" x2="366" y2="188"/><line x1="282" y1="96" x2="368" y2="96"/></g><g fill="none" stroke="#0e7c7b" stroke-width="3.5"><circle cx="48" cy="110" r="19"/><circle cx="98" cy="110" r="19"/></g><rect x="158" y="124" width="68" height="26" rx="13" fill="#ffffff" stroke="#1f3a5f" stroke-width="3"/><circle cx="176" cy="119" r="7" fill="none" stroke="#1f3a5f" stroke-width="3"/><circle cx="208" cy="119" r="7" fill="none" stroke="#1f3a5f" stroke-width="3"/><text x="200" y="212" font-size="11" letter-spacing="2" fill="#5a5a5a" text-anchor="middle">STILL RINGS &middot; POMMEL HORSE &middot; HORIZONTAL BAR</text></svg>`,
  "surf": `<svg viewBox="0 0 400 225" role="img" aria-label="Diagram of the Van Allen belts around Earth"><defs><linearGradient id="surfbg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0e2238"/><stop offset="1" stop-color="#16324a"/></linearGradient><radialGradient id="earthg" cx="0.38" cy="0.35" r="0.85"><stop offset="0" stop-color="#2a9d8f"/><stop offset="0.6" stop-color="#0e7c7b"/><stop offset="1" stop-color="#1f3a5f"/></radialGradient></defs><rect width="400" height="225" fill="url(#surfbg)"/><g fill="#ffffff"><circle cx="28" cy="26" r="1.4" opacity=".8"/><circle cx="70" cy="60" r="1" opacity=".5"/><circle cx="120" cy="22" r="1.6" opacity=".7"/><circle cx="330" cy="34" r="1.4" opacity=".8"/><circle cx="368" cy="70" r="1" opacity=".5"/><circle cx="300" cy="180" r="1.5" opacity=".6"/><circle cx="52" cy="180" r="1.2" opacity=".6"/><circle cx="150" cy="200" r="1" opacity=".4"/><circle cx="250" cy="24" r="1.1" opacity=".6"/><circle cx="380" cy="150" r="1.3" opacity=".5"/></g><ellipse cx="200" cy="112" rx="158" ry="62" fill="none" stroke="#e8a33d" stroke-width="16" opacity=".14"/><ellipse cx="200" cy="112" rx="158" ry="62" fill="none" stroke="#e8a33d" stroke-width="8" opacity=".5"/><ellipse cx="200" cy="112" rx="96" ry="36" fill="none" stroke="#7fb3d5" stroke-width="15" opacity=".16"/><ellipse cx="200" cy="112" rx="96" ry="36" fill="none" stroke="#7fb3d5" stroke-width="8" opacity=".65"/><path d="M200 78 C170 40 150 30 138 18 M200 78 C230 40 250 30 262 18" fill="none" stroke="#7fb3d5" stroke-width="1.4" stroke-dasharray="4 4" opacity=".6"/><circle cx="200" cy="112" r="30" fill="url(#earthg)"/><ellipse cx="190" cy="100" rx="12" ry="7" fill="#ffffff" opacity=".22" transform="rotate(-25 190 100)"/><circle cx="292" cy="88" r="3" fill="#ffffff"/><circle cx="122" cy="132" r="3" fill="#ffffff"/><text x="200" y="214" font-size="12" fill="#d7e5f2" text-anchor="middle">The Van Allen belts around Earth</text></svg>`,
};

const PROJECTS = [
  {
    id: "athena",
    title: "ATHENA / PhD research",
    years: "2017 \u2013 2021",
    era: "2017 \u2014 PhD, The Open University",
    kind: "Research",
    featured: false,
    summary: "Geant4 modelling of the radiation-induced background for ESA&rsquo;s ATHENA Wide Field Imager.",
    skills: [{ text: "Geant4" }, { text: "C++" }, { text: "Monte Carlo" }, { text: "HPC" }],
    image: "img:athena",
    imageAlt: "Geant4 geometry and particle tracks",
    imageCaption: "Geant4 geometry and particle tracks, from my Helmholtz coil magnetic shield preprint (CC BY-SA 4.0).",
    fit: "contain",
    body: `<p>My PhD used Geant4 Monte Carlo modelling to predict the X-ray-like background in ESA&rsquo;s ATHENA Wide Field Imager caused by incoming cosmic rays, and to test ways of lowering it — including magnetic shielding with a dual solenoid and a Helmholtz coil-like design, validated against beamline experiments.</p>
  <p><b>What I did:</b> built the Geant4 simulation of the instrument and its shielding, ran it on HPC, compared simulated and measured backgrounds, and published the mitigation results.</p>
  <p><b>Links:</b> <a href="https://doi.org/10.21954/ou.ro.00012e1f">PhD thesis (Open University repository)</a> · <a href="https://doi.org/10.1117/1.JATIS.7.3.034001">ATHENA/WFI background, JATIS 2021</a> · <a href="https://doi.org/10.1117/1.JATIS.9.2.024008">Dual solenoid shield, JATIS 2023</a> · <a href="https://doi.org/10.1088/1748-0221/13/01/C01015">Mitigation strategies, JINST 2018</a></p>`,
    code: `def calc_energy_from_rigidity_in_MeV(rigidity_in_GV, Z=1, A=1):
    T0 = A * 0.938
    energy_in_GeV = -T0 + np.sqrt(T0**2 + ((rigidity_in_GV * Z / A)**2))
    return energy_in_GeV * 1000.0`,
  },
  {
    id: "surf",
    title: "SURF",
    years: "2017 \u2013 2021",
    era: "2017 \u2014 PhD, The Open University",
    kind: "Research",
    featured: false,
    summary: "Simulating the SURF instrument to investigate excess electrons in the inner Van Allen belt.",
    skills: [{ text: "Geant4" }, { text: "Simulation" }, { text: "Data analysis", ds: true }],
    image: "diagram:surf",
    imageAlt: "Diagram",
    imageCaption: null,
    fit: "cover",
    body: `<p>Simulating the SURF instrument to investigate an excess of electrons observed in the inner Van Allen belt — the zones of trapped charged particles around Earth.</p>
  <p><b>What I did:</b> Geant4 simulations of the instrument&rsquo;s response to the trapped-particle environment, to test what could explain the excess.</p>`,
  },
  {
    id: "maire",
    title: "MAIRE+",
    years: "2021 \u2013 present",
    era: "2021 \u2014 Research Fellow, Surrey Space Centre",
    kind: "Research + Software",
    featured: true,
    summary: "Operational atmospheric radiation nowcasting, running on Met Office systems.",
    skills: [{ text: "Fortran" }, { text: "Python" }, { text: "Data pipelines", ds: true }, { text: "Operational systems" }],
    image: "img:maire",
    imageAlt: "Global effective dose rate map at aviation altitude",
    imageCaption: "Global effective dose rate map from galactic cosmic rays, Fig. 21 of the MAIRE+ paper (Space Weather, 2022) (CC BY 4.0).",
    fit: "cover",
    body: `<p>Lead developer of MAIRE+, an operational Fortran/Python atmospheric radiation nowcasting pipeline on Met Office systems under the SWIMMR programme. It models the aviation radiation environment in real time and compares its predictions with in-situ measurements during ground-level enhancements.</p>
  <p><b>What I did:</b> led the development of the pipeline that now runs operationally, giving radiation information for aviation.</p>
  <p><b>Links:</b> <a href="https://spaceweather.surrey.ac.uk/maire-s_nowcast.php">Live MAIRE-S nowcast</a> · <a href="https://doi.org/10.1029/2022SW003155">MAIRE+ paper, Space Weather 2022</a></p>`,
  },
  {
    id: "cosrayiso",
    title: "CosRayModifiedISO",
    years: "2022",
    era: "2022 \u2014 Building the toolkit",
    kind: "Software",
    featured: false,
    summary: "Python library for galactic cosmic-ray spectra at Earth from the modified ISO model.",
    skills: [{ text: "Python" }, { text: "Data library", ds: true }, { text: "APIs" }],
    image: "img:cosrayiso",
    imageAlt: "Cut-off rigidity against Kp index",
    imageCaption: "Cut-off rigidity against Kp index, from the MAIRE+ variation paper (preprint, 2022) (CC BY-SA 4.0).",
    fit: "contain",
    body: `<p>A Python library for acquiring galactic cosmic-ray spectra at Earth from the ISO model as modified by DLR — one of the building blocks the radiation models are built on.</p>
  <p><b>Links:</b> <a href="https://github.com/ssc-maire/CosRayModifiedISO">github.com/ssc-maire/CosRayModifiedISO</a></p>`,
    code: `def getRigidityFluxesFromRigidities(
        solarModulationWparameter: float,
        atomicNumber: int,
        rigidityListInGV: list):
    """Differential rigidity flux at total rigidities (GV)."""`,
  },
  {
    id: "prct",
    title: "ParticleRigidityCalculationTools",
    years: "2022",
    era: "2022 \u2014 Building the toolkit",
    kind: "Software",
    featured: false,
    summary: "Converting particle data between kinetic energy and rigidity, and back.",
    skills: [{ text: "Python" }, { text: "Numerical methods" }, { text: "Data tools", ds: true }],
    image: "img:prct",
    imageAlt: "AniMAIRE algorithm flowchart",
    imageCaption: "The AniMAIRE algorithm flowchart, from the AniMAIRE paper (Space Weather, 2024) (CC BY 4.0).",
    fit: "contain",
    body: `<p>Python functions for converting particle data between kinetic energy and rigidity (typically expressed in GV), and vice versa — the unit conversions every cosmic-ray calculation starts with.</p>
  <p><b>Links:</b> <a href="https://github.com/ssc-maire/ParticleRigidityCalculationTools">github.com/ssc-maire/ParticleRigidityCalculationTools</a></p>`,
    code: `import ParticleRigidityCalculationTools as PRCT

particleKineticEnergyInMeV = [250.0, 578.5, 1056.8, 5123.9]
PRCT.convertParticleEnergyToRigidity(particleKineticEnergyInMeV,
    particleMassAU=1.0, particleChargeAU=1.0)
# -> rigidities of 0.729, 1.192, 1.761 and 5.989 GV`,
  },
  {
    id: "doseflux",
    title: "DoseAndFluxCalculator",
    years: "2022",
    era: "2022 \u2014 Building the toolkit",
    kind: "Software",
    featured: false,
    summary: "Radiation dose rates in the atmosphere from an incoming particle spectrum.",
    skills: [{ text: "Python" }, { text: "Pandas" }, { text: "Data pipelines", ds: true }],
    image: "img:doseflux",
    imageAlt: "Dose-rate maps at 34,000 ft with flight routes",
    imageCaption: "Dose-rate maps at 34,000 ft with flight routes, from the MAIRE+ variation paper (preprint, 2022) (CC BY-SA 4.0).",
    fit: "contain",
    body: `<p>A calculation toolkit for determining radiation dose rates in the atmosphere due to an incoming spectrum of particles from space. Its docstring explicitly references the MAIRE energy grid, and it imports ParticleRigidityCalculationTools.</p>
  <p><b>Links:</b> <a href="https://github.com/ssc-maire/DoseAndFluxCalculator">github.com/ssc-maire/DoseAndFluxCalculator</a></p>`,
    code: `calculate_from_rigidity_spec(rigiditySpectrum,
                             altitudesInkm,
                             particleName="proton",
                             verticalCutOffRigidity=0.0)
# returns a DataFrame of dose and flux rates at each altitude`,
  },
  {
    id: "toolkit",
    title: "Cut-off rigidity toolkit",
    years: "2023",
    era: "2023 \u2014 Magnetosphere and detectors",
    kind: "Research",
    featured: false,
    summary: "Open-source Python wrapper for MAGNETOCOSMICS, for cut-off rigidities and asymptotic directions.",
    skills: [{ text: "Python" }, { text: "MAGNETOCOSMICS" }, { text: "Modelling" }],
    image: "img:toolkit",
    imageAlt: "Simulation-o-sphere diagram from the MAGNETOCOSMICS poster",
    imageCaption: "Simulation-o-sphere diagram from my ESWW 2023 poster on the MAGNETOCOSMICS wrapper (my own work, &copy; Chris Davis).",
    fit: "cover",
    body: `<p>An open-source Python wrapper for MAGNETOCOSMICS for calculating cut-off rigidities and asymptotic directions in Earth&rsquo;s magnetosphere. Presented as a sole-author poster at the European Space Weather Week 2023 in Toulouse.</p>
  <p><b>Links:</b> <a href="https://github.com/ssc-maire/AsymptoticDirectionsCalculator-public">AsymptoticDirectionsCalculator-public on GitHub</a></p>`,
    code: `def get_magcos_asymp_dirs(
        array_of_lats_and_longs=...,
        KpIndex=2,
        dateAndTime=dt.datetime.now(),
        ...):
    print("running MAGNETOCOSMICS to acquire asymptotic directions...")
    MAGCOSrunManager = MAGNETOCOSMICSrunManager(dateAndTime, KpIndex, cache=cache)`,
  },
  {
    id: "asympdirs",
    title: "AsymptoticDirectionsCalculator-public",
    years: "2023",
    era: "2023 \u2014 Magnetosphere and detectors",
    kind: "Software",
    featured: false,
    summary: "Asymptotic directions and vertical cut-off rigidities, in Python.",
    skills: [{ text: "Python" }, { text: "MAGNETOCOSMICS" }, { text: "Modelling" }],
    image: "img:asympdirs",
    imageAlt: "Anisotropic dose map from the MAGNETOCOSMICS poster",
    imageCaption: "Anisotropic dose map panel from my ESWW 2023 poster on the MAGNETOCOSMICS wrapper (my own work, &copy; Chris Davis).",
    fit: "contain",
    body: `<p>Python library for calculating asymptotic directions and vertical cut-off rigidities — the code behind the cut-off rigidity toolkit poster. It feeds directly into MAIRE+ and AniMAIRE.</p>
  <p><b>Links:</b> <a href="https://github.com/ssc-maire/AsymptoticDirectionsCalculator-public">github.com/ssc-maire/AsymptoticDirectionsCalculator-public</a></p>`,
    code: `def get_magcos_asymp_dirs(
        array_of_lats_and_longs=...,
        KpIndex=2,
        dateAndTime=dt.datetime.now(),
        ...):
    print("running MAGNETOCOSMICS to acquire asymptotic directions...")`,
  },
  {
    id: "cherenkov",
    title: "SpaceCherenkovSimulator",
    years: "2023",
    era: "2023 \u2014 Magnetosphere and detectors",
    kind: "Software",
    featured: false,
    summary: "Simulating charged particles and the Van Allen belts in simple space Cherenkov detectors.",
    skills: [{ text: "Python" }, { text: "Geant4" }, { text: "Jupyter" }],
    image: "img:cherenkov",
    imageAlt: "Simulated count rates against latitude",
    imageCaption: "Simulated count rates against latitude, Fig. 5 of the HEPI paper (JGR: Space Physics, 2026) (CC BY 4.0).",
    fit: "cover",
    body: `<p>A Python-based tool to simulate the effect of interplanetary charged particles and the Van Allen belts on count rates and pulse height distributions in simple Cherenkov detectors in space. Related work: the HEPI Cherenkov detector simulations.</p>
  <p><b>Links:</b> <a href="https://github.com/ssc-maire/SpaceCherenkovSimulator">github.com/ssc-maire/SpaceCherenkovSimulator</a></p>`,
    code: `self.direction_command = "/gps/pos/type Surface\\n" + \\
                         "/gps/pos/shape Sphere\\n" + \\
                         f"/gps/pos/radius {sphere_radius_in_mm} mm\\n" + \\
                         "/gps/ang/type cos\\n" + \\
                         "/gps/ang/maxtheta 90 deg\\n"`,
  },
  {
    id: "animaire",
    title: "AniMAIRE",
    years: "2024",
    era: "2024 \u2014 AniMAIRE and GLE77",
    kind: "Research + Software",
    featured: true,
    summary: "Open-source Python package for anisotropic atmospheric radiation modelling, on PyPI.",
    skills: [{ text: "Python" }, { text: "XGBoost", ds: true }, { text: "Data modelling", ds: true }, { text: "PyPI" }],
    image: "https://raw.githubusercontent.com/ssc-maire/AniMAIRE-public/main/Anisotropic_40kft_example.svg",
    imageAlt: "AniMAIRE anisotropic dose rate map at 40,000 ft",
    imageCaption: "AniMAIRE anisotropic dose rate map at 40,000 ft, from the AniMAIRE repository (CC BY-NC-SA 4.0).",
    fit: "cover",
    body: `<p>Creator and maintainer of AniMAIRE, an open-source Python package on PyPI for calculating atmospheric ionising radiation dose rates and single event effect rates during anisotropic conditions, with an XGBoost fast path for cut-off rigidity. Lead-authored the 2024 <i>Space Weather</i> paper on it.</p>
  <p><b>What I did:</b> designed and built the package, including the machine-learning fast path that predicts cut-off rigidities instead of running the full magnetospheric calculation every time.</p>
  <p><b>Links:</b> <a href="https://github.com/ssc-maire/AniMAIRE-public">AniMAIRE-public on GitHub</a> · <a href="https://doi.org/10.1029/2024SW003985">AniMAIRE paper, Space Weather 2024</a> · <a href="https://arxiv.org/abs/2405.03818">arXiv preprint</a></p>`,
    code: `def run_from_spectra(
        proton_rigidity_spectrum=None,
        alpha_rigidity_spectrum=None,
        reference_pitch_angle_latitude=0.0,
        reference_pitch_angle_longitude=45.0,
        altitudes_in_kft=None,
        Kp_index=None,
        date_and_time=None,
        use_OTSOpy=True,
        ...) -> DoseRateFrame:`,
  },
  {
    id: "animairepub",
    title: "AniMAIRE-public",
    years: "2024",
    era: "2024 \u2014 AniMAIRE and GLE77",
    kind: "Software",
    featured: false,
    summary: "The AniMAIRE code itself: dose rates from any proton or alpha spectrum, any pitch angles.",
    skills: [{ text: "Python" }, { text: "Jupyter Notebook" }, { text: "Data modelling", ds: true }],
    image: "https://raw.githubusercontent.com/ssc-maire/AniMAIRE-public/main/39kft_heatmap_animation_no_contours_anisotropic.gif",
    imageAlt: "Animated AniMAIRE dose rate map",
    imageCaption: "Animated AniMAIRE dose rate map, from the AniMAIRE repository (CC BY-NC-SA 4.0).",
    fit: "cover",
    body: `<p>The AniMAIRE code itself: a Python toolkit for calculating dose rates in Earth&rsquo;s atmosphere from any incoming proton or alpha particle spectra, with any pitch angle distribution, and during any magnetospheric conditions.</p>
  <p><b>Links:</b> <a href="https://github.com/ssc-maire/AniMAIRE-public">github.com/ssc-maire/AniMAIRE-public</a> · <a href="https://doi.org/10.1029/2024SW003985">Related publication: AniMAIRE, Space Weather, 2024</a></p>`,
  },
  {
    id: "gle77",
    title: "GLE77 \u2014 atmospheric radiation during a ground-level enhancement",
    years: "2024 \u2013 2026",
    era: "2024 \u2014 AniMAIRE and GLE77",
    kind: "Research",
    featured: false,
    summary: "Lead author, <i>Space Weather</i> October 2026: radiation increases during GLE 77.",
    skills: [{ text: "Python" }, { text: "Statistics", ds: true }, { text: "Data analysis", ds: true }, { text: "Inversion" }],
    image: "img:gle77",
    imageAlt: "Neutron monitor count-rate increases during GLE77",
    imageCaption: "Neutron monitor count-rate percentage increases during GLE77, Fig. 1 of the GLE77 paper (Space Weather, 2026) (CC BY 4.0).",
    fit: "cover",
    body: `<p>Lead author of the October 2026 <i>Space Weather</i> paper reporting observations of atmospheric radiation increases during GLE 77 from new airborne and ground-level instruments, based on a non-parametric joint inversion of solar energetic particle spectra and pitch-angle distributions using P-splines, NNLS and jackknife uncertainty estimates.</p>
  <p><b>What I did:</b> led the analysis that turned the new balloon and aircraft measurements into particle spectra, and compared them against MAIRE+.</p>
  <p><b>Links:</b> <a href="https://doi.org/10.1029/2026SW005279">GLE77 paper, Space Weather 2026</a></p>`,
  },
  {
    id: "mipc",
    title: "Minimally_Ionising_Particle_Calculator",
    years: "2024",
    era: "2024 \u2014 AniMAIRE and GLE77",
    kind: "Software",
    featured: false,
    summary: "Stopping power and energy loss for minimally ionising particles.",
    skills: [{ text: "Jupyter" }, { text: "NumPy" }, { text: "Physics modelling" }],
    image: "img:mipc",
    imageAlt: "Stopping-power values histogram from my notebooks",
    imageCaption: "Stopping-power values histogram, a plot output from my Minimally Ionising Particle Calculator notebooks (my own work, &copy; Chris Davis).",
    fit: "contain",
    body: `<p>Notebooks calculating stopping power and energy loss for minimally ionising particles, including rigidity-to-energy conversion and STAR stopping-power calculations.</p>
  <p><b>Links:</b> <a href="https://github.com/ChrisSWDavis/Minimally_Ionising_Particle_Calculator">github.com/ChrisSWDavis/Minimally_Ionising_Particle_Calculator</a></p>`,
    code: `def calc_energy_from_rigidity_in_MeV(rigidity_in_GV, Z=1, A=1):
    T0 = A * 0.938
    energy_in_GeV = -T0 + np.sqrt(T0**2 + ((rigidity_in_GV * Z / A)**2))
    return energy_in_GeV * 1000.0`,
  },
  {
    id: "hepi",
    title: "HEPI \u2014 Cherenkov detector for an ESA CubeSat",
    years: "2025 \u2013 2026",
    era: "2025 \u2014 HEPI and SAIRA",
    kind: "Research",
    featured: false,
    summary: "Geant4 simulations of signals and backgrounds for the ESA HEPI CubeSat. Lead author, JGR 2026.",
    skills: [{ text: "Geant4" }, { text: "C++" }, { text: "Monte Carlo" }, { text: "Simulation" }],
    image: "img:hepi",
    imageAlt: "GRAS simulation geometries for the HEPI detector",
    imageCaption: "GRAS simulation geometries, Fig. 1 of the HEPI paper (JGR: Space Physics, 2026) (CC BY 4.0).",
    fit: "cover",
    body: `<p>Led Geant4 detector simulations characterising the signals and backgrounds in a low Earth orbiting Cherenkov detector, and background mitigation strategies, for the ESA HEPI CubeSat. Lead-authored in <i>JGR: Space Physics</i>, March 2026.</p>
  <p><b>Links:</b> <a href="https://doi.org/10.1029/2025JA034538">HEPI paper, JGR 2026</a> · <a href="https://arxiv.org/abs/2507.03838">arXiv preprint</a> · <a href="https://github.com/ssc-maire/SpaceCherenkovSimulator">Related code: SpaceCherenkovSimulator</a></p>`,
    code: `def run_gras_simulation():
    with open("gras_bash_script.sh","w") as gras_bash_script:
        gras_bash_script.write("#!/bin/bash\\n")
        gras_bash_script.write("source /home/chrisswdavis/gras-06-00-beta/config/gras-env.sh\\n")
        gras_bash_script.write("gras template_gras_input_macro.in\\n")`,
  },
  {
    id: "saira",
    title: "SAIRA instruments",
    years: "2025 \u2013 2026",
    era: "2025 \u2014 HEPI and SAIRA",
    kind: "Research",
    featured: false,
    summary: "Balloon- and aircraft-borne detectors measuring ionising radiation at altitude. Co-author, 2026.",
    skills: [{ text: "Python" }, { text: "Instrumentation" }, { text: "Data analysis", ds: true }],
    image: "img:saira",
    imageAlt: "SAIRA-A aircraft instrument case",
    imageCaption: "The SAIRA-A aircraft instrument case, Fig. 1 of the SAIRA paper (Space Weather, 2026) (CC BY 4.0).",
    fit: "contain",
    body: `<p>Co-author of the June 2026 <i>Space Weather</i> paper on the development and deployment of the Smart Active Ionising Radiation at Altitude (SAIRA) instruments for space weather applications — balloon- and aircraft-borne detectors measuring ionising radiation at altitude.</p>
  <p><b>What I did:</b> the SAIRA instruments are the new airborne detectors whose GLE77 measurements were compared against MAIRE+ in my 2026 paper.</p>
  <p><b>Links:</b> <a href="https://doi.org/10.1029/2026SW004939">SAIRA paper, Space Weather 2026</a> · <a href="https://doi.org/10.1029/2026SW005279">GLE77 paper, which used the SAIRA measurements</a></p>`,
  },
  {
    id: "gymnastics",
    title: "British Gymnastics team-selection tool",
    years: "2026",
    era: "2026 \u2014 Data science",
    kind: "Data science",
    featured: true,
    summary: "Optimisation and machine learning for team selection, built for LA 2028.",
    skills: [{ text: "Python", ds: true }, { text: "Optimisation", ds: true }, { text: "Machine learning", ds: true }, { text: "Data science", ds: true }],
    image: "diagram:gymnastics",
    imageAlt: "Diagram",
    imageCaption: null,
    fit: "cover",
    body: `<p>Built a Python optimisation tool for British Gymnastics to optimise team selection for international competitions, using machine learning to evaluate the optimisation methods. Host project of my Faculty Fellowship in Data Science (October–November 2026), planned for use at LA 2028.</p>
  <p><b>What I did:</b> the tool picks the team line-up that maximises expected score across apparatus, and the machine learning step tests how robust that pick is.</p>`,
  },
];
