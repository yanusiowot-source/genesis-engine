import type {
  CosmicEpoch,
  EnvironmentClass,
  EternalBlocker,
  EternalNiche,
  Fate,
  HaloModelId,
  HaloNiche,
  TfNiche,
  FpNiche,
  MlBranch,
  ImfNiche,
  MassMethodNiche,
  AgnNiche,
  AgnMode,
  AgnDrive,
  GrmhdState,
  BzGeometry,
  FluxTransport,
  FanaroffRiley,
  AcousticNiche,
  DiskNiche,
  Morphology,
  ParamKey,
  SiliconBlocker,
  SiliconNiche,
  SkyMode,
  SolventClass,
  SwarmBlocker,
  SwarmNiche,
} from "./types";
import type { InsightId, ResearchTarget } from "./research";
import type { CivStageId } from "./civilization";
import type { MandateId } from "./mandate";
import type { GradeId, TaxonId } from "./biosphere";
import type { SpectralType } from "./citizen";
import type { SkyClass } from "./zooniverse";
import { mergeCopy } from "./copy-merge.ts";
import type { DeepPartial } from "./copy-merge.ts";
import { APP_VERSION_SHORT } from "./studio.ts";
import {
  AUTHORED,
  autonym,
  bcp47,
  canonicalLocale,
  hasPack,
  isKnownLocale,
} from "./languages-core.ts";

export type Locale = string;

export type Copy = {
  kicker: string;
  appName: string;
  birth: string;
  smash: string;
  smashNote: string;
  windowNote: string;
  windowPlain: {
    carbon: string;
    silicon: string;
    eternal: string;
    swarm: string;
  };
  reading: string;
  readingClose: string;
  lessons: [string, string, string];
  lessonWindow: {
    carbon: string;
    silicon: string;
    eternal: string;
    swarm: string;
    none: string;
  };
  birthWitness: string;
  birthGood: string;
  tapSky: string;
  skyKeys: string;
  skyLeft: string;
  skyRight: string;
  skyUp: string;
  skyDown: string;
  gateArm: string;
  gateCloser: string;
  gateFarther: string;
  gateShut: string;
  gateEarlier: string;
  gateLater: string;
  gateWait: string;
  gateEmpty: string;
  gateNote: string;
  diskAsk: string;
  diskNote: string;
  clockAsk: string;
  clockAge: string;
  clockHeat: string;
  fateAsk: string;
  fateNote: string;
  modeAsk: string;
  gatePrev: string;
  gateNext: string;
  gateYear: string;
  proof: {
    open: string;
    close: string;
    solar: string;
    year: string;
    prev: string;
    next: string;
    fateQuiet: string;
    fateBurst: string;
    fateHole: string;
    fateCinder: string;
    fateToPulse: string;
    fateToHole: string;
    fateDone: string;
    leftQuiet: string;
    leftGiant: string;
    leftLong: string;
    disk: { title: string; body: string; person: string; years: string; credit: string };
    worlds: { title: string; body: string; person: string; years: string; credit: string };
    lens: { title: string; body: string; person: string; years: string; credit: string };
    fire: { title: string; body: string; person: string; years: string; credit: string };
    clash: { title: string; body: string; person: string; years: string; credit: string };
    shred: { title: string; body: string; person: string; years: string; credit: string };
    cluster: { title: string; body: string; person: string; years: string; credit: string };
    ember: { title: string; body: string; person: string; years: string; credit: string };
    orbit: { title: string; body: string; person: string; years: string; credit: string };
    sun: { title: string; body: string; person: string; years: string; credit: string };
    giant: { title: string; body: string; person: string; years: string; credit: string };
    burst: { title: string; body: string; person: string; years: string; credit: string };
    cinder: { title: string; body: string; person: string; years: string; credit: string };
    pulse: { title: string; body: string; person: string; years: string; credit: string };
    hole: { title: string; body: string; person: string; years: string; credit: string };
  };
  scanning: string;
  plot: {
    arrive: string;
    empty: string;
    dice: string;
    foothold: string;
    teeming: string;
    silicon: string;
    tide: string;
    enduring: string;
    hard: string;
    blink: string;
    survey: string;
    home: string;
    cluster: string;
    dwarf: string;
    highway: string;
    belt: string;
    desert: string;
    caughtWow: string;
    caughtThroat: string;
    caughtClassified: string;
    caughtTau: string;
    caughtZone: string;
    caughtWhale: string;
    done: string;
  };
  survey: string;
  stakeAsk: string;
  stakeOn: { carbon: string; silicon: string; eternal: string; swarm: string };
  ours: string;
  fate: string;
  life: string;
  stats: { stellar: string; first: string; window: string; generations: string };
  chronicle: string;
  chronicleHint: string;
  chronicleError: string;
  chronicleTimeout: string;
  chronicleUnreachable: string;
  writing: string;
  rewrite: string;
  commission: string;
  copyId: string;
  copied: string;
  share: string;
  shared: string;
  log: string;
  logEmpty: string;
  logEmptyStarred: string;
  logEmptyViable: string;
  logEmptyCut: string;
  english: string;
  russian: string;
  belarusian: string;
  switchToRu: string;
  switchToEn: string;
  switchToBe: string;
  install: string;
  installTitle: string;
  installBodyIos: string;
  installBodyOther: string;
  installStepShare: string;
  installStepHome: string;
  installCta: string;
  installDismiss: string;
  platforms: {
    title: string;
    intro: string;
    here: string;
    windowsTitle: string;
    windowsBody: string;
    linuxTitle: string;
    linuxBody: string;
    androidTitle: string;
    androidBody: string;
    iosTitle: string;
    iosBody: string;
    macBody: string;
    desktopHere: string;
    pwaHere: string;
  };
  skip: string;
  continue: string;
  enter: string;
  factorsTitle: string;
  epochTitle: string;
  epochOrigin: string;
  epochStars: string;
  epochLife: string;
  epochEnd: string;
  tabs: { sky: string; lab: string; log: string };
  onboarding: { title: string; body: string }[];
  fateLabel: Record<Fate, string>;
  fateCopy: Record<Fate, string>;
  morphology: Record<Morphology, string>;
  params: Record<ParamKey, { label: string; low: string; high: string; hint: string }>;
  factors: Record<"structure" | "time" | "generations" | "stability", string>;
  carbon: string;
  silicon: string;
  siliconTitle: string;
  siliconHint: string;
  siliconNote: Record<SiliconNiche, string>;
  siliconFactors: Record<"heat" | "pressure" | "solvent" | "timescale", string>;
  siliconOpen: string;
  siliconWhy: string;
  siliconGuess: string;
  siliconCyborg: string;
  siliconBenchTitle: string;
  siliconBenchDoor: string;
  siliconBenchOpen: string;
  siliconBenchTale: string;
  siliconBenchOhm: string;
  siliconBenchRadio: string;
  siliconBenchSteps: [string, string, string, string];
  siliconBenchPaste: string;
  siliconBenchCaps: [string, string, string];
  siliconBenchCode: [string, string, string];
  siliconBenchNotes: [string, string, string];
  siliconBenchWhere: [string, string, string];
  siliconBenchCopy: string;
  siliconBenchCopied: string;
  siliconDeckTitle: string;
  siliconDeckSteps: [string, string, string, string];
  siliconBenchLaw: string;
  siliconFacts: [string, string, string];
  siliconThisSky: string;
  siliconStarT: string;
  siliconSurfaceG: string;
  siliconOxygen: string;
  siliconClock: string;
  siliconSolvent: string;
  solventLabel: Record<SolventClass, string>;
  siliconFactorHint: Record<"heat" | "pressure" | "solvent" | "timescale", string>;
  siliconBlockers: string;
  siliconBlocker: Record<SiliconBlocker, string>;
  siliconNoVeto: string;
  siliconVsCarbon: string;
  eternal: string;
  eternalTitle: string;
  eternalHint: string;
  eternalNote: Record<EternalNiche, string>;
  eternalFactors: Record<"horizon" | "remnants" | "longevity" | "future", string>;
  eternalOpen: string;
  eternalWhy: string;
  eternalFacts: [string, string, string];
  eternalThisSky: string;
  eternalLambda: string;
  eternalRemnants: string;
  eternalClock: string;
  eternalSubjective: string;
  subjectiveLabel: Record<"finite" | "unbounded", string>;
  eternalFactorHint: Record<"horizon" | "remnants" | "longevity" | "future", string>;
  eternalBlockers: string;
  eternalBlocker: Record<EternalBlocker, string>;
  eternalNoVeto: string;
  eternalVsLife: string;
  eternalCaveat: string;
  swarm: string;
  swarmTitle: string;
  swarmHint: string;
  swarmNote: Record<SwarmNiche, string>;
  swarmFactors: Record<"host" | "metals" | "reach" | "clock", string>;
  swarmOpen: string;
  swarmWhy: string;
  swarmFacts: [string, string, string];
  swarmThisSky: string;
  swarmHops: string;
  swarmCrossing: string;
  swarmMetal: string;
  swarmHost: string;
  swarmFactorHint: Record<"host" | "metals" | "reach" | "clock", string>;
  swarmBlockers: string;
  swarmBlocker: Record<SwarmBlocker, string>;
  swarmNoVeto: string;
  swarmCaveat: string;
  refine: string;
  more: string;
  closePanel: string;
  foldCorridors: string;
  foldObs: string;
  foldSculpt: string;
  labCue: string;
  skies: string;
  appearance: string;
  contrast: string;
  textSize: string;
  textSizeSm: string;
  textSizeMd: string;
  textSizeLg: string;
  settings: string;
  settingsTitle: string;
  language: string;
  languageSearch: string;
  languageAuthored: string;
  languageCatalog: string;
  languageFallback: string;
  languageLoading: string;
  haptics: string;
  soundscape: string;
  soundOn: string;
  soundLesson: string;
  soundOff: string;
  musicTitle: string;
  musicHint: string;
  musicCosmos: string;
  musicOwn: string;
  musicPick: string;
  musicClear: string;
  musicVolume: string;
  musicPlaying: string;
  musicEmpty: string;
  musicCount: string;
  musicRemove: string;
  tapToHear: string;
  help: string;
  helpTitle: string;
  games: string;
  gamesTitle: string;
  gamesNote: string;
  gamesTiles: string;
  gamesTilesHint: string;
  gamesSnake: string;
  gamesSnakeHint: string;
  gamesBlocks: string;
  gamesBlocksHint: string;
  gamesRun: string;
  gamesRunHint: string;
  gamesJump: string;
  gamesScore: string;
  gamesOver: string;
  gamesAgain: string;
  gamesWon: string;
  gamesTurn: string;
  gamesDrop: string;
  gamesNext: string;
  gamesBest: string;
  gamesLines: string;
  gamesPause: string;
  gamesPlay: string;
  helpIntro: string;
  helpItems: { title: string; body: string }[];
  scripture: {
    title: string;
    kicker: string;
    intro: string;
    open: string;
    line: string;
    source: string;
    hint: string;
  };
  labPaneHint: Record<"constants" | "hunt" | "life" | "laws" | "desk", string>;
  shortcutsTitle: string;
  shortcutsBody: string;
  astroTitle: string;
  astroHint: string;
  astroHubble: string;
  astroAge: string;
  astroGalaxy: string;
  astroSfr: string;
  astroRho: string;
  astroCurvature: string;
  astroFlat: string;
  presetSilicon: string;
  presetDesert: string;
  presetEternal: string;
  presetSwarm: string;
  presetHighway: string;
  presetBelt: string;
  presetCluster: string;
  presetDwarf: string;
  replayIntro: string;
  clearLog: string;
  clearLogConfirm: string;
  aboutTitle: string;
  aboutBody: string;
  studioHonesty: string;
  studioFreeTitle: string;
  studioFreeBody: string;
  studioKeepTitle: string;
  studioKeepBody: string;
  studioSupportTitle: string;
  studioSupportBody: string;
  studioFollowCta: string;
  studioPublicCta: string;
  studioLabRepoCta: string;
  studioSourceCta: string;
  studioEnterCta: string;
  studioReserveCta: string;
  studioOrderText: string;
  payWarn: string;
  payAfter: string;
  payCopy: string;
  keep: {
    title: string;
    kicker: string;
    lead: string;
    includedTitle: string;
    included: string;
    notTitle: string;
    notBody: string;
    stepsTitle: string;
    step1: string;
    step2: string;
    step3: string;
    amount: string;
    dollarsLabel: string;
    dollarsHint: string;
    storeTitle: string;
    storeBody: string;
    storeOnly: string;
    txLabel: string;
    txPlaceholder: string;
    mintCta: string;
    plateLabel: string;
    receiptHint: string;
    writeCta: string;
    roomTitle: string;
    roomBody: string;
    roomCta: string;
    roomCopy: string;
    roomCopied: string;
    roomLetter: string;
    roomOrderText: string;
    saveCta: string;
    invalidTx: string;
    openCta: string;
    orderText: string;
  };
  sourceCode: string;
  version: string;
  eggs: {
    answer: string;
    whale: string;
    panic: string;
    towel: string;
    sand: string;
    god: string;
    andromeda: string;
    nothing: string;
    overcooked: string;
    light: string;
    voyager: string;
    thought: string;
    dot: string;
    tau: string;
    tide: string;
    fiftyone: string;
    highway: string;
    zone: string;
    ice: string;
    wow: string;
    witness: string;
    throat: string;
  };
  thisIsOurs: string;
  compareTitle: string;
  versusHome: string;
  versusYounger: string;
  versusOlder: string;
  oursBadge: string;
  star: string;
  unstar: string;
  remove: string;
  filterAll: string;
  filterViable: string;
  filterStarred: string;
  obs: {
    modesLabel: string;
    modes: Record<SkyMode, string>;
    modeHint: Record<SkyMode, string>;
    solarLine: string;
    evolve: string;
    evolving: string;
    now: string;
    collide: string;
    clock: string;
    time: string;
    epochs: Record<CosmicEpoch, string>;
    jumps: Record<"inflation" | "reionization" | "stellar" | "heatDeath", string>;
    epochHint: Record<CosmicEpoch, string>;
    hubbleTitle: string;
    hubbleHint: string;
    hubbleField: string;
    thisType: string;
    env: string;
    envLabel: Record<EnvironmentClass, string>;
    dm: string;
    baryons: string;
    dmHint: string;
    rotationCurve: string;
    rotationHint: string;
    rotationBaryon: string;
    rotationHalo: string;
    rotationR: string;
    rotationV: string;
    tfTitle: string;
    tfHint: string;
    tfNiche: Record<TfNiche, string>;
    tfRatio: string;
    rarTitle: string;
    fjTitle: string;
    fjHint: string;
    fjSigma: string;
    fjRatio: string;
    fpTitle: string;
    fpHint: string;
    fpNiche: Record<FpNiche, string>;
    fpRe: string;
    fpIe: string;
    fpResidual: string;
    fpMl: string;
    fpMlBranch: Record<MlBranch, string>;
    fpSersic: string;
    fpMass: string;
    imfTitle: string;
    imfHint: string;
    imfNiche: Record<ImfNiche, string>;
    imfSlope: string;
    imfStar: string;
    imfMean: string;
    imfSn: string;
    imfR: string;
    imfY: string;
    massTitle: string;
    massHint: string;
    massNiche: Record<MassMethodNiche, string>;
    massPhot: string;
    massVirial: string;
    massLens: string;
    bhTitle: string;
    bhHint: string;
    bhNiche: Record<AgnNiche, string>;
    bhMagorrian: string;
    bhSoi: string;
    agnMode: Record<AgnMode, string>;
    agnDrive: Record<AgnDrive, string>;
    agnLambda: string;
    agnHeat: string;
    grmhdState: Record<GrmhdState, string>;
    grmhdSpin: string;
    grmhdEff: string;
    grmhdBz: string;
    grmhdBp: string;
    grmhdOmega: string;
    grmhdGeom: Record<BzGeometry, string>;
    grmhdWin: Record<"bz" | "bp" | "none", string>;
    grmhdSpinE: string;
    grmhdEta: string;
    grmhdBeta: string;
    grmhdIsco: string;
    grmhdRam: string;
    fluxAdv: string;
    fluxNiche: Record<FluxTransport, string>;
    madSigma: string;
    madFill: string;
    madFlicker: string;
    madAdaf: string;
    madFr: Record<FanaroffRiley, string>;
    haloTitle: string;
    haloHint: string;
    haloNiche: Record<HaloNiche, string>;
    haloNicheHint: Record<HaloNiche, string>;
    haloFactor: Record<"share" | "rotation" | "lens" | "clustering", string>;
    haloOuter: string;
    haloBaryonV: string;
    haloTheta: string;
    haloC: string;
    haloRs: string;
    haloContract: string;
    haloCore: string;
    haloKappa: string;
    haloKs: string;
    haloEinasto: string;
    haloModel: Record<HaloModelId, string>;
    haloCompare: string;
    haloOffChart: string;
    cmb: string;
    acousticTitle: string;
    acousticHint: string;
    acousticEll: string;
    acousticEll3: string;
    acousticOddEven: string;
    acousticLoad: string;
    twentyOne: string;
    hii: string;
    diskTitle: string;
    diskHint: string;
    diskQ: string;
    diskPitch: string;
    diskShear: string;
    diskKappa: string;
    diskMesh: string;
    diskQ1: string;
    diskPlummer: string;
    diskH0: string;
    diskNiche: Record<DiskNiche, string>;
    diskNicheHint: Record<DiskNiche, string>;
    acousticNiche: Record<AcousticNiche, string>;
    acousticNicheHint: Record<AcousticNiche, string>;
    hrTitle: string;
    hrHint: string;
    hrEmpty: string;
    hrT: string;
    hrL: string;
    censusMs: string;
    censusGiant: string;
    censusRemnant: string;
    worldsTitle: string;
    worldsHint: string;
    worldsEmpty: string;
    worldsHost: string;
    worldsAu: string;
    worldsYr: string;
    worldsDay: string;
    worldsBound: string;
    worldsSwallowed: string;
    worldsPhase: string;
    worldsRing: string;
    worldsMoon: string;
    worldsPull: string;
    worldsHour: string;
    worldsImpacts: string;
    worldsEncounter: Record<"clear" | "crossing" | "impact", string>;
    worldsStage: Record<
      "unborn" | "mainSequence" | "giant" | "supernova" | "whiteDwarf" | "neutronStar" | "blackHole",
      string
    >;
  };
  labPanes: { constants: string; hunt: string; life: string; laws: string; desk: string };
  research: {
    title: string;
    hint: string;
    run: string;
    running: string;
    target: Record<ResearchTarget, string>;
    targetHint: Record<ResearchTarget, string>;
    sample: string;
    viableC: string;
    viableSi: string;
    viableEt: string;
    viableSw: string;
    corr: string;
    percentile: string;
    importance: string;
    importanceHint: string;
    local: string;
    fates: string;
    observer: string;
    theorist: string;
    apply: string;
    empty: string;
    failed: string;
    insightsTitle: string;
    insights: Record<InsightId, string>;
  };
  civ: {
    title: string;
    hint: string;
    path: string;
    pathLabel: Record<"carbon" | "silicon" | "eternal" | "none", string>;
    intelligence: string;
    carrying: string;
    ships: string;
    routes: string;
    spend: string;
    quiet: string;
    collapsed: string;
    persists: string;
    ecology: string;
    biosphere: string;
    minds: string;
    stages: Record<CivStageId, string>;
    stageHint: Record<CivStageId, string>;
  };
  mandate: {
    title: string;
    hint: string;
    next: string;
    sealed: string;
    openLabel: string;
    done: string;
    progress: string;
    open: string;
    atlasTick: string;
    atlasHave: string;
    atlasNeed: string;
    chapters: Record<MandateId, { title: string; body: string; hint: string }>;
    flash: Record<MandateId, string>;
    cue: Record<MandateId, string>;
  };
  bio: {
    title: string;
    hint: string;
    world: string;
    galaxy: string;
    galaxyHint: string;
    development: string;
    taxaTitle: string;
    sortBiomass: string;
    sortSpecies: string;
    empty: string;
    siliconNote: string;
    eternalNote: string;
    earthNote: string;
    closed: string;
    open: string;
    taxa: Record<TaxonId, string>;
    grades: Record<GradeId, string>;
  };
  citizen: {
    title: string;
    hint: string;
    spectrum: string;
    spectrumAsk: string;
    transit: string;
    transitAsk: string;
    hasTransit: string;
    noTransit: string;
    next: string;
    correct: string;
    wrong: string;
    score: string;
    types: Record<SpectralType, string>;
  };
  report: {
    download: string;
    downloaded: string;
    failed: string;
  };
  laws: {
    title: string;
    hint: string;
    symbolic: string;
    symbolicHint: string;
    discover: string;
    discovering: string;
    empty: string;
    r2Train: string;
    r2Test: string;
    aic: string;
    complexity: string;
    method: string;
    methodDict: string;
    methodGp: string;
    thisSky: string;
    thisSkyLaw: string;
    thisSkyTrue: string;
    residual: string;
    bayes: string;
    bayesHint: string;
    test: string;
    testing: string;
    param: string;
    dirLt: string;
    dirGt: string;
    threshold: string;
    pCond: string;
    pNot: string;
    delta: string;
    bf: string;
    logBf: string;
    ci: string;
    nCond: string;
    nNot: string;
    pGreater: string;
    support: Record<"strong" | "moderate" | "weak" | "none", string>;
    catalog: string;
    catalogHint: string;
    ra: string;
    dec: string;
    radius: string;
    load: string;
    loading: string;
    cached: string;
    stars: string;
    mag: string;
    detections: string;
    showSky: string;
    hideSky: string;
    cutout: string;
    cutoutHint: string;
    emptyCatalog: string;
    m31: string;
    plate: string;
    plateHint: string;
    dqComplete: string;
    dqDet: string;
    dqNiche: Record<"thin" | "fair" | "clean", string>;
  };
  desk: {
    title: string;
    hint: string;
    mcmc: string;
    mcmcHint: string;
    run: string;
    running: string;
    empty: string;
    accept: string;
    ess: string;
    walker: string;
    walkerMh: string;
    walkerHmc: string;
    map: string;
    mean: string;
    prior: string;
    samples: string;
    loadMap: string;
    axes: string;
    analysis: string;
    analysisHint: string;
    interval: string;
    median: string;
    rhat: string;
    rhatHint: string;
    tau: string;
    corridorMass: string;
    corridorHint: string;
    thisInCloud: string;
    pairing: string;
    marginals: string;
    trace: string;
    chains: string;
    chainsHint: string;
    exportTitle: string;
    fitsGalaxy: string;
    fitsMcmc: string;
    fitsCatalog: string;
    votable: string;
    votableMcmc: string;
    votableCatalog: string;
    markdown: string;
    docx: string;
    pptx: string;
    saved: string;
    needCatalog: string;
    needChain: string;
    citizen: string;
    citizenHint: string;
    classify: string;
    rating: string;
    submit: string;
    gold: string;
    match: string;
    miss: string;
    board: string;
    points: string;
    emptyBoard: string;
    zooniverse: string;
    subjects: string;
    local: string;
    classLabel: Record<SkyClass, string>;
  };
};

const en: Copy = {
  kicker: "Cosmological laboratory",
  appName: "Genesis Engine",
  birth: "Birth a universe",
  smash: "Exterminate",
  smashNote: "Dark energy tears this sky apart. Nothing is left to burn.",
  windowNote: "Not a count of lives",
  windowPlain: {
    carbon: "Water",
    silicon: "Heat",
    eternal: "After stars",
    swarm: "Machines",
  },
  reading: "Further",
  readingClose: "Just the sky",
  lessons: [
    "The stars have burned. The dark remains.",
    "The arms tore. Q fell to the break.",
    "The tear closed the windows.",
  ],
  lessonWindow: {
    carbon: "Water still has a window. It is not a count of lives.",
    silicon: "Heat still has a window. It is not a count of lives.",
    eternal: "Something can last after the stars. The model does not say what.",
    swarm: "A machine still has time to hop. It is not a count of ships.",
    none: "The tear closed the windows.",
  },
  birthWitness: "A new sky. Most corridors stay closed. If this one is empty, Survey 64 is in Lab.",
  birthGood: "And I saw that it was good.",
  tapSky: "The disk flashed. Look. There is nowhere to land.",
  skyKeys: "Arrow keys turn this sky.",
  skyLeft: "Turn left",
  skyRight: "Turn right",
  skyUp: "Look up",
  skyDown: "Look down",
  gateArm: "Loupe",
  gateCloser: "Closer",
  gateFarther: "Farther",
  gateShut: "Leave",
  gateEarlier: "Earlier",
  gateLater: "Later",
  gateWait: "Tap a place on the sky.",
  gateEmpty: "Nothing bright in this circle.",
  gateNote: "This sky's model, not a catalog.",
  diskAsk: "What Q means",
  diskNote:
    "Q is Toomre's number. Above 1 the disk holds together. Near 1 and below, its own gravity breaks it into clumps. This is the model's count, not a photograph.",
  clockAsk: "What the clock says",
  clockAge:
    "The first number is this sky's age in the model, in billions of years. The slider moves it. Now puts ours, about 13.8.",
  clockHeat:
    "The second number is the heat of the first light, in kelvin. Since the fog turned clear it has only been stretched. Today in the model it is about 2.7 K. Earlier on the slider it is hotter. It is not a thermometer on a star.",
  fateAsk: "What this word means",
  fateNote: "This is the model's verdict for this sky, not a planet that was found. The word says whether chemistry could even start here.",
  modeAsk: "This is a view of the model, not a telescope plate.",
  gatePrev: "Previous",
  gateNext: "Next",
  gateYear: "Gyr",
  proof: {
    open: "Real photograph",
    close: "Close",
    solar: "solar masses",
    year: "billion years",
    prev: "Previous star",
    next: "Next star",
    fateQuiet: "Next in this model: it swells, then leaves a white dwarf. The model does not count the wind that carries mass away in real life. The cut is 8 solar masses.",
    fateBurst: "Next in this model: a flash, then a neutron star. The cut is 8 solar masses. That is the model's rule, not a catalog.",
    fateHole: "Next in this model: a flash, then a black hole. The cut is 25 solar masses. That is the model's rule.",
    fateCinder: "It has already swollen. Next in this model: a white dwarf.",
    fateToPulse: "The flash is still going. Next in this model: a neutron star.",
    fateToHole: "The flash is still going. Next in this model: a black hole.",
    fateDone: "This model does not take it any further.",
    leftQuiet: "In this model it stays quiet for another {n} billion years, then swells.",
    leftGiant: "In this model the swelling lasts another {n} billion years.",
    leftLong: "In this model it stays quiet for more than a hundred billion years. Light stars here outlive the sky as it is now.",
    disk: {
      title: "Spiral M51",
      body: "This is a real photograph, not a drawing from the lab. William Herschel showed in 1785 that the Milky Way is a flat disk of stars. M51 is another disk, seen from above.",
      person: "William Herschel",
      years: "1738–1822",
      credit: "NASA, ESA and the Hubble Heritage Team. CC BY 3.0. Portrait by Lemuel Francis Abbott, public domain.",
    },
    worlds: {
      title: "The Moon",
      body: "A real photograph from the Lunar Reconnaissance Orbiter. In 1609 Galileo turned a tube toward the sky and saw mountains, not a smooth lamp.",
      person: "Galileo Galilei",
      years: "1564–1642",
      credit: "NASA / GSFC / Arizona State University. Public domain. Portrait by Justus Sustermans, 1636, public domain.",
    },
    lens: {
      title: "Einstein ring",
      body: "The ring is light from a far galaxy that bent around a nearer one. Einstein described the bend. A telescope later caught the ring. This lab draws a similar arc. It does not trace every ray.",
      person: "",
      years: "",
      credit: "NASA, ESA and the Hubble Space Telescope. Public domain. SDSS J2321.",
    },
    fire: {
      title: "The first light",
      body: "This is the oldest light we can photograph, from the WMAP satellite. The spots are about 13.8 billion years old. Galaxies grew from them.",
      person: "",
      years: "",
      credit: "NASA / WMAP Science Team. Public domain.",
    },
    clash: {
      title: "The Antennae",
      body: "Two real galaxies pulling on each other. Stars almost never hit. Gas does, and the disks drag out tails. The lab's collision is a sketch of that, not a full simulation.",
      person: "",
      years: "",
      credit: "ESA / Hubble and NASA. CC BY 4.0.",
    },
    shred: {
      title: "A clumpy disk",
      body: "This is NGC 4214, a real Hubble photograph. The disk is breaking into bright clumps. The lab says the same thing when Q is about 1 or lower: gravity beats the spin. This is not a measurement of Q for this particular galaxy.",
      person: "",
      years: "",
      credit: "NASA, ESA and the Hubble Heritage Team. Public domain.",
    },
    cluster: {
      title: "Cluster Abell 1689",
      body: "The arcs are light from galaxies behind the cluster. The bend is more than the glowing stars can make. The extra weight is the halo. Newton wrote the law of gravity. He did not discover dark matter.",
      person: "Isaac Newton",
      years: "1643–1727",
      credit: "NASA, ESA and the Hubble Heritage Team. CC BY 3.0. Portrait by Godfrey Kneller, 1689, public domain.",
    },
    ember: {
      title: "The Crab Nebula",
      body: "In 1054 people saw this as a new star. It is the wreck of that explosion. When the clock says the stars are fading, this is what a death leaves behind.",
      person: "",
      years: "",
      credit: "NASA, ESA, J. Hester and A. Loll. Public domain.",
    },
    orbit: {
      title: "Saturn",
      body: "A photograph from the Cassini spacecraft. The rings are ice on orbits, not a drawing. Kepler wrote that worlds move on ellipses. Galileo had already seen the moons of Jupiter.",
      person: "Johannes Kepler",
      years: "1571–1630",
      credit: "NASA / JPL / Space Science Institute. Public domain. Portrait from the 17th century, painter unknown.",
    },
    sun: {
      title: "The Sun",
      body: "The star in the circle is still living quietly, as the Sun does. This photograph is our Sun in ultraviolet. The eye does not see it this way. It is not the star you marked.",
      person: "",
      years: "",
      credit: "NASA / SDO. Public domain.",
    },
    giant: {
      title: "Betelgeuse",
      body: "The star in the circle has swollen. The photograph is Betelgeuse, a real red giant, not your star. It has already thrown off a shell.",
      person: "",
      years: "",
      credit: "NASA, ESA, E. Wheatley (STScI). CC BY 4.0.",
    },
    burst: {
      title: "The flash",
      body: "The star in the circle is exploding. The photograph is the Crab Nebula, the wreck of the flash of 1054. That explosion is not yours.",
      person: "",
      years: "",
      credit: "NASA, ESA, J. Hester and A. Loll. Public domain.",
    },
    cinder: {
      title: "A white dwarf",
      body: "The star in the circle has burned down to a cinder. In the photograph, the bright star is Sirius A. The small dot beside it is the white dwarf Sirius B. Neither is your star.",
      person: "",
      years: "",
      credit: "NASA, ESA, H. Bond and M. Barstow. Public domain.",
    },
    pulse: {
      title: "A neutron star",
      body: "The star in the circle has been crushed into neutrons. The photograph is the Crab again. A star like that spins in the middle of the cloud. The dot itself is too small to see this way.",
      person: "",
      years: "",
      credit: "NASA, ESA, J. Hester and A. Loll. Public domain.",
    },
    hole: {
      title: "The shadow of M87",
      body: "The star in the circle has become a black hole. This is not a photograph of its surface. Radio telescopes added up the shadow of the hole in galaxy M87. Light does not come out. It is not your hole.",
      person: "",
      years: "",
      credit: "Event Horizon Telescope Collaboration. CC BY 4.0.",
    },
  },
  scanning: "Survey of 64 skies. Most stay empty.",
  plot: {
    arrive: "This is your first sky. It is not saved until you keep it.",
    empty: "Nothing here can live. Save it, or make another sky.",
    dice: "A few skies are already in the log. The next step is the same.",
    foothold: "Water could stay liquid here. That is not a find.",
    teeming: "This sky is good for life. The worlds were not counted.",
    silicon: "Life here would need something hotter than water. A cyborg with a silicon chain instead of DNA is a guess, not a measurement.",
    tide: "Machines could hop from star to star. The number is how often, not how many ships.",
    enduring: "Something could last after the stars go out. The model does not say what.",
    hard: "This sky ends too soon. Save it, then make another.",
    blink: "The disk flashed. There is nowhere to land.",
    survey: "Looking through 64 skies. Most stay empty.",
    home: "These numbers are our universe. The clock under the disk is its age.",
    cluster: "A crowded ball of old stars. Not the real Virgo cluster.",
    dwarf: "A small messy galaxy and a quiet black hole. Not a head count.",
    highway: "Stars in a line, far apart. No time to build a town.",
    belt: "A thin ring of ice. Only the cold rocks are moving.",
    desert: "The sky stretches apart before atoms can build anything.",
    caughtWow: "A loud beep on the hydrogen line, for 72 seconds. Nobody knows who sent it.",
    caughtThroat: "A hole in space. The model will not step through it.",
    caughtClassified: "This card is hidden. The numbers are still here.",
    caughtTau: "A quiet Sun-like star, twelve light-years away. No letter on file.",
    caughtZone: "The rule on this card is the one you just set.",
    caughtWhale: "Something big in the last ice. We do not know what.",
    done: "The atlas is full. The log is still open.",
  },
  survey: "64 skies",
  stakeAsk: "What should the next search look for?",
  stakeOn: {
    carbon: "Looking for water. Search 64 looks, and does not promise.",
    silicon: "Looking for heat instead of water. A cyborg with a silicon record is a guess. Search 64 promises nothing.",
    eternal: "Looking for what lasts after the stars. Search 64 looks, and does not promise.",
    swarm: "Looking for machines between stars. The number is how often, not a fleet.",
  },
  ours: "Our universe",
  fate: "Fate",
  life: "Intelligent life",
  stats: {
    stellar: "Stellar life",
    first: "First stars",
    window: "Life window",
    generations: "Generations",
  },
  chronicle: "Chronicle",
  chronicleHint: "A short field note from these numbers. Not a trained model.",
  chronicleError: "Chronicle failed. Try again.",
  chronicleTimeout: "The chronicle timed out. The field note stands.",
  chronicleUnreachable: "The chronicle could not be reached. The field note stands.",
  writing: "Writing…",
  rewrite: "Rewrite",
  commission: "Write field note",
  copyId: "Copy ID",
  copied: "Copied",
  share: "Share",
  shared: "Link ready",
  log: "Log",
  logEmpty: "Every universe you birth is kept here.",
  logEmptyStarred: "No starred skies yet.",
  logEmptyViable: "No corridor is open in this log yet.",
  logEmptyCut: "Nothing in the log matches this cut.",
  english: "English",
  russian: "Русский",
  belarusian: "Беларуская",
  switchToRu: "Switch chronicle and interface to Russian",
  switchToEn: "Switch chronicle and interface to English",
  switchToBe: "Switch chronicle and interface to Belarusian",
  install: "Install",
  installTitle: "Put it on this machine",
  installBodyIos:
    "Open the Share sheet, then choose Add to Home Screen. Genesis Engine opens as its own app, without the browser chrome.",
  installStepShare: "Tap Share in Safari",
  installStepHome: "Choose Add to Home Screen",
  installBodyOther:
    "Install Genesis Engine on this computer or phone. It opens full-screen and keeps your log on the device.",
  installCta: "Install this app",
  installDismiss: "Not now",
  platforms: {
    title: "On your computer or phone",
    intro: "Install the free lab on this device. A paid Windows or Linux copy is how you take the instrument with you and work offline.",
    here: "This device",
    windowsTitle: "Windows",
    windowsBody:
      "In Edge or Chrome: menu → Install Genesis Engine. The free lab lands in the Start menu. The paid portable copy is Genesis Engine.exe in its own window, no browser. Write to take it. Unsigned — SmartScreen may warn.",
    linuxTitle: "Linux",
    linuxBody:
      "In Chromium, Chrome or Edge: Install app. That is the free lab. The paid Linux copy is a window of its own. Write to take it.",
    androidTitle: "Android",
    androidBody:
      "Chrome → Add to Home screen. Later the same interface wraps in Android Studio via Capacitor (app.genesisengine.lab).",
    iosTitle: "iPhone / iPad",
    iosBody:
      "Safari only: Share → Add to Home Screen. Same Capacitor project opens it in Xcode when you want a store build.",
    macBody:
      "On a Mac: Safari or Chrome → Add to Dock / Install. Same universe, same log on this Mac.",
    desktopHere: "You are already inside the desktop app. This window is Genesis Engine — not a browser tab.",
    pwaHere: "Already installed on this device. Open it from the home screen or the Start menu.",
  },
  skip: "Skip",
  continue: "Continue",
  enter: "Begin",
  factorsTitle: "Why this probability",
  epochTitle: "Stellar ages",
  epochOrigin: "Origin",
  epochStars: "First stars",
  epochLife: "Life window",
  epochEnd: "Stellar end",
  tabs: { sky: "Sky", lab: "Lab", log: "Log" },
  onboarding: [
    {
      title: "This sky",
      body: "Look. Press Further. The clock runs until the stars go out. The words come after.",
    },
    {
      title: "The tear",
      body: "Press Further again. The disk tears. Q is that measurement, not a score. In Lab, Sculpt holds the six sliders. Grey marks are our universe, not a goal.",
    },
    {
      title: "One window",
      body: "One window remains, without a percentage. Water, heat, a lasting mind, or a machine. Allowed, not counted.",
    },
  ],
  fateLabel: {
    void: "The void",
    crunch: "The crunch",
    rip: "Torn apart",
    flash: "Burnout",
    fog: "The fog",
    sterile: "Silent galaxies",
    enduring: "Enduring",
    habitable: "Livable",
    teeming: "Alive",
  },
  fateCopy: {
    void: "Nothing ever lights up. Just a cooling fog, and no one to see it.",
    crunch: "Everything falls back in and burns before life can start.",
    rip: "The sky stretches so fast that galaxies never form.",
    flash: "Stars are born and die at once. A world has no time to cool.",
    fog: "The early lumps were the wrong size, so galaxies never formed.",
    sterile: "Pretty galaxies, but no chemistry. A museum with nobody in it.",
    enduring:
      "The stars go out, and what is left could keep thinking. Dyson, 1979. Only if the tiny particles allow it.",
    habitable: "A small chance: stars last, and water worlds are allowed.",
    teeming: "Many generations of stars and long quiet nights. Here, life is the usual outcome.",
  },
  morphology: {
    scattered: "Field of embers",
    irregular: "Irregular",
    elliptical: "Elliptical",
    spiral: "Spiral",
  },
  params: {
    gravity: {
      label: "Gravity",
      low: "weak",
      high: "crushing",
      hint: "Sets stellar mass and lifetime. Too strong and stars burn out before chemistry; too weak and fusion never starts.",
    },
    expansion: {
      label: "Expansion",
      low: "stalled",
      high: "runaway",
      hint: "Hubble flow. Fast expansion stretches overdensities apart before galaxies can form.",
    },
    darkEnergy: {
      label: "Dark energy",
      low: "absent",
      high: "dominant",
      hint: "Late-time acceleration. A little lets structure freeze in; too much rips the sky apart. Near zero, no de Sitter horizon — Dyson’s loophole for unbounded minds stays open.",
    },
    matter: {
      label: "Matter density",
      low: "thin",
      high: "dense",
      hint: "Fuel for stars and galaxies — baryons plus the halo. Too little and nothing collapses; too much and the universe recollapses. The dark-matter share is this density after a thin baryon loading.",
    },
    complexity: {
      label: "Initial order",
      low: "smooth",
      high: "structured",
      hint: "How organized the primordial overdensities are. Smooth fields stay fog. Also loads the baryons: more order, thicker baryon share, thinner halo.",
    },
    quantumNoise: {
      label: "Quantum noise",
      low: "silent",
      high: "turbulent",
      hint: "Inflationary seeds. A whisper of noise grows into galaxies. A roar shreds them into clumps.",
    },
  },
  factors: {
    structure: "Structure",
    time: "Time",
    generations: "Generations",
    stability: "Stability",
  },
  settings: "Settings",
  settingsTitle: "Settings",
  language: "Language",
  languageSearch: "Search 7,000 languages",
  languageAuthored: "Authored interface",
  languageCatalog: "ISO 639-3 living and constructed",
  languageFallback:
    "No authored interface yet. Labels stay English. The chronicle will try this language.",
  languageLoading: "Loading the catalog…",
  haptics: "Haptics",
  soundscape: "Sky music",
  soundOn: "Sky music on",
  soundLesson: "Music is made from this sky. Heavier gravity sits lower.",
  soundOff: "Sky music off",
  musicTitle: "Music",
  musicHint: "Quiet chords follow the sliders. Or add as many files as this device will hold.",
  musicCosmos: "Born with the sky",
  musicOwn: "My tracks",
  musicPick: "Add tracks",
  musicClear: "Clear playlist",
  musicVolume: "Volume",
  musicPlaying: "Playing",
  musicEmpty: "No tracks yet. Add many at once. MP3, AAC, WAV, FLAC, OGG.",
  musicCount: "{n} tracks",
  musicRemove: "Remove",
  tapToHear: "Tap to hear the sky",
  help: "How this works",
  helpTitle: "How to use the laboratory",
  games: "Games",
  gamesTitle: "Games",
  gamesNote: "These are games. They do not change the sky.",
  gamesTiles: "Tiles",
  gamesTilesHint: "Slide. Equals join. 2048 is the mark, not a score of the sky.",
  gamesSnake: "Snake",
  gamesSnakeHint: "Eat, and do not run into yourself.",
  gamesBlocks: "Blocks",
  gamesBlocksHint: "Pieces of four squares fall. This is not a licensed falling-block product.",
  gamesRun: "Run",
  gamesRunHint: "This does not change the sky. Jump the ridges. A mote on the ground scores if you stay down.",
  gamesJump: "Jump",
  gamesScore: "Score",
  gamesOver: "Done",
  gamesAgain: "Again",
  gamesWon: "The mark is there. Keep playing.",
  gamesTurn: "Turn",
  gamesDrop: "Drop",
  gamesNext: "Next",
  gamesBest: "Best",
  gamesLines: "Rows",
  gamesPause: "Pause",
  gamesPlay: "Play",
  helpIntro: "Six sliders set a sky. It either forms stars or it does not. Four corridors say whether that kind of life is allowed. This is not a score, and not a count of worlds.",
  helpItems: [
    {
      title: "Sky",
      body: "Birth builds a sky from the six constants. Most skies stay empty. If the disk flashes, look. There is nowhere to land. Survey 64 searches for a foothold when the sky is empty.",
    },
    {
      title: "Lab · Const",
      body: "Sculpt is open: six sliders first. Below that, the fate, the open corridors, and a short note. Grey marks are our universe.",
    },
    {
      title: "Controls",
      body: "Along the bottom: Sky, Lab, Log. Birth makes a new sky. Survey 64 tries 64 skies when this one is empty. In Lab, Sculpt moves the six sliders. Keys: B birth, S survey, Space look, [ ] time, 1 2 3 switch rooms, Esc closes.",
    },
    {
      title: "Lab · Hunt",
      body: "Hunt throws many random skies. Almost all are empty. You can put one you keep onto the screen.",
    },
    {
      title: "Lab · Life",
      body: "A possible path for a civilization on this sky, then a few questions on spectra and transits. The questions check attention, not the sky.",
    },
    {
      title: "Lab · Laws",
      body: "Fits a formula to this sky, lets you test a guess, and can lay a real star field on the screen.",
    },
    {
      title: "Lab · Desk",
      body: "Runs a chain of nearby skies and exports a file. The disk class is written here too.",
    },
    {
      title: "Log",
      body: "Skies you birth are kept here. A star marks one you want to hold. The log is cleared only from Settings.",
    },
    {
      title: "Nearby",
      body: "Our sky, Planetarium. A quiet G star labelled τ Cet sits by the pale blue pixel. Tap it, or type tau.",
    },
    {
      title: "Music",
      body: "The speaker starts a quiet pad. Settings → Music lets you play a file from this device.",
    },
    {
      title: "The work",
      body: "Dots under the chips are skies worth opening. Tapping one does not award points.",
    },
    {
      title: "Canon",
      body: "A quiet line under the clock follows epoch and fate — Genesis, the Psalms, Job, Isaiah. Tap the citation. Settings can hide it. Witness, not a measurement.",
    },
    {
      title: "Tide",
      body: "The fourth corridor: probes that copy themselves. The number is a time span, not a fleet. Known skies → Tide, or type vnm.",
    },
    {
      title: "Side roads",
      body: "Short keyboard codes, not levels. a51 withholds a sky. r60 is a long road. ice is a cold economy. wow is a 72-second spike. wit means look, don’t land. gt is a throat, not a door. zon changes the law for a few seconds.",
    },
    {
      title: "Games",
      body: "The gamepad beside settings opens tiles, a snake, and falling blocks. They do not change the sky. Pause holds the board. The best mark stays on this device.",
    },
    {
      title: "A copy",
      body: "The lab stays free. A Windows or Linux window is any whole dollar from $1. Open the desk, stamp a plate, write on X. Not a lock on the sky.",
    },
  ],
  scripture: {
    title: "Canon",
    kicker: "Witness",
    intro:
      "Ancient lines beside the instrument. Not a measurement, not a proof of the physics. The sky still answers in constants.",
    open: "Open canon",
    line: "Scripture under the clock",
    source: "Read the passage",
    hint: "The line follows cosmic time and fate. English is KJV; Russian and Belarusian follow the Synodal sense. Links open Bible Gateway.",
  },
  labPaneHint: {
    constants: "Sculpt is open. Six sliders first, the reading below. Grey marks are our universe.",
    hunt: "Hunt throws random skies. Almost all are empty. Put a find on the screen.",
    life: "A possible path for a mind on this sky. Spectra if you want to look.",
    laws: "A formula is fitted when you open this. Then a guess, then a real star field.",
    desk: "A chain of nearby skies starts here. Then export and the disk class.",
  },
  shortcutsTitle: "Keys",
  shortcutsBody: "B birth · S survey · R refine · E evolve · [ ] time · Space look · tau · 1 sky · 2 lab · 3 log · Esc close",
  astroTitle: "Astrophysics (homology)",
  astroHint:
    "Scaled from the constants. For our sky: Planck H₀, 13.8 Gyr, a Milky-Way disk. The clock's Now is today: a=1, T=2.725 K.",
  astroHubble: "Hubble analog",
  astroAge: "Age analog",
  astroGalaxy: "Disk radius",
  astroSfr: "Star formation",
  astroRho: "Critical density",
  astroCurvature: "Curvature analog Ωk",
  astroFlat: "flat",
  presetSilicon: "Silicon corridor",
  presetDesert: "Desert epoch",
  presetEternal: "Dyson corridor",
  presetSwarm: "Tide corridor",
  presetHighway: "The long road",
  presetBelt: "Ice belt",
  presetCluster: "Cluster elliptical",
  presetDwarf: "Dwarf irregular",
  replayIntro: "Replay introduction",
  clearLog: "Clear log",
  clearLogConfirm: "Tap again to clear",
  aboutTitle: "About",
  aboutBody: "It opens on the Solar System, not to scale. A tap writes one true thing about that world. Galaxy, lens, collision, and three bodies are the other skies. This is not a telescope photograph.",
  studioHonesty:
    "The lab is free. A packed copy is one dollar if you want it sent. The code is not locked. Corridors are envelopes, not a census.",
  studioFreeTitle: "The lab stays free",
  studioFreeBody: "Sculpt, survey, export FITS and VOTable, run MCMC. No ads. No accounts. No subscription. Your journal stays on this device.",
  studioKeepTitle: "Keep a copy",
  studioKeepBody: "Install the free lab here. A Windows or Linux copy is one-time, any whole dollar from $1, as that many USDT on BNB Smart Chain or Bitcoin — a window, no browser, offline, after you stamp a plate and write on X. An App Store price, if listed, is a dollar tier from $1 and is not this desk. macOS later. Not a lock on the sky. The build is unsigned; SmartScreen may warn.",
  studioSupportTitle: "A copy you can take",
  studioSupportBody: "From $1, any whole dollar, as USDT (BEP20) or the same in Bitcoin. Windows and Linux after the plate. An App Store listing, if there is one, starts at $1 and pays through Apple. macOS later. Classrooms and planetariums write for a license. The lab on the web stays free. No ads. No subscription.",
  studioFollowCta: "Notes from the author on X",
  studioPublicCta: "Open the public lab",
  studioLabRepoCta: "Lab repository (build only)",
  studioSourceCta: "Source. MIT.",
  studioEnterCta: "Enter the laboratory",
  studioReserveCta: "Order a copy · from $1",
  studioOrderText: "Hello. Paid from $1 in USDT BEP20 (or BTC) for a Genesis Engine desktop copy. Sending the tx.",
  payWarn: "Only BEP20 for USDT, Native Segwit for Bitcoin. Any other network burns the transfer.",
  payAfter: "After you send, stamp a plate, then write on X. That is how the copy finds you.",
  payCopy: "Copy address",
  keep: {
    title: "Keep the instrument",
    kicker: "Desktop copy",
    lead: "The laboratory in the browser stays free. A Windows or Linux window, offline, is usually $15 once. One dollar is still enough. The archive comes back on X after the plate.",
    includedTitle: "What you take",
    included:
      "Windows or Linux. Offline. The same laboratory. The build is unsigned; SmartScreen may warn. macOS later.",
    notTitle: "What you do not buy",
    notBody: "Not the physics. Not a census. Not a lock on the web lab. Not a subscription.",
    stepsTitle: "Three steps",
    step1: "Choose a whole dollar from $1. Send that many USDT on BEP20, or the same value in Bitcoin on Native Segwit.",
    step2: "Paste the transaction. This device writes a plate — your copy of the settlement, not a lock.",
    step3: "Write on X with the plate and which window you want — Windows or Linux. The author writes back with the zip. Not a store. Not instant.",
    amount: "one-time, from $1",
    dollarsLabel: "Dollars",
    dollarsHint: "Any whole dollar from $1. Sent as that many USDT, or the same value in Bitcoin.",
    storeTitle: "App Store",
    storeBody:
      "If this copy is listed on the App Store, the price is a dollar tier from $1. Apple pays that. This desk is not that checkout.",
    storeOnly:
      "This build does not take crypto or a link out to pay. A store price starts at $1 and is paid there. The public lab stays free.",
    txLabel: "Transaction",
    txPlaceholder: "0x… or 64-character txid",
    mintCta: "Make the plate",
    plateLabel: "Plate",
    receiptHint: "Keep this. Send it with the tx. The author writes back on X with the window. The lab on the web stays open without it.",
    writeCta: "Write on X with the plate",
    roomTitle: "A room, a class, a hall",
    roomBody:
      "A school or a planetarium can open the free laboratory in the browser today. A packed copy for the computer in that room is 40 dollars once: one window, offline. Copy the letter and write the seats and the system, Windows or Linux.",
    roomCta: "Write for a room license",
    roomCopy: "Copy the letter",
    roomCopied: "Letter copied",
    roomLetter:
      "Hello.\n\nGenesis Engine is a free cosmological laboratory in the browser:\nhttps://yanusiowot-source.github.io/genesis-lab/\n\nA lesson can use that. No ads. No subscription.\n\nIf the hall needs a copy on its computer, without the network: one window for this room, 40 dollars once. Seats in the room: ___. System: Windows or Linux.\nThis is not a store and not instant. The author answers and sends the archive.\n\nYan Yaroshevich\nhttps://x.com/yanusio\n",
    roomOrderText:
      "Hello. Room license for Genesis Engine, 40 USD once. Seats in the room:",
    saveCta: "Save the plate",
    invalidTx: "That does not look like a transaction.",
    openCta: "Keep a copy · from $1",
    orderText:
      "Hello. Paid {amount} USD as USDT BEP20 (or BTC) for a Genesis Engine desktop copy. Plate {plate}. Tx {tx}. Need Windows / Linux:",
  },
  sourceCode: "© 2026 Ян Ярошевич. MIT.",
  version: `Version ${APP_VERSION_SHORT}`,
  eggs: {
    answer: "The catalog of this sky contains 42.",
    whale: "A whale is drifting in the last ice. Jump the clock to End to see it.",
    panic: "Don’t Panic.",
    towel: "A towel is the most useful thing in the universe. It is not in the model.",
    sand: "On a wet world, silicon chemistry turns to sand.",
    god: "Unbounded thought is allowed here. Becoming a god is not.",
    andromeda: "Two galaxies collide. For our sky, Andromeda is still billions of years away.",
    nothing: "Every lever is on the floor. Nothing can form.",
    overcooked: "Every lever is at the ceiling. That is not how you cook a universe.",
    light: "Let there be light. Then the clock ends.",
    voyager: "You spun a full turn. A golden record, if anyone is still listening.",
    thought: "Deep Thought. The answer was 42. This is that sky.",
    dot: "A pale blue pixel. That’s us — if these constants are our universe.",
    tau: "Tau Ceti is twelve light-years out — a quiet G star with dusty worlds. Nobody has answered. Vysotsky’s song is a homology, not a census: if anyone lives there, they may not share our alphabet, our humour, or our way of becoming more.",
    tide: "A self-replicating wave is allowed by the clock. Hart and Tipler, not a franchise. Fermi’s silence is still the data.",
    fiftyone: "The plate is classified. The constants are not.",
    highway: "One road, two lanes, no towns for a Hubble time. Keep the towel.",
    zone: "The only law on this sky is the one just set.",
    ice: "The ice is the only mass that still moves. A belt, not a census — and not a series.",
    wow: "A narrowband spike, seventy-two seconds, at the hydrogen line. Big Ear, 1977. Homology, not a telegram.",
    witness: "The work is to look. Not to land. Not to answer for them.",
    throat: "A traversable throat is allowed by the metric — Morris and Thorne, 1988. Geometry, not a door.",
  },
  thisIsOurs: "These constants match our universe — ΛCDM, as we measure it.",
  compareTitle: "Versus our universe",
  versusHome: "Versus home",
  versusYounger: "Younger than home by",
  versusOlder: "Older than home by",
  oursBadge: "ours",
  star: "Star this sky",
  unstar: "Remove star",
  remove: "Remove from log",
  filterAll: "All",
  filterViable: "Viable",
  filterStarred: "Starred",
  carbon: "Carbon",
  silicon: "Silicon",
  siliconTitle: "Silicon biochemistry",
  siliconHint:
    "Speculative astrobiology, not a neural net. Silicon chains hate water and oxygen; they need heat, pressure, and a reducing solvent. Our universe scores near zero here — that is expected.",
  siliconNote: {
    impossible: "No foothold. Too cold, too wet, or nowhere to stand.",
    marginal: "A thin window. Chemistry might start. Minds are still a stretch.",
    viable: "Heat and pressure prefer silicon here. Intelligence is not forbidden.",
    favored: "Hostile to cells as we know them. Kind to something hotter.",
  },
  siliconFactors: {
    heat: "Heat",
    pressure: "Pressure",
    solvent: "Reducing solvent",
    timescale: "Reaction clock",
  },
  siliconOpen: "Open silicon dossier",
  siliconWhy: "Why silicon is hard",
  siliconGuess: "A guess, not a measurement",
  siliconCyborg:
    "A cyborg is allowed: a machine on the outside, with heredity written on a silicon chain instead of carbon DNA. Nobody has held that chain. In water, silicon becomes sand, so the guess only lives in heat and without free oxygen. The story does not raise this sky's number.",
  siliconBenchTitle: "The bench",
  siliconBenchDoor:
    "This is not a measurement, and it is not this sky. The boards, the wire, and the box sit on their own sheet. They do not raise the silicon number.",
  siliconBenchOpen: "Open the bench",
  siliconBenchTale:
    "The cyborg in the guess is a machine outside and a record nobody has. A cyberdeck is the opposite: a machine you can hold. The tale stays a tale. The bench below is real.",
  siliconBenchOhm:
    "Current only flows around a closed path. Voltage pushes, current flows, resistance holds it back. Ohm's law: voltage equals current times resistance. The first parts are a wire, a resistor, a light, and a button. Not a box.",
  siliconBenchRadio:
    "A radio wave is a changing field. To send, you change the current in an antenna. To hear, you amplify the tiny current the antenna gives you. A beginner's first radio is a board on your own network, in the room, a few meters. Not a transmitter into the sky, and not a jammer.",
  siliconBenchSteps: [
    "Arduino. A small board that runs one text you wrote. First project: a light on for one second, off for one second.",
    "ESP32. The same blink, and the board already has Wi-Fi. First radio project: the board says “I am here” on your own network.",
    "Raspberry Pi. A small computer with a screen and Linux. First project: it turns on, you see a desk, and a light blinks from a pin.",
    "A cyberdeck. A Pi, a battery, a screen, and a keyboard in one box you can carry. Build it after the three steps above, not instead of them.",
  ],
  siliconBenchPaste: "Three first texts. Paste each one whole.",
  siliconBenchCaps: ["Arduino", "ESP32", "Raspberry Pi"],
  siliconBenchCode: [
    "void setup() {\n  pinMode(LED_BUILTIN, OUTPUT);\n}\n\nvoid loop() {\n  digitalWrite(LED_BUILTIN, HIGH);\n  delay(1000);\n  digitalWrite(LED_BUILTIN, LOW);\n  delay(1000);\n}",
    "#include <WiFi.h>\n\nvoid setup() {\n  WiFi.softAP(\"ya-zdes\");\n}\n\nvoid loop() {\n}",
    "from gpiozero import LED\nfrom time import sleep\n\nled = LED(17)\n\nwhile True:\n    led.on()\n    sleep(1)\n    led.off()\n    sleep(1)",
  ],
  siliconBenchNotes: [
    "The light on the board. An outside light needs a resistor of about 220 ohms in series. Straight across burns it.",
    "A phone will see a network named ya-zdes, with no password. That is the room, not the sky. Turn the board off when you have looked.",
    "Pin 17, the light, and about 220 ohms to ground. Without the resistor you can burn the pin.",
  ],
  siliconBenchWhere: [
    "Arduino IDE: File → New, erase the empty text, paste this, press the upload arrow.",
    "The same Arduino IDE, with an ESP32 board chosen. Paste and upload. The phone looks for a network named ya-zdes.",
    "On the Pi, save it as blink.py. In the terminal: python3 blink.py. Stop with Ctrl+C.",
  ],
  siliconBenchCopy: "Copy",
  siliconBenchCopied: "Copied",
  siliconDeckTitle: "The box",
  siliconDeckSteps: [
    "The light blinks on the bench first. Do not build the box until it does.",
    "A screen on the Pi, one that already shows the desk. A keyboard. A battery that feeds the Pi, not the wall.",
    "All of that in one box you can open and carry. The lid must not pinch the wires.",
    "This is still not a cyborg. There is no silicon record. There is a machine in your hands.",
  ],
  siliconBenchLaw: "The lab sells nothing. A blinking light does not raise the silicon number.",
  siliconFacts: [
    "Si–Si bonds are weaker than C–C (~226 vs ~346 kJ/mol). Chains fall apart unless the world is hot enough for continuous repair.",
    "Silanes hydrolyze in water. On a wet oxygen world, silicon locks as SiO₂ — sand, quartz, glass. That is a thermodynamic grave.",
    "Silicon atoms are larger and barely form double bonds. If information-rich chemistry exists, it wants a reducing, high-pressure solvent — not oceans.",
  ],
  siliconThisSky: "This sky",
  siliconStarT: "Stellar T analog",
  siliconSurfaceG: "Surface g analog",
  siliconOxygen: "Oxygen sink",
  siliconClock: "Reaction clock",
  siliconSolvent: "Likely solvent",
  solventLabel: {
    none: "No medium",
    water: "Water — hostile to silanes",
    reducing: "Reducing fluid",
    molten: "Molten silicates / hot acid",
  },
  siliconFactorHint: {
    heat: "Higher G makes hotter, shorter-lived stars. Silicon needs that heat; carbon burns out in it.",
    pressure: "Surface gravity and density decide whether an exotic solvent stays condensed.",
    solvent: "Distance from the quiet water corridor. Oxygen-rich G ≈ 1 worlds poison silanes.",
    timescale: "Hot chemistry is fast. A few Gyr can suffice; a stellar flash cannot.",
  },
  siliconBlockers: "What vetoes this sky",
  siliconBlocker: {
    heat: "Too cool — Si–Si repair cannot keep up.",
    pressure: "Too little pressure for a dense, reducing solvent.",
    solvent: "The solvent is water-like, or the reducing seeds are wrong.",
    timescale: "Stars die before even fast chemistry can organize.",
    structure: "No galaxies, no surfaces, nowhere to put a chemistry.",
    collapse: "Recollapse comes before a biochemistry can settle.",
    rip: "Acceleration tears overdensities apart.",
  },
  siliconNoVeto: "No hard veto. What remains is chemistry we have not seen — this number is an envelope, not a census of minds.",
  siliconVsCarbon: "Versus carbon on this sky",
  eternal: "Eternity",
  eternalTitle: "Dyson’s loophole",
  eternalHint:
    "Not magic immortality. Freeman Dyson (1979) showed a civilization with finite energy can think infinitely long if the universe has no event horizon and cools without bound. Krauss & Starkman (2000) closed that door wherever ΩΛ is positive — including here.",
  eternalNote: {
    closed: "A de Sitter horizon, a crunch, or missing remnants shut the infinite future. Subjective time is finite.",
    glimpse: "Remnants could compute for a long while. A horizon or a recollapse still cuts the series short.",
    open: "Λ is near zero and the future is not recollapsing. Dyson’s loophole is not forbidden. Proton decay is still an open question.",
    dyson: "Peak of the envelope: long-lived remnants, no horizon, no crunch. Unbounded subjective time is allowed — not proven.",
  },
  eternalFactors: {
    horizon: "Horizon",
    remnants: "Remnants",
    longevity: "Longevity",
    future: "Future",
  },
  eternalOpen: "Open eternity dossier",
  eternalWhy: "Why ‘forever’ is hard",
  eternalFacts: [
    "Dyson 1979: in an open, Λ=0 universe that cools forever, a finite energy budget can buy infinite subjective computation by thinking ever more slowly.",
    "Krauss & Starkman 2000: a positive cosmological constant lights a de Sitter horizon. Finite entropy, constant temperature — the loophole closes. Our ΩΛ ≈ 0.69 is a veto.",
    "Even with Λ=0, proton decay (if it exists) and Hawking evaporation of black holes would still end baryonic and black-hole computers. This score is an envelope, not a promise of gods.",
  ],
  eternalThisSky: "This sky",
  eternalLambda: "ΩΛ analog",
  eternalRemnants: "Remnant structure",
  eternalClock: "Stellar clock",
  eternalSubjective: "Subjective time",
  subjectiveLabel: {
    finite: "Finite — a horizon or a crunch",
    unbounded: "Unbounded — if particle physics cooperates",
  },
  eternalFactorHint: {
    horizon: "Gauss around ΩΛ ≈ 0. A de Sitter horizon is a hard no for infinite thought.",
    remnants: "Galaxies had to form so white dwarfs, neutron stars and black holes remain.",
    longevity: "Stars must live long enough to leave a dense remnant population.",
    future: "No Big Crunch, no Big Rip. The series of moments has to actually continue.",
  },
  eternalBlockers: "What vetoes this sky",
  eternalBlocker: {
    horizon: "de Sitter horizon — Krauss–Starkman. Positive Λ forbids infinite computation.",
    crunch: "Recollapse. The future ends in fire, not in a cooling bath.",
    rip: "Runaway expansion shreds remnants before they can think slowly.",
    remnants: "Too little structure. No stars, no white dwarfs, no computers.",
    flash: "Stars burn out too fast to seed a remnant era.",
    vacuum: "A noisy vacuum is a stand-in for faster decay and instability.",
  },
  eternalNoVeto:
    "No cosmological veto. What remains is particle physics we have not settled — proton decay, Hawking radiation. This number is an envelope, not immortality.",
  eternalVsLife: "Versus carbon and silicon",
  eternalCaveat:
    "Allowed is not inevitable. A mind that lives forever is a loophole in cosmology, still hostage to unknown particle physics.",
  swarm: "Tide",
  swarmTitle: "Von Neumann envelope",
  swarmHint:
    "Not a television swarm. If a mind can build one self-replicating probe, Hart (1975) and Tipler (1980) argued a galaxy-crossing wave is a clock, not a miracle. Fermi’s silence is the observation. This number is permission, not a detection.",
  swarmNote: {
    silent: "No hop. No metals, no host, or the sky rips first.",
    seed: "A launch is not forbidden. The disk is not eaten. Fermi still holds.",
    bloom: "Replication and crossing times fit the stellar clock. A wave could run.",
    tide: "Peak of the envelope. A self-replicating ecology is allowed — not observed.",
  },
  swarmFactors: {
    host: "Host mind",
    metals: "Metals",
    reach: "Reach",
    clock: "Hop clock",
  },
  swarmOpen: "Open tide dossier",
  swarmWhy: "Why the galaxy is not grey",
  swarmFacts: [
    "Hart 1975: a technological species with modest probes fills the Milky Way in a few million years — far shorter than the stellar clock.",
    "Tipler 1980: a self-replicating spacecraft is a von Neumann machine. If physics allows one, physics allows a tide.",
    "Fermi’s question remains the data: we do not see the tide. The envelope says whether a sky could host one, not that it has.",
  ],
  swarmThisSky: "This sky",
  swarmHops: "Hop analog",
  swarmCrossing: "Crossing analog",
  swarmMetal: "Metal index",
  swarmHost: "Host envelope",
  swarmFactorHint: {
    host: "Someone has to build the first machine. Carbon or silicon both count. No mind, no seed.",
    metals: "Probes eat structure. Generations of stars and a dense disk seed the feedstock.",
    reach: "Slow Hubble flow and a milder Λ keep disks in range. Our H₀ and ΩΛ stretch the hop.",
    clock: "The stellar era has to outlast a crossing. A flash sky never launches.",
  },
  swarmBlockers: "What vetoes this sky",
  swarmBlocker: {
    host: "No mind corridor. Nothing to assemble the first probe.",
    metals: "Too little structure or too few stellar generations. No feedstock.",
    reach: "Expansion or dark energy puts the next disk out of range.",
    clock: "Stars die before a hop completes.",
    fog: "No galaxies. Nowhere to hop.",
    crunch: "Recollapse comes before the wave.",
    rip: "Acceleration shreds the route.",
  },
  swarmNoVeto: "No cosmological veto. What remains is engineering we have not seen — and Fermi’s empty sky.",
  swarmCaveat:
    "A tide is a loophole of clocks and metals. It is not a census of machines, and it is not a show.",
  refine: "Nudge numbers",
  more: "More skies",
  closePanel: "Close",
  foldCorridors: "Life corridors",
  foldObs: "Observatory",
  foldSculpt: "Sculpt the constants",
  labCue: "Read this sky in Lab.",
  skies: "Known skies",
  appearance: "Appearance",
  contrast: "High contrast",
  textSize: "Text size",
  textSizeSm: "Small",
  textSizeMd: "Default",
  textSizeLg: "Large",
  obs: {
    modesLabel: "Sky mode",
    modes: {
      galaxy: "Galaxy",
      planetarium: "Inside",
      lensing: "Halo",
      collision: "Collide",
      three: "3 bodies",
    },
    modeHint: {
      galaxy: "Look at the whole disk from outside.",
      planetarium: "Stand on a world inside the disk and drag the sky.",
      lensing: "Background sources shear into arcs around the Einstein radius. A Bartelmann NFW halo homology, not a ray tracer. Multiplicity and parity are the map's discrete invariants — not the topology of space.",
      collision: "Stars beyond the tidal radius become tails. Not GADGET. Mass ratio sets the remnant.",
      three: "Three equal masses, Newton's law. The bright ring holds. Shift the middle one by a hair and the line becomes a forest. There is no general formula. This is not the model's sky.",
    },
    solarLine: "Not to scale. The spark is its year, one speed-up for all. Tap a planet.",
    evolve: "Play cosmic time",
    evolving: "Pause cosmic time",
    now: "now",
    collide: "Collide galaxies",
    clock: "Cosmic time",
    time: "Time",
    epochs: {
      inflation: "Spark",
      recombination: "First glow",
      darkAges: "Dark ages",
      reionization: "Dawn",
      stellar: "Stars",
      degeneracy: "Fading",
      blackHoles: "Black holes",
      heatDeath: "Last heat",
    },
    jumps: {
      inflation: "Spark",
      reionization: "Dawn",
      stellar: "Stars",
      heatDeath: "End",
    },
    epochHint: {
      inflation:
        "A burst of expansion. The sky is a hot fog; no atoms, no galaxies, no night.",
      recombination:
        "Electrons lock to nuclei. The sky is the last-scattering wall. Cells are enlarged so ℓ₁ is visible.",
      darkAges:
        "Neutral hydrogen. The wall has cooled. Same acoustic cells, now absorption. 21 cm is a radio line — not a colour.",
      reionization:
        "The first stars burn H II holes in the fog. Light returns to the cosmos.",
      stellar:
        "Galaxies assembled. Stars live, die, and seed metals. This is the era that can host chemistry.",
      degeneracy:
        "The last bright stars swell and fade. White dwarfs and cooling remnants inherit the sky.",
      blackHoles:
        "Starlight is gone. Only accretion glows and Hawking-quiet holes remain.",
      heatDeath:
        "Expansion wins. Photons redshift into nothing. No structure left to name.",
    },
    hubbleTitle: "Hubble types",
    hubbleHint:
      "Field galaxies are mostly spirals (~60%). Dense clusters quench disks into ellipticals. This mix follows that morphology–density relation.",
    hubbleField: "Expected mix in this environment",
    thisType: "This galaxy",
    env: "Environment",
    envLabel: { field: "Field", group: "Group", cluster: "Cluster" },
    dm: "Dark matter share",
    baryons: "Baryons",
    dmHint:
      "Share of the unseen mass. Ordinary matter is a thin coat laid down early. The rest is the halo. Not a particle you can name. In halo mode the arcs sit on the Einstein radius. That is the detection.",
    rotationCurve: "Rotation curve",
    rotationHint:
      "The stars you can see would slow down farther out. A halo keeps the outer disk spinning. Same shape as Rubin's curves, not a fit to the SPARC catalog.",
    rotationBaryon: "Baryons only",
    rotationHalo: "This sky",
    rotationR: "radius →",
    rotationV: "km/s",
    tfTitle: "Tully–Fisher",
    tfHint: "Heavier galaxies spin faster. This sky sits on that ridge. Not the SPARC catalog, and not a MOND fit.",
    tfNiche: {
      below: "Halo-heavy",
      ridge: "Ridge",
      above: "Baryon-rich",
    },
    tfRatio: "M_b / v⁴",
    rarTitle: "g_obs vs g_bar",
    fjTitle: "Faber–Jackson",
    fjHint: "In an elliptical, brighter galaxies have faster-moving stars, if size grows with the square root of mass. Size noise puffs the points. Not SPARC.",
    fjSigma: "σ",
    fjRatio: "L / σ⁴",
    fpTitle: "Fundamental plane",
    fpHint: "Mass per light is high in dwarfs and giants, and low in galaxies like ours. That bend is the whole galaxy, not the stars alone.",
    fpNiche: {
      tight: "On plane",
      tilted: "Tilted",
      off: "Off plane",
    },
    fpRe: "Re",
    fpIe: "Ie",
    fpResidual: "Re / plane",
    fpMl: "Υ",
    fpMlBranch: {
      dwarf: "Dwarf",
      valley: "Valley",
      giant: "Giant",
    },
    fpSersic: "n",
    fpMass: "mass →",
    imfTitle: "IMF",
    imfHint: "The mix of star masses (IMF) sets how much gas comes back, how many metals, and how hard the explosions stir the halo. More heavy stars return gas and stir the dark mass. More light stars lock the mass in. This is not a model of chemistry.",
    imfNiche: {
      top: "Mostly heavy stars",
      chabrier: "Usual mix",
      salpeter: "Ordinary stars",
      bottom: "Mostly light stars",
    },
    imfSlope: "x",
    imfStar: "Υ*",
    imfMean: "mean mass",
    imfSn: "m>8",
    imfR: "gas back",
    imfY: "y",
    massTitle: "Stellar mass",
    massHint: "Light gives a mass only if you assume a usual mix of stars, Chabrier. Motions give the mass inside the radius that holds half the light. The lens gives the mass inside the Einstein radius. Those are three different numbers.",
    massNiche: {
      agree: "Agree",
      imf: "IMF bias",
      halo: "Halo in the well",
      split: "Split",
    },
    massPhot: "M_phot",
    massVirial: "M_vir",
    massLens: "M_lens",
    bhTitle: "SMBH",
    bhHint: "The jet is a funnel thousands of light-years long. The streams and the spin live at the edge of the hole. This is not a HARM run and not an EHT image.",
    bhNiche: {
      quiet: "Quiet",
      maintain: "Radio mode",
      quasar: "Quasar",
      quench: "Quenched",
    },
    bhMagorrian: "M_BH / M_bulge",
    bhSoi: "r_soi / Re",
    agnMode: {
      off: "Off",
      wind: "Wind",
      jet: "Jet",
    },
    agnDrive: {
      none: "—",
      momentum: "Momentum",
      energy: "Energy",
    },
    agnLambda: "λ",
    agnHeat: "heat",
    grmhdState: {
      sane: "SANE",
      mad: "MAD",
      thin: "Thin disk",
    },
    grmhdSpin: "a*",
    grmhdEff: "ε_NT",
    grmhdBz: "P_BZ",
    grmhdBp: "P_BP",
    grmhdOmega: "Ω_F / Ω_H",
    grmhdGeom: {
      monopole: "Monopole",
      parabolic: "Parabolic",
    },
    grmhdWin: {
      bz: "Horizon",
      bp: "Disk wind",
      none: "Silent",
    },
    grmhdSpinE: "E_spin",
    grmhdEta: "η_BZ",
    grmhdBeta: "β",
    grmhdIsco: "r_ISCO",
    grmhdRam: "P_B / P_ram",
    fluxAdv: "t_diff / t_adv",
    fluxNiche: {
      diffuse: "Slips",
      advect: "Dragged in",
      expel: "Expelled",
    },
    madSigma: "σ",
    madFill: "streams r_g",
    madFlicker: "flicker",
    madAdaf: "ADAF",
    madFr: {
      none: "—",
      fri: "FR I",
      frii: "FR II",
    },
    haloTitle: "Halo analysis",
    haloHint:
      "Four shapes for the unseen mass. Einasto is the smooth pile. NFW is the one the lens uses. Burkert is a core drawn from galaxies, not from a simulation. coreNFW is a dwarf whose center was heated. This is not a live swarm of particles.",
    haloNiche: {
      keplerian: "Keplerian",
      partial: "Partial",
      held: "Held",
      heavy: "Heavy",
    },
    haloNicheHint: {
      keplerian: "Outer stars follow the visible mass. The halo is too thin to hold the disk.",
      partial: "Some extra speed at large radius. Not yet a Rubin curve.",
      held: "The outer disk is too fast for baryons. This is the detection.",
      heavy: "Almost all the matter is unseen. The disk sits in a deep well.",
    },
    haloFactor: {
      share: "Dark-matter share",
      rotation: "Outer-disk support",
      lens: "Einstein radius",
      clustering: "Clustering",
    },
    haloOuter: "Outer disk",
    haloBaryonV: "Baryons only",
    haloTheta: "θE",
    haloC: "c",
    haloRs: "rs",
    haloContract: "Contraction",
    haloCore: "rc",
    haloKappa: "⟨κ⟩",
    haloKs: "κs",
    haloEinasto: "α",
    haloModel: {
      einasto: "Einasto",
      nfw: "NFW",
      burkert: "Burkert",
      corenfw: "coreNFW",
      isothermal: "Isothermal",
    },
    haloCompare: "ρ(r)/ρ(rs)",
    haloOffChart: "This sky's law is not on the density plot.",
    cmb: "CMB",
    acousticTitle: "Acoustic peaks",
    acousticHint:
      "Sound in the early fog, frozen when the fog cleared. Odd peaks grow when there is more ordinary matter. The third peak feels the unseen mass. The cells on the wall are drawn larger than the sky. The number under the first peak says which wave it is.",
    acousticEll: "ℓ₁",
    acousticEll3: "ℓ₃",
    acousticOddEven: "Odd / even",
    acousticLoad: "Baryon load",
    twentyOne: "21 cm",
    hii: "H II",
    diskTitle: "Disk hydrodynamics",
    diskHint: "How easily the disk breaks into clumps, from the center out. The core is softened so the middle does not spike. This is not a flowing-gas simulation. The long bars count clumps that stay together past one size. They are not holes in spacetime.",
    diskQ: "Q",
    diskPitch: "Pitch",
    diskShear: "Shear",
    diskKappa: "κ",
    diskMesh: "Mesh",
    diskQ1: "Q = 1",
    diskPlummer: "a",
    diskH0: "H0",
    diskNiche: {
      rigid: "Rigid",
      hot: "Hot",
      marginal: "Marginal",
      fragmenting: "Fragmenting",
    },
    diskNicheHint: {
      rigid: "No arms. This is a ball of stars, not a spinning disk.",
      hot: "Q is high. The gas is too hot for arms.",
      marginal: "The arms hold. The disk is not tearing.",
      fragmenting: "Q is under 1. The disk is tearing into clumps.",
    },
    acousticNiche: {
      silent: "Silent",
      damped: "Damped",
      clear: "Clear",
      loaded: "Loaded",
    },
    acousticNicheHint: {
      silent: "No last-scattering contrast. The wall never rang.",
      damped: "Silk damping washes the ladder. High-ℓ peaks die.",
      clear: "A voiced ladder. First peak near ℓ 220 is our sky's scale.",
      loaded: "Baryons weight the odd compressions. Even peaks sit low.",
    },
    hrTitle: "Stellar population",
    hrHint:
      "Hertzsprung–Russell analog: temperature against luminosity. Massive stars race off the main sequence; remnants collect at the dim end.",
    hrEmpty: "Stars have not ignited yet in this epoch.",
    hrT: "← hotter",
    hrL: "brighter →",
    censusMs: "Main sequence",
    censusGiant: "Giants",
    censusRemnant: "Remnants",
    worldsTitle: "One planetary system",
    worldsHint:
      "Kepler ellipses about one star drawn from this sky's mass function, not a star painted on the disk. A planet's period is √(a³/M★); its mass does not enter. Gravity is Newton's pull at this epoch, G = 4π². An overlap merges the bodies and recircularizes them at the center of mass; crossing ellipses are not a merger until the bodies meet. A moon's period uses the planet's mass, stays inside 0.4 of the Hill sphere at pericenter, and stays outside the star. A ring, only on a bound world of at least 20 Earth masses, sits between 1.4 and 2.4 sketch radii — not a Cassini map. A world whose pericenter lies on or inside the photosphere is swallowed and loses both. The watch is velocity Verlet with a one-hour step, a few days at most, planets only. Moons are not stepped. It does not run to the age of the star. The life corridor does not change.",
    worldsEmpty: "No star in this draw has ignited yet.",
    worldsHost: "Host",
    worldsAu: "AU",
    worldsYr: "yr",
    worldsDay: "d",
    worldsBound: "Bound",
    worldsSwallowed: "Swallowed",
    worldsPhase: "true anomaly",
    worldsRing: "Ring",
    worldsMoon: "Moon",
    worldsPull: "pull",
    worldsHour: "h",
    worldsImpacts: "impacts",
    worldsEncounter: { clear: "Clear", crossing: "Crossing", impact: "Merged" },
    worldsStage: {
      unborn: "Unborn",
      mainSequence: "Main sequence",
      giant: "Giant",
      supernova: "Supernova",
      whiteDwarf: "White dwarf",
      neutronStar: "Neutron star",
      blackHole: "Black hole",
    },
  },
  labPanes: { constants: "Const", hunt: "Hunt", life: "Life", laws: "Laws", desk: "Desk" },
  research: {
    title: "Expedition",
    hint: "The expedition compares this sky with a pile of random ones. That pile is the prior: wild draws plus all four corridors. The theorist looks for a tighter fit. The analyst changes one constant at a time and watches how far the score moves. Not a trained net.",
    run: "Run expedition",
    running: "Counting the prior…",
    target: {
      carbon: "Carbon",
      silicon: "Silicon",
      eternal: "Eternity",
      swarm: "Tide",
      overall: "Either",
      diversity: "Both",
    },
    targetHint: {
      carbon: "Search the quiet water corridor.",
      silicon: "Search the hot, reducing corridor.",
      eternal: "Search the near-zero-Λ Dyson loophole.",
      swarm: "Search the von Neumann corridor — a self-replicating reach, not a fifth chemistry.",
      overall: "Take the better of carbon, silicon, eternity, or the tide.",
      diversity: "Rare skies where both chemistries are open.",
    },
    sample: "Random skies",
    viableC: "Carbon-viable",
    viableSi: "Silicon-viable",
    viableEt: "Dyson-open",
    viableSw: "Tide-open",
    corr: "C–Si correlation",
    percentile: "Where this sky sits among them",
    importance: "Which constant moves the pile",
    importanceHint:
      "Shuffle one constant through the random skies. The score that jumps is the lever.",
    local: "Which constant moves this sky",
    fates: "Which fates came up",
    observer: "Observer",
    theorist: "Theorist",
    apply: "Load this sky",
    empty: "Run the expedition. It throws many random skies, the prior. Most are dead. That is the measurement.",
    failed: "The expedition did not finish. Run it again.",
    insightsTitle: "Analyst",
    insights: {
      rareViable:
        "Habitable draws are a minority of the prior. Most random constants never open a chemistry.",
      gravityDominatesCarbon:
        "Gravity is the strongest lever on carbon. Stellar lifetime falls steeply with G.",
      gravityDominatesSilicon:
        "Gravity is the strongest lever on silicon. The corridor wants heat without a stellar flash.",
      disjointCorridors:
        "Carbon and silicon anti-correlate in this sample. The two chemistries barely share a sky.",
      expansionKills:
        "Expansion is a veto. Fast Hubble flow tears overdensities apart before galaxies assemble.",
      noiseSeeds:
        "Quantum noise is doing real work. Too little and the field stays fog; too much and disks shred.",
      matterCrunch:
        "Matter density is a hinge: too thin and nothing collapses; too thick and the cosmos recollapses.",
      thisSkyHigh:
        "This sky sits in the high tail of the random pile for the chosen target. Worth starring.",
      thisSkyLow:
        "This sky is ordinary or worse than most of the random pile. Refine, or hunt.",
      theoristImproved:
        "Theorist climbed past the Observer’s best draw. Hill-climbing found a tighter corridor.",
      darkEnergyDominatesEternal:
        "Dark energy is the hinge of eternity. A de Sitter horizon (ΩΛ ≳ 0) is the Krauss–Starkman veto.",
      eternalRare:
        "Dyson-open draws are scarce. Most random constants light a horizon, crunch, or leave no remnants.",
      tideRare:
        "Tide-open draws are scarce. Most random constants stall the host or stretch disks too far for a self-replicating reach.",
    },
  },
  civ: {
    title: "Intelligence window",
    hint: "Where a path from chemistry to a mind can close on this sky. Not a count of minds.",
    path: "Chemistry path",
    pathLabel: {
      carbon: "Carbon–water",
      silicon: "Silicon (speculative)",
      eternal: "Dyson remnant",
      none: "No foothold",
    },
    intelligence: "Chance of a mind",
    carrying: "How much it could feed",
    ships: "Energy left for a road, not a fleet",
    routes: "Thin diaspora analog: a road, not a fleet",
    spend: "Carrying × stellar generations — energy a mind could spend, not a treasury and not a fleet.",
    quiet: "Nobody is shouting. Fermi’s silence is the datum — not a series.",
    collapsed: "The ecology analog collapses — recollapse, runaway, or extraction outruns growth.",
    persists:
      "Heat death does not close this window. If Λ stays near zero, remnant minds can slow without bound — Dyson, not rapture.",
    ecology: "Biosphere / minds analog",
    biosphere: "Biosphere",
    minds: "Minds",
    stages: {
      chemistry: "Chemistry",
      cells: "Cells",
      complex: "Complex life",
      minds: "Minds",
      tech: "Technology",
    },
    stageHint: {
      chemistry: "Whether a solvent and a backbone can exist at all.",
      cells: "Whether the window is long enough for a metabolism to lock in.",
      complex: "Whether generations of stars seed metals without shredding disks.",
      minds: "Whether stability and order leave room for information-rich systems.",
      tech: "Whether a mind, if it appears, has energy and time to build.",
    },
  },
  mandate: {
    title: "The work",
    hint: "An observatory thesis, not a score. The lab is free. A packed copy is one dollar.",
    next: "Next",
    sealed: "Sealed",
    openLabel: "Open",
    done: "The atlas is sealed. The sky still turns.",
    progress: "{n} of {m}",
    open: "The work",
    atlasTick: "{fate}. Atlas {n} of {m}.",
    atlasHave: "Logged",
    atlasNeed: "Still to see",
    chapters: {
      witness: {
        title: "Look",
        body: "Witness a sky. Any constants. Most stay empty.",
        hint: "Most skies stay empty.",
      },
      corridor: {
        title: "A corridor",
        body: "Habitable, teeming, or enduring. A foothold for chemistry.",
        hint: "Survey 64 if the sky is empty.",
      },
      home: {
        title: "Home",
        body: "Stand in ΛCDM. Grey ticks on the levers are our numbers.",
        hint: "Our universe.",
      },
      silicon: {
        title: "Silicon niche",
        body: "Heat and pressure, not water. A cyborg with a silicon chain instead of DNA is allowed. It is still a guess.",
        hint: "Known skies → Silicon, or Hunt.",
      },
      eternal: {
        title: "Dyson loophole",
        body: "Λ near zero. Remnant minds could slow without bound — Dyson, not rapture.",
        hint: "Known skies → Eternal.",
      },
      tide: {
        title: "Von Neumann tide",
        body: "A self-replicating wave is a clock problem. Hart, Tipler — not a franchise.",
        hint: "Known skies → Tide.",
      },
      diaspora: {
        title: "Thin diaspora",
        body: "Carrying × generations. Energy a mind could spend — not a fleet.",
        hint: "Refine a living sky.",
      },
      atlas: {
        title: "Five fates",
        body: "Void, crunch, rip, flash, fog, sterile, enduring, habitable, teeming. Log five.",
        hint: "Birth until the atlas thickens.",
      },
      chronicle: {
        title: "Field note",
        body: "Commission a chronicle. Numbers, then a sentence.",
        hint: "Lab → Const → Write field note.",
      },
      keep: {
        title: "A keeper",
        body: "Star a sky worth keeping. The log remembers.",
        hint: "The star next to the name.",
      },
      core: {
        title: "Cored halo",
        body: "Two cores, not one. Burkert is an empirical floor. coreNFW is an NFW cusp heated by stars. Not a new particle.",
        hint: "Scatter the disk or raise quantum noise.",
      },
      toomre: {
        title: "Toomre break",
        body: "Q ≲ 1. Self-gravity wins. The disk fragments into clumps.",
        hint: "Colder, heavier spiral. Hunt until the disk tears.",
      },
      peak: {
        title: "Loaded peaks",
        body: "Acoustic odd-even not our 220. Baryons load the CMB, or fog damps it.",
        hint: "Complexity up, or a noisy fog.",
      },
      engine: {
        title: "Central engine",
        body: "Quasar or quench. Magnetic pressure, not a light show.",
        hint: "An elliptical, or a feeding AGN.",
      },
      ring: {
        title: "Lens ring",
        body: "An isothermal halo (SIS) draws an Einstein ring. That is a lens, not a pattern on the disk.",
        hint: "Elliptical sky. Lensing mode is the eyepiece.",
      },
    },
    flash: {
      witness: "First light. The work begins.",
      corridor: "A corridor. Something could live.",
      home: "Home. Grey ticks, our numbers.",
      silicon: "Silicon niche. Heat, not water.",
      eternal: "Dyson loophole. Λ almost gone.",
      tide: "Von Neumann tide. A clock, not a show.",
      diaspora: "Thin diaspora analog. Not a fleet.",
      atlas: "Five fates. The atlas thickens.",
      chronicle: "A field note. The desk remembers.",
      keep: "A keeper. Starred against the void.",
      core: "Cored halo. The cusp gave way.",
      toomre: "Toomre break. The disk tears.",
      peak: "Loaded peaks. Not our ℓ 220.",
      engine: "Central engine. Quasar or quench.",
      ring: "Lens ring. An isothermal halo, not a pattern on the disk.",
    },
    cue: {
      witness: "Birth a universe.",
      corridor: "Survey 64 — hunt a foothold.",
      home: "Our universe — stand in ΛCDM.",
      silicon: "Find a silicon niche. Known skies, or Hunt.",
      eternal: "Find the Dyson loophole. Almost no dark energy.",
      tide: "Find a von Neumann tide. Closer disks, more metals.",
      diaspora: "Refine a living sky until a thin diaspora appears.",
      atlas: "Birth until five fates sit in the log.",
      chronicle: "Lab → Const. Write a field note.",
      keep: "Star a sky worth keeping.",
      core: "Find a cored halo — noisy or scattered.",
      toomre: "Hunt a fragmenting disk. Q ≲ 1.",
      peak: "Load or damp the acoustic peaks.",
      engine: "Find a quasar or a quenched elliptical.",
      ring: "An isothermal halo. Elliptical sky.",
    },
  },
  bio: {
    title: "Biosphere analog",
    hint: "Living mass on a typical habitable world, calibrated to Earth (Bar-On et al. 2018: ~550 Gt C). Homology from the constants, not a census of this galaxy.",
    world: "World analog",
    galaxy: "Disk envelope",
    galaxyHint: "Disk total = world analog × expected biospheres. Order of magnitude only — η_life is unknown.",
    development: "Potential development",
    taxaTitle: "By group",
    sortBiomass: "Biomass",
    sortSpecies: "Species",
    empty: "No chemistry. No biomass.",
    siliconNote: "Speculative Si-chain mass, not Earth taxa. Water worlds turn this to sand.",
    eternalNote: "No wet biosphere. Remnant minds are computation, not tissue.",
    earthNote: "Shares follow Earth’s living carbon: plants dominate mass; animals are a thin film.",
    closed: "closed",
    open: "open",
    taxa: {
      plants: "Plants",
      bacteria: "Bacteria",
      fungi: "Fungi",
      archaea: "Archaea",
      protists: "Protists",
      animals: "Animals",
      viruses: "Viruses",
      lattices: "Chemosynthetic lattices",
      chains: "Si-chain microbes",
      assemblers: "Assemblers",
    },
    grades: {
      prokaryotes: "Prokaryotes",
      photosynthesis: "Primary producers",
      eukaryotes: "Eukaryotes",
      multicellular: "Multicellular",
      animals: "Animals",
      minds: "Minds",
    },
  },
  citizen: {
    title: "Train your eye",
    hint: "Puzzles from this sky’s stars. Read a spectrum. Catch a transit.",
    spectrum: "Spectral class",
    spectrumAsk: "Which MK class is this continuum?",
    transit: "Transit hunt",
    transitAsk: "Is there a planetary transit in this light curve?",
    hasTransit: "Transit",
    noTransit: "No transit",
    next: "Next",
    correct: "Correct",
    wrong: "Not this class",
    score: "Eye",
    types: {
      O: "O · hot blue",
      B: "B · blue-white",
      A: "A · white",
      F: "F · yellow-white",
      G: "G · Sun-like",
      K: "K · orange",
      M: "M · cool red",
    },
  },
  report: {
    download: "Download field report",
    downloaded: "Report saved",
    failed: "Report did not save",
  },
  laws: {
    title: "Laws",
    hint: "Three jobs. Fit a formula to this sky. Test whether a threshold matters. Lay a real Pan-STARRS star field on the screen. The formula fits the scoring model. It is not new physics and not a neural net.",
    symbolic: "Recover a formula",
    symbolicHint:
      "A short formula that copies the scoring model: a few bumps, bends, and products. Not new physics. Held-out R² is the score. AIC charges for extra pieces.",
    discover: "Fit a formula",
    discovering: "Fitting the model…",
    empty: "Discover a law to see an expression for this target. The formula is a fit to the scoring model, not new physics.",
    r2Train: "R² train",
    r2Test: "R² held-out",
    aic: "AIC",
    complexity: "Nodes",
    method: "Method",
    methodDict: "Dictionary + ridge",
    methodGp: "Genetic program",
    thisSky: "This sky",
    thisSkyLaw: "Law",
    thisSkyTrue: "model",
    residual:
      "Residual is mostly the lifetime and recollapse sigmoids, which are not linear in the six raw knobs. The formula is a recovery of the scoring model, not a claim about nature.",
    bayes: "Test a hypothesis",
    bayesHint:
      "Throw many random skies and split them at the threshold you set. One rate if the cut does nothing, two if it does. The Bayes factor says whether the cut earned its keep. The bands hold 95% of the draws.",
    test: "Run test",
    testing: "Drawing the prior…",
    param: "Constant",
    dirLt: "below",
    dirGt: "above",
    threshold: "Threshold",
    pCond: "P(life | condition)",
    pNot: "P(life | not)",
    delta: "Δ",
    bf: "BF₁₀",
    logBf: "ln BF₁₀",
    ci: "95% CI",
    nCond: "In condition",
    nNot: "Outside",
    pGreater: "P(p₁ > p₀)",
    support: {
      strong: "Strong evidence the split matters",
      moderate: "Moderate evidence",
      weak: "Weak evidence",
      none: "No support for a split",
    },
    catalog: "Pan-STARRS field",
    catalogHint:
      "A real MAST cone from Pan-STARRS DR2. Quality is gri completeness and nDet, not a flag bit. Default is the M31 nucleus.",
    ra: "RA °",
    dec: "Dec °",
    radius: "Radius °",
    load: "Load cone",
    loading: "Querying MAST…",
    cached: "Cached",
    stars: "Objects",
    mag: "r mag",
    detections: "nDet",
    showSky: "Show on sky",
    hideSky: "Hide plate",
    cutout: "PS1 color stack",
    cutoutHint: "A real PS1 JPEG of this cone, fetched server-side. Not the simulated galaxy.",
    emptyCatalog: "Load a cone to see real stars. Nothing here is invented.",
    m31: "M31 nucleus",
    plate: "Pan-STARRS DR2",
    plateHint: "Real catalog, not this simulated sky.",
    dqComplete: "gri",
    dqDet: "⟨nDet⟩",
    dqNiche: {
      thin: "Thin",
      fair: "Fair",
      clean: "Clean",
    },
  },
  desk: {
    title: "Observatory desk",
    hint: "The desk runs a chain of skies near this one and draws the cloud. From here you also export a file (FITS, VOTable or slides) and read the disk class. The posterior is that cloud of accepted variants, not a new sky.",
    mcmc: "The cloud",
    mcmcHint:
      "The walk starts at this sky. A better step is kept. A worse step is sometimes kept, so the cloud is not one point. Colour and height are that score. The up axis is matter density.",
    run: "Run the chain",
    running: "Sampling the model…",
    empty: "Run a walk to see the chain in 3D. Most random constants are dead — the cloud should hug a thin corridor if this sky is informative.",
    accept: "Accept",
    ess: "ESS",
    walker: "Walker",
    walkerMh: "Metropolis",
    walkerHmc: "HMC leapfrog",
    map: "MAP",
    mean: "Mean",
    prior: "Uniform prior",
    samples: "Kept",
    loadMap: "Load MAP sky",
    axes: "X gravity · Y log L · Z matter",
    analysis: "Posterior reading",
    analysisHint:
      "Equal-tail 16–84% on this chain. Split-R̂ from two halves of one walk. Corridor mass is the share with score ≥ 0.18. The likelihood is the scoring model, not nature.",
    interval: "16–84%",
    median: "Median",
    rhat: "Split-R̂",
    rhatHint: "Near 1, the walk mixed. Above ~1.2, the cloud is still sticky.",
    tau: "τ int",
    corridorMass: "Mass in corridor",
    corridorHint: "Share of the chain with score ≥ 0.18. Envelope, not a census.",
    thisInCloud: "This sky in the cloud",
    pairing: "Strongest pairing",
    marginals: "Marginals",
    trace: "log L",
    chains: "Chains",
    chainsHint: "Step on the x-axis. A stuck walk is a flat line. Not emcee.",
    exportTitle: "Publish",
    fitsGalaxy: "FITS disk",
    fitsMcmc: "FITS chain",
    fitsCatalog: "FITS plate",
    votable: "VOTable sky",
    votableMcmc: "VOTable chain",
    votableCatalog: "VOTable plate",
    markdown: "Markdown",
    docx: "Word",
    pptx: "Slides",
    saved: "Saved",
    needCatalog: "Load a Pan-STARRS cone in Laws first.",
    needChain: "Run the chain first.",
    citizen: "Classify this sky",
    citizenHint:
      "A mini Zooniverse on this device. Look at the disk, pick a class, rate how interesting it is. Gold is the model’s own label — shown after you commit. Export matches the Zooniverse classification CSV.",
    classify: "Class",
    rating: "Interest",
    submit: "Commit classification",
    gold: "Gold",
    match: "Match",
    miss: "Disagree",
    board: "Local board",
    points: "Points",
    emptyBoard: "No classifications yet. Commit one to start the board.",
    zooniverse: "Zooniverse CSV",
    subjects: "Subjects CSV",
    local: "On this device — not a global ranking.",
    classLabel: {
      void: "Empty",
      sterile: "Sterile",
      habitable: "Habitable",
      silicon: "Silicon",
      eternal: "Eternal",
      unsure: "Unsure",
    },
  },
};


const copyCache = new Map<string, Copy>();
let ruCopy: Copy | null = null;
let ruWait: Promise<Copy> | null = null;
let beCopy: Copy | null = null;
let beWait: Promise<void> | null = null;

/** Russian is a full authored copy. Load it only when the locale is ru or be. */
export function hydrateRu(): Promise<Copy> {
  if (ruCopy) return Promise.resolve(ruCopy);
  if (!ruWait) {
    ruWait = import("./i18n-ru.ts").then(({ ru }) => {
      ruCopy = ru;
      copyCache.delete("ru");
      return ru;
    });
  }
  return ruWait;
}

/** Belarusian is built from Russian. Both stay off the first frame until asked. */
export function hydrateBe(): Promise<void> {
  if (beCopy) return Promise.resolve();
  if (!beWait) {
    beWait = hydrateRu().then((ru) =>
      import("./i18n-be.ts").then(({ makeBe }) => {
        beCopy = makeBe(ru);
        copyCache.delete("be");
      }),
    );
  }
  return beWait;
}

const PACK_LOCALES = [
  "de",
  "nl",
  "fr",
  "es",
  "pt",
  "it",
  "pl",
  "uk",
  "zh",
  "ja",
  "ar",
  "tr",
  "hi",
  "ko",
  "eo",
  "tlh",
  "hv",
] as const;

type LocaleOverlay = {
  pack: DeepPartial<Copy>;
  hud: DeepPartial<Copy>;
  settings: DeepPartial<Copy>;
};

const overlays = new Map<string, LocaleOverlay>();
const packWaits = new Map<string, Promise<void>>();

export function coreLocale(id: string): boolean {
  return id === "en" || id === "ru" || id === "be";
}

/** One authored overlay. Other locales in the same family stay unloaded. */
export function hydratePack(id: string): Promise<void> {
  const locale = canonicalLocale(id);
  if (!(PACK_LOCALES as readonly string[]).includes(locale)) return Promise.resolve();
  if (overlays.has(locale)) return Promise.resolve();
  let wait = packWaits.get(locale);
  if (!wait) {
    wait = import(`./locales/one/${locale}.ts`).then((mod) => {
      overlays.set(locale, { pack: mod.pack, hud: mod.hud, settings: mod.settings });
      copyCache.delete(locale);
    });
    packWaits.set(locale, wait);
  }
  return wait;
}

/** English stays on the first frame. ru, be, and one overlay load on demand. */
export function hydrateLocale(id: string): Promise<void> {
  const locale = canonicalLocale(id);
  if (locale === "en") return Promise.resolve();
  if (locale === "ru") return hydrateRu().then(() => undefined);
  if (locale === "be") return hydrateBe();
  return hydratePack(locale);
}

export async function hydratePacks(): Promise<void> {
  await Promise.all(PACK_LOCALES.map((id) => hydratePack(id)));
}

export function copyFor(locale: string): Copy {
  const id = canonicalLocale(locale);
  const hit = copyCache.get(id);
  if (hit) return hit;
  let out: Copy = en;
  if (id === "ru") {
    if (!ruCopy) throw new Error("ru copy is not loaded");
    out = ruCopy;
  } else if (id === "be") {
    if (!beCopy) throw new Error("be copy is not loaded");
    out = beCopy;
  } else {
    const over = overlays.get(id);
    if (over) {
      out = mergeCopy(en, over.pack);
      out = mergeCopy(out, over.hud);
      out = mergeCopy(out, over.settings);
    }
  }
  copyCache.set(id, out);
  return out;
}

export const COPY: Record<string, Copy> = {
  en,
};

export function nextLocale(locale: Locale): Locale {
  const i = AUTHORED.indexOf(locale as (typeof AUTHORED)[number]);
  const idx = i < 0 ? 0 : i;
  return AUTHORED[(idx + 1) % AUTHORED.length];
}

export function detectLocale(): Locale {
  if (typeof window === "undefined") return "en";
  try {
    const saved = localStorage.getItem("genesis-engine-locale");
    if (saved && isKnownLocale(saved)) return canonicalLocale(saved);
  } catch {
    /* ignore */
  }
  const lang = navigator.language.toLowerCase();
  const id = canonicalLocale(lang);
  if (hasPack(id) || isKnownLocale(id)) return id;
  return "en";
}

export function persistLocale(locale: Locale): void {
  try {
    localStorage.setItem("genesis-engine-locale", canonicalLocale(locale));
  } catch {
    /* ignore */
  }
}

export { autonym, bcp47, hasPack, canonicalLocale };
