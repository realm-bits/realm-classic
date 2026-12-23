/**
 * REALM (Reasoning Engines and Learning Machines) — BITS Pilani
 * Strongly-typed academic web data store.
 *
 * Generated: 2026-12-07
 * Notes:
 * - All public records are deduplicated and rebranded to REALM (Reasoning Engines and Learning Machines).
 * - Grant amounts are intentionally excluded per 2026-12-07 public site policy.
 * - Papers and projects (ongoing and completed) follow the 2026 Faculty Excellence Award application.
 * - Draft placeholder profiles (member-1, member-2, etc.) are excluded.
 * - New member bios and external links are omitted per 2026-12-07 policy.
 */

// ============================================================================
// Core Types & Interfaces
// ============================================================================

export type ResearchPillarTag =
  | 'Natural language processing'
  | 'Computer vision and multimodal learning'
  | 'Security and digital forensics'
  | 'Reinforcement learning and trustworthy AI';

/** Domains the work is applied in. Unlike the four areas, this list can grow. */
export type Application =
  | 'Aerial and drone imagery'
  | 'Connected and autonomous vehicles'
  | 'Customer feedback analysis'
  | 'Misinformation and synthetic media'
  | 'Cybersecurity'
  | 'Creative media and games'
  | 'Healthcare'
  | 'Agriculture'
  | 'Public safety'
  | 'Law enforcement'
  | 'Civil infrastructure';

export const applicationOrder: readonly Application[] = [
  'Aerial and drone imagery',
  'Connected and autonomous vehicles',
  'Customer feedback analysis',
  'Misinformation and synthetic media',
  'Cybersecurity',
  'Creative media and games',
  'Healthcare',
  'Agriculture',
  'Public safety',
  'Law enforcement',
  'Civil infrastructure',
];

export type PersonGroup =
  | 'PI'
  | 'PhD'
  | 'ResearchAssistants'
  | 'Masters'
  | 'Undergraduates'
  | 'Alumni';

export type PublicationType = 'conference' | 'journal' | 'workshop' | 'preprint';

export type NewsStatus = 'published' | 'candidate';

export interface NavItem {
  readonly label: string;
  readonly href: string;
}

export interface SocialLinks {
  readonly linkedin?: string;
  readonly googleScholar?: string;
  readonly x?: string;
  readonly github?: string;
}

export interface Collaboration {
  readonly id: string;
  readonly name: string;
  readonly type: 'industry' | 'academic';
  readonly focusAreas?: readonly string[];
  readonly logoPath?: string | null;
}

/** A dataset the lab has built. url stays null until it is publicly released. */
export interface Dataset {
  readonly id: string;
  readonly name: string;
  readonly description: string;
  readonly relatedPublicationId: string;
  readonly url: string | null;
}

export interface DemoItem {
  readonly id: string;
  readonly title: string;
  readonly relatedPublicationId: string;
  readonly status: 'placeholder' | 'live';
  readonly demoUrl: string | null;
}

export interface LabMetadata {
  readonly acronym: string;
  readonly name: string;
  readonly fullName: string;
  readonly tagline: string;
  readonly institution: string;
  readonly department: string;
  readonly location: string;
  readonly institutionUrl: string;
  readonly contactEmail: string;
  readonly draftNotice: string;
  readonly socialLinks: SocialLinks;
  readonly navigation: {
    readonly main: readonly NavItem[];
    readonly more: readonly NavItem[];
  };
  readonly collaborations: readonly Collaboration[];
  readonly demos: readonly DemoItem[];
}

export interface ResearchPillar {
  readonly id: string;
  readonly tag: ResearchPillarTag;
  readonly slug: string;
  readonly title: ResearchPillarTag;
  readonly summary: string;
  readonly legacyThemes: readonly string[];
}

export interface Publication {
  readonly id: string;
  readonly title: string;
  readonly authors: readonly string[];
  readonly venue: string;
  readonly venueType: PublicationType;
  readonly year: number | null;
  readonly month?: string;
  readonly pages?: string;
  readonly address?: string;
  readonly doi?: string;
  readonly anthologyId?: string;
  readonly quartile?: 'Q1' | 'Q2' | 'Q3';
  readonly coreRank?: 'A*' | 'A' | 'B' | 'C';
  /** Optional so a paper outside the four areas could still be listed. */
  readonly pillarTag?: ResearchPillarTag;
  /** Another area the paper also appears under, like an arXiv cross-list. */
  readonly secondaryPillarTag?: ResearchPillarTag;
  readonly applications?: readonly Application[];
  readonly featured: boolean;
  readonly abstract?: string;
  readonly summary?: string;
  readonly pdfUrl: string | null;
  readonly pageUrl?: string | null;
  readonly codeUrl: string | null;
  readonly imagePath?: string | null;
  readonly projectId?: string;
  readonly collaborationId?: string;
  readonly bibtex: string;
}

export interface Project {
  readonly id: string;
  readonly title: string;
  readonly agency: string;
  readonly duration: string;
  readonly status: 'ongoing' | 'completed';
  /** Prof. Narang's role on the project. */
  readonly role: 'PI' | 'Co-PI';
  readonly pillarTag: ResearchPillarTag;
  readonly secondaryPillarTag?: ResearchPillarTag;
  readonly applications: readonly Application[];
  readonly summary: string;
  readonly imagePath: string | null;
}

export interface ExperienceEntry {
  readonly period: string;
  readonly role: string;
  readonly organization: string;
}

export interface AcademicMetrics {
  readonly googleScholarCitations: number;
  readonly googleScholarHIndex: number;
  readonly scopusCitations: number;
  readonly scopusHIndex: number;
  readonly totalPublicationsLabel: string;
  readonly indexedJournals: {
    readonly q1: number;
    readonly q2: number;
    readonly q3: number;
  };
  readonly coreConferences: {
    readonly aStar: number;
    readonly a: number;
    readonly b: number;
    readonly c: number;
  };
}

export interface PersonLinks {
  readonly email?: string;
  readonly googleScholar?: string;
  readonly website?: string;
  readonly github?: string;
  readonly linkedin?: string;
}

export interface Person {
  readonly id: string;
  readonly slug: string;
  readonly name: string;
  readonly group: PersonGroup;
  readonly role: string;
  /** Path relative to /public (e.g. 'images/team/name.jpg'); null renders an initials avatar. */
  readonly photoPath: string | null;
  readonly isPlaceholderPhoto: boolean;
  readonly bio?: string;
  readonly interests?: readonly string[];
  readonly links?: PersonLinks;
  readonly experience?: readonly ExperienceEntry[];
  readonly awards?: readonly string[];
  readonly administration?: readonly string[];
  readonly metrics?: AcademicMetrics;
  readonly publicationIds: readonly string[];
}

export type PeopleByGroup = {
  readonly [K in PersonGroup]: readonly Person[];
};

export interface NewsItem {
  readonly id: string;
  readonly date: string;
  readonly title: string;
  readonly summary: string;
  readonly status: NewsStatus;
  readonly relatedPublicationIds?: readonly string[];
  /** External coverage, e.g. a news article. */
  readonly link?: { readonly href: string; readonly label: string };
}

// ============================================================================
// 1. Lab Metadata & Institutional Details
// ============================================================================

export const labMetadata: LabMetadata = {
  acronym: 'REALM',
  name: 'REALM (Reasoning Engines and Learning Machines)',
  fullName: 'REALM, Reasoning Engines and Learning Machines, BITS Pilani',
  tagline:
    'REALM is an AI research group in the Department of Computer Science and Information Systems at BITS Pilani, led by Prof. Pratik Narang.',
  institution: 'BITS Pilani',
  department: 'Department of Computer Science and Information Systems (CSIS)',
  location: 'Pilani, Rajasthan, India',
  institutionUrl: 'https://www.bits-pilani.ac.in/',
  contactEmail: 'pratik.narang@pilani.bits-pilani.ac.in',
  draftNotice: '',
  socialLinks: {},
  navigation: {
    main: [
      { label: 'Research', href: '#/research' },
      { label: 'Publications', href: '#/publications' },
      { label: 'Projects', href: '#/projects' },
      { label: 'Resources', href: '#/resources' },
      { label: 'People', href: '#/people' },
      { label: 'News', href: '#/news' },
    ],
    more: [{ label: 'Contact us', href: '#/contact' }],
  },
  collaborations: [
    {
      id: 'birdeye-ai-lab',
      name: 'BirdEye AI Lab',
      type: 'industry',
      focusAreas: [
        'customer feedback analysis',
        'suggestion mining',
        'lower-cost LLM inference',
        'business recommendations from reviews',
      ],
      logoPath: null,
    },
    {
      id: 'nus',
      name: 'National University of Singapore (NUS)',
      type: 'academic',
      logoPath: null,
    },
    {
      id: 'uic',
      name: 'University of Illinois Chicago (UIC)',
      type: 'academic',
      logoPath: null,
    },
    {
      id: 'ibm',
      name: 'IBM',
      type: 'industry',
      logoPath: null,
    },
    {
      id: 'nvidia',
      name: 'NVIDIA',
      type: 'industry',
      logoPath: null,
    },
  ],
  demos: [
    {
      id: 'demo-praxis-suggestion-mining',
      title: 'Suggestion Mining Demo',
      relatedPublicationId: 'praxis-2026',
      status: 'placeholder',
      demoUrl: null,
    },
    {
      id: 'demo-cost-aware-triage',
      title: 'Cost-Aware Triage Demo',
      relatedPublicationId: 'certified-cost-optimal-triage-2026',
      status: 'placeholder',
      demoUrl: null,
    },
    {
      id: 'demo-reviewsense',
      title: 'ReviewSense Demo',
      relatedPublicationId: 'reviewsense-2026',
      status: 'placeholder',
      demoUrl: null,
    },
  ],
};

// ============================================================================
// 2. Research Areas
// Grouped by standard AI/CS research fields, based on the full publication record
// (OpenAlex, 89 works, 2013–2026) and current sponsored projects.
// ============================================================================

export const researchPillars: readonly ResearchPillar[] = [
  {
    id: 'natural-language-processing',
    tag: 'Natural language processing',
    slug: 'natural-language-processing',
    title: 'Natural language processing',
    summary:
      'Language models applied to real text and speech. With Birdeye we find actionable suggestions in customer reviews: a benchmark covering 68 industries, a triage step that decides when a small classifier can be trusted and when to call an LLM, and multi-agent pipelines that turn reviews into business advice. With Gujarat Police we are building an investigation copilot that reads legacy police records and multilingual legal documents. We also adapt Hindi speech recognition for noisy phone calls, and earlier work detected fake news on social media.',
    legacyThemes: ['Suggestion mining', 'Large language models', 'LLM agents', 'AI for law enforcement', 'Speech recognition', 'Fake news detection'],
  },
  {
    id: 'computer-vision',
    tag: 'Computer vision and multimodal learning',
    slug: 'computer-vision',
    title: 'Computer vision and multimodal learning',
    summary:
      'Restoring images taken in haze, rain, darkness or low visibility, often from drones, and segmenting and detecting objects in aerial scenes. We work on facial expression recognition, including a dataset of Indian facial expressions and emotion-aware super-resolution. Newer work studies vision-language models, from biases in how they read images to predicting engagement on short videos, and generates consistent characters across AI video stories.',
    legacyThemes: ['Image restoration', 'Aerial and drone imagery', 'Facial expression recognition', 'Vision-language models', 'Image and video generation'],
  },
  {
    id: 'security-forensics',
    tag: 'Security and digital forensics',
    slug: 'security-forensics',
    title: 'Security and digital forensics',
    summary:
      'Detecting attacks and manipulated media. We build small, federated intrusion detection models for connected vehicles and in-vehicle CAN bus networks that run on edge hardware and keep driving data on the vehicle. We also detect deepfakes, and an ANRF project applies federated learning and generative AI agents to securing IoT networks. This continues Prof. Narang’s earlier work on detecting peer-to-peer botnets.',
    legacyThemes: ['Intrusion detection', 'Federated learning', 'Vehicle network security', 'Deepfake detection', 'IoT security'],
  },
  {
    id: 'rl-trustworthy-ai',
    tag: 'Reinforcement learning and trustworthy AI',
    slug: 'rl-trustworthy-ai',
    title: 'Reinforcement learning and trustworthy AI',
    summary:
      'Learning algorithms, and checking that models behave fairly and reliably. We work on scalable multi-agent reinforcement learning, more stable policy optimisation, and LLMs as game-playing agents. On the trustworthy side we study machine unlearning, reducing demographic bias in facial emotion recognition, and measuring how closely synthetic data matches real data.',
    legacyThemes: ['Multi-agent reinforcement learning', 'Policy optimisation', 'Machine unlearning', 'Fairness', 'Synthetic data evaluation'],
  },
];

// ============================================================================
// 3. Publications (Deduplicated & Rebranded)
// ============================================================================

export const publications: readonly Publication[] = [
  // --- Featured Lab Publications ---
  {
    id: 'praxis-2026',
    title: 'PRAXIS: A 68-Industry Benchmark for Pragmatic-Form Bias in Suggestion Mining',
    authors: [
      'Aniket Upadhyay',
      'Aakash Trivedi',
      'Sparsh Bajoria',
      'Shreyanshu Ranjan',
      'Dhruv Kumar',
      'Pratik Narang',
    ],
    venue: 'Findings of the Association for Computational Linguistics: EMNLP 2026',
    venueType: 'conference',
    year: 2026,
    month: 'October',
    pages: '15566–15586',
    address: 'Budapest, Hungary',
    doi: '10.18653/2026.findings-emnlp.741',
    anthologyId: '2026.findings-emnlp.741',
    pillarTag: 'Natural language processing',
    applications: ['Customer feedback analysis'],
    featured: true,
    abstract:
      'Suggestion mining is not a binary task: models handle different pragmatic forms of a suggestion (direct, optative, interrogative, conditional) unevenly. This paper introduces PRAXIS, an English consumer-review benchmark with an LLM-labelled silver corpus of 174,860 reviews across 68 industries and a human-labelled gold set of 15,000 examples. Instruction-tuned LLMs beat encoders on binary macro-F1, while RoBERTa-large leads on conditional-form recall, and a QLoRA-tuned Qwen2.5-7B recovers that recall. The benchmark is presented as a measurement instrument rather than a leaderboard.',
    summary:
      'PRAXIS studies how suggestions are expressed through diverse pragmatic forms and introduces a benchmark spanning 68 industries to evaluate and reduce pragmatic-form bias in suggestion-mining systems.',
    pdfUrl: 'https://aclanthology.org/2026.findings-emnlp.741.pdf',
    pageUrl: 'https://aclanthology.org/2026.findings-emnlp.741/',
    codeUrl: null,
    imagePath: null,
    projectId: 'sentiment-business-recommendations-llms',
    collaborationId: 'birdeye-ai-lab',
    bibtex: `@inproceedings{upadhyay-etal-2026-praxis,
    title = "{PRAXIS}: A 68-Industry Benchmark for Pragmatic-Form Bias in Suggestion Mining",
    author = "Upadhyay, Aniket  and
      Trivedi, Aakash  and
      Bajoria, Sparsh  and
      Ranjan, Shreyanshu  and
      Kumar, Dhruv  and
      Narang, Pratik",
    editor = "Lee, Hung-Yi  and
      Dev, Sunipa  and
      Li, Jessy  and
      Elliott, Desmond",
    booktitle = "Findings of the Association for Computational Linguistics: EMNLP 2026",
    month = oct,
    year = "2026",
    address = "Budapest, Hungary",
    publisher = "Association for Computational Linguistics",
    url = "https://aclanthology.org/2026.findings-emnlp.741/",
    doi = "10.18653/2026.findings-emnlp.741",
    pages = "15566--15586",
    ISBN = "979-8-89176-462-0"
}`,
  },
  {
    id: 'certified-cost-optimal-triage-2026',
    title: 'Certified Cost-Optimal Triage for Suggestion Detection in Reviews',
    authors: ['Aniket Upadhyay', 'Aakash Trivedi', 'Dhruv Kumar', 'Pratik Narang'],
    venue:
      'Proceedings of the 2026 Conference on Empirical Methods in Natural Language Processing: Industry Track',
    venueType: 'conference',
    year: 2026,
    month: 'October',
    pages: '4196–4211',
    address: 'Budapest, Hungary',
    doi: '10.18653/2026.emnlp-industry.248',
    anthologyId: '2026.emnlp-industry.248',
    pillarTag: 'Natural language processing',
    applications: ['Customer feedback analysis'],
    featured: true,
    abstract:
      'Production review pipelines must choose between sending every item to a costly LLM and trusting a cheap classifier whose error is uncontrolled. This paper introduces a certified triage layer where a calibration step identifies where the classifier may act alone while keeping error below an operator-set target alpha, escalating the remainder. On a gold set of 14,995 reviews across 68 industry categories, it handles 74–93% of the stream automatically at certified error for alpha in {2, 4, 5, 10}%. Cost-sensitive training lowers the certifiable error floor to 0.39%. Across 13 open-weight LLMs (20B–675B), 11 detect suggestions less accurately than the fine-tuned 435M encoder, and the best LLM oracle still errs 21.5% of the time on the deferred slice.',
    summary:
      'This work introduces a certified triage framework for routing review text efficiently, reducing LLM inference costs while maintaining high precision in actionable suggestion detection.',
    pdfUrl: 'https://aclanthology.org/2026.emnlp-industry.248.pdf',
    pageUrl: 'https://aclanthology.org/2026.emnlp-industry.248/',
    codeUrl: null,
    imagePath: null,
    projectId: 'sentiment-business-recommendations-llms',
    collaborationId: 'birdeye-ai-lab',
    bibtex: `@inproceedings{upadhyay-etal-2026-certified,
    title = "Certified Cost-Optimal Triage for Suggestion Detection in Reviews",
    author = "Upadhyay, Aniket  and
      Trivedi, Aakash  and
      Kumar, Dhruv  and
      Narang, Pratik",
    editor = "Atanasova, Pepa  and
      Haffari, Gholamreza  and
      Wang, Minghan",
    booktitle = "Proceedings of the 2026 Conference on Empirical Methods in Natural Language Processing: Industry Track",
    month = oct,
    year = "2026",
    address = "Budapest, Hungary",
    publisher = "Association for Computational Linguistics",
    url = "https://aclanthology.org/2026.emnlp-industry.248/",
    doi = "10.18653/2026.emnlp-industry.248",
    pages = "4196--4211",
    ISBN = "979-8-89176-460-6"
}`,
  },
  {
    id: 'reviewsense-2026',
    title: 'ReviewSense: Transforming Customer Review Dynamics into Actionable Business Insights',
    authors: [
      'Siddhartha Krothapalli',
      'Kartikey Bhandari',
      'Tridib Das',
      'Praveen Kumar',
      'Naveen S.',
      'Pratik Narang',
    ],
    venue: 'Pacific Rim International Conference on Artificial Intelligence (PRICAI 2026)',
    venueType: 'conference',
    year: 2026,
    pillarTag: 'Natural language processing',
    applications: ['Customer feedback analysis'],
    featured: true,
    abstract:
      'ReviewSense combines clustering, LLM adaptation, and expert evaluation to convert unstructured customer reviews into targeted, business-facing recommendations.',
    summary:
      'ReviewSense combines clustering, LLM adaptation and expert evaluation to convert unstructured customer reviews into targeted, business-facing recommendations.',
    pdfUrl: null,
    pageUrl: null,
    codeUrl: null,
    imagePath: null,
    projectId: 'sentiment-business-recommendations-llms',
    collaborationId: 'birdeye-ai-lab',
    bibtex: `@inproceedings{krothapalli-etal-2026-reviewsense,
    title = "{ReviewSense}: Transforming Customer Review Dynamics into Actionable Business Insights",
    author = "Krothapalli, Siddhartha and Bhandari, Kartikey and Das, Tridib and Kumar, Praveen and S., Naveen and Narang, Pratik",
    booktitle = "Proceedings of the Pacific Rim International Conference on Artificial Intelligence (PRICAI)",
    year = "2026"
}`,
  },

  // --- Recent Lab-Member Publications ---
  {
    id: 'hybrid-supervised-llm-suggestion-mining-2026',
    title:
      'A Hybrid Supervised-LLM Pipeline for Actionable Suggestion Mining in Unstructured Customer Reviews',
    authors: ['Aakash Trivedi', 'Aniket Upadhyay', 'Pratik Narang', 'Dhruv Kumar', 'Praveen Kumar'],
    venue:
      'Proceedings of the European Chapter of the Association for Computational Linguistics (EACL 2026): Industry Track',
    venueType: 'conference',
    year: 2026,
    pages: '823–836',
    coreRank: 'A',
    pillarTag: 'Natural language processing',
    applications: ['Customer feedback analysis'],
    featured: false,
    abstract:
      'Presents a hybrid supervised and large language model pipeline designed for scalable, actionable suggestion mining from unstructured customer reviews.',
    pdfUrl: null,
    pageUrl: null,
    codeUrl: null,
    projectId: 'sentiment-business-recommendations-llms',
    collaborationId: 'birdeye-ai-lab',
    bibtex: `@inproceedings{trivedi-etal-2026-hybrid,
    title = "A Hybrid Supervised-{LLM} Pipeline for Actionable Suggestion Mining in Unstructured Customer Reviews",
    author = "Trivedi, Aakash and Upadhyay, Aniket and Narang, Pratik and Kumar, Dhruv and Kumar, Praveen",
    booktitle = "Proceedings of the European Chapter of the Association for Computational Linguistics (EACL): Industry Track",
    volume = "5",
    pages = "823--836",
    year = "2026"
}`,
  },
  {
    id: 'gems-tmlr-2026',
    title:
      'Generative Evolutionary Meta-Solver (GEMS): Scalable Surrogate-Free Multi-Agent Reinforcement Learning',
    authors: [
      'Alakh Sharma',
      'Gaurish Trivedi',
      'Kartikey Singh Bhandari',
      'Yash Sinha',
      'Dhruv Kumar',
      'Pratik Narang',
      'Jagat Sesh Challa',
    ],
    venue: 'Transactions on Machine Learning Research (TMLR)',
    venueType: 'journal',
    year: 2026,
    quartile: 'Q2',
    pillarTag: 'Reinforcement learning and trustworthy AI',
    featured: false,
    abstract:
      'Introduces the Generative Evolutionary Meta-Solver (GEMS) for scalable, surrogate-free multi-agent reinforcement learning.',
    pdfUrl: null,
    pageUrl: null,
    codeUrl: null,
    bibtex: `@article{sharma-etal-2026-gems,
    title = "Generative Evolutionary Meta-Solver ({GEMS}): Scalable Surrogate-Free Multi-Agent Reinforcement Learning",
    author = "Sharma, Alakh and Trivedi, Gaurish and Bhandari, Kartikey Singh and Sinha, Yash and Kumar, Dhruv and Narang, Pratik and Challa, Jagat Sesh",
    journal = "Transactions on Machine Learning Research (TMLR)",
    year = "2026"
}`,
  },

  // --- 2025–26 papers and preprints (added from OpenAlex/arXiv, Dec 2026) ---
  {
    id: 'purge-unlearning-2026',
    title: 'PURGE: Projected Unlearning via Retain-Guided Erasure',
    authors: ['Vedant Jawandhia', 'Daksh Ahuja', 'Ghufran Alam Siddiqui', 'Prashant Trivedi', 'Yash Sinha', 'Pratik Narang'],
    venue: 'arXiv preprint',
    venueType: 'preprint',
    year: 2026,
    month: 'Jun',
    pillarTag: 'Reinforcement learning and trustworthy AI',
    featured: false,
    abstract:
      'A machine unlearning method that treats unlearning as the opposite of continual learning. Each step is projected so it cannot raise the loss on the data being kept, and the forgotten data is pushed toward the model’s normal confusion pattern so the result is hard to tell apart from a model retrained from scratch.',
    pdfUrl: 'https://arxiv.org/pdf/2606.03808',
    pageUrl: 'https://arxiv.org/abs/2606.03808',
    codeUrl: null,
    bibtex: `@misc{jawandhia-etal-2026-purge,
    title = "{PURGE}: Projected Unlearning via Retain-Guided Erasure",
    author = "Jawandhia, Vedant and Ahuja, Daksh and Siddiqui, Ghufran Alam and Trivedi, Prashant and Sinha, Yash and Narang, Pratik",
    year = "2026",
    eprint = "2606.03808",
    archivePrefix = "arXiv"
}`,
  },
  {
    id: 'overlap-trust-region-2026',
    title: "Trust Regions Sell, But Who's Buying? Overlap Geometry as an Alternative Trust Region for Policy Optimization",
    authors: ['Gaurish Trivedi', 'Alakh Sharma', 'Kartikey Singh Bhandari', 'Yash Sinha', 'Pratik Narang', 'Dhruv Kumar', 'Jagat Sesh Challa'],
    venue: 'arXiv preprint',
    venueType: 'preprint',
    year: 2026,
    month: 'Feb',
    pillarTag: 'Reinforcement learning and trustworthy AI',
    featured: false,
    abstract:
      'Replaces the KL-divergence trust region used in TRPO and PPO with a constraint on distribution overlap (the Bhattacharyya coefficient), which better controls rare, large policy-ratio jumps. The resulting BTRPO and BPPO train more robustly under the same budget.',
    pdfUrl: 'https://arxiv.org/pdf/2602.06627',
    pageUrl: 'https://arxiv.org/abs/2602.06627',
    codeUrl: null,
    bibtex: `@misc{trivedi-etal-2026-overlap,
    title = "Trust Regions Sell, But Who's Buying? Overlap Geometry as an Alternative Trust Region for Policy Optimization",
    author = "Trivedi, Gaurish and Sharma, Alakh and Bhandari, Kartikey Singh and Sinha, Yash and Narang, Pratik and Kumar, Dhruv and Challa, Jagat Sesh",
    year = "2026",
    eprint = "2602.06627",
    archivePrefix = "arXiv"
}`,
  },
  {
    id: 'beyond-sentiment-2026',
    title: 'Beyond Sentiment: A Multi-Agent Pipeline for Actionable Business Advice from Reviews',
    authors: ['Kartikey Singh Bhandari', 'Tanish Jain', 'Archit Agrawal', 'Dhruv Kumar', 'Praveen Kumar', 'Pratik Narang'],
    venue: 'arXiv preprint',
    venueType: 'preprint',
    year: 2026,
    month: 'Jan',
    pillarTag: 'Natural language processing',
    applications: ['Customer feedback analysis'],
    featured: false,
    abstract:
      'Splits review-to-advice generation across several LLM agents: compressing the reviews, identifying problems, drafting advice, scoring it and routing by cost. On Yelp reviews from three service domains it gives more actionable, relevant and less repetitive advice than a single LLM prompt, and people preferred its recommendations.',
    pdfUrl: 'https://arxiv.org/pdf/2601.12024',
    pageUrl: 'https://arxiv.org/abs/2601.12024',
    codeUrl: null,
    collaborationId: 'birdeye-ai-lab',
    bibtex: `@misc{bhandari-etal-2026-beyond,
    title = "Beyond Sentiment: A Multi-Agent Pipeline for Actionable Business Advice from Reviews",
    author = "Bhandari, Kartikey Singh and Jain, Tanish and Agrawal, Archit and Kumar, Dhruv and Kumar, Praveen and Narang, Pratik",
    year = "2026",
    eprint = "2601.12024",
    archivePrefix = "arXiv"
}`,
  },
  {
    id: 'asr-clinical-telephony-2026',
    title: 'Navigating the Reality Gap: On-Device Continual Adaptation of ASR for Clinical Telephony',
    authors: ['Darshil Chauhan', 'Adityasinh Solanki', 'Vansh Patel', 'Kanav Kapoor', 'Ritvik Jain', 'Aditya Bansal', 'Pratik Narang', 'Dhruv Kumar'],
    venue: 'International Joint Conference on Natural Language Processing and Asia-Pacific Chapter of the ACL (IJCNLP-AACL 2026)',
    venueType: 'conference',
    year: 2026,
    pillarTag: 'Natural language processing',
    applications: ['Healthcare'],
    featured: false,
    abstract:
      'Hindi speech recognition degrades sharply on noisy phone calls from rural health and agriculture helplines. The paper adapts the model on the device itself, so audio never leaves it, and shows that replaying data from several domains recovers much of the accuracy while limiting forgetting.',
    pdfUrl: 'https://arxiv.org/pdf/2512.16401',
    pageUrl: 'https://doi.org/10.18653/2026.aacl-long.6',
    codeUrl: null,
    doi: '10.18653/2026.aacl-long.6',
    bibtex: `@inproceedings{chauhan-etal-2026-reality-gap,
    title = "Navigating the Reality Gap: On-Device Continual Adaptation of {ASR} for Clinical Telephony",
    author = "Chauhan, Darshil and Solanki, Adityasinh and Patel, Vansh and Kapoor, Kanav and Jain, Ritvik and Bansal, Aditya and Narang, Pratik and Kumar, Dhruv",
    booktitle = "Proceedings of IJCNLP-AACL 2026",
    year = "2026",
    doi = "10.18653/2026.aacl-long.6"
}`,
  },

  // --- PI Publication Record: Indexed Journals ---
  {
    id: 'fast-ids',
    title:
      'FAST-IDS: A Fast Two-Stage Intrusion Detection System with Hybrid Compression for Real-Time Threat Detection in Connected and Autonomous Vehicles',
    authors: ['Devika S', 'Vishnu Hari', 'Pratik Narang', 'Tejasvi Alladi', 'Vinay Chamola'],
    venue: 'IEEE Transactions on Intelligent Transportation Systems (IEEE T-ITS)',
    venueType: 'journal',
    year: 2026,
    quartile: 'Q1',
    pillarTag: 'Security and digital forensics',
    applications: ['Cybersecurity', 'Connected and autonomous vehicles'],
    featured: false,
    abstract:
      'Proposes a fast two-stage intrusion detection system using hybrid compression for real-time threat detection in connected and autonomous vehicles.',
    pdfUrl: null,
    pageUrl: null,
    codeUrl: null,
    bibtex: `@article{devika-fast-ids,
    title = "{FAST-IDS}: A Fast Two-Stage Intrusion Detection System with Hybrid Compression for Real-Time Threat Detection in Connected and Autonomous Vehicles",
    author = "S, Devika and Hari, Vishnu and Narang, Pratik and Alladi, Tejasvi and Chamola, Vinay",
    journal = "IEEE Transactions on Intelligent Transportation Systems",
    year = "2026"
}`,
  },
  {
    id: 'fedlitecan-2026',
    title:
      'FedLiTeCAN: A federated lightweight transformer for fast and robust CAN bus intrusion detection',
    authors: ['Devika S', 'Pratik Narang', 'Tejasvi Alladi'],
    venue: 'Ad Hoc Networks',
    venueType: 'journal',
    year: 2026,
    pages: '104279',
    quartile: 'Q1',
    pillarTag: 'Security and digital forensics',
    applications: ['Cybersecurity', 'Connected and autonomous vehicles'],
    featured: false,
    abstract:
      'Introduces a federated lightweight transformer architecture for fast and robust Controller Area Network (CAN) bus intrusion detection.',
    pdfUrl: null,
    pageUrl: null,
    codeUrl: null,
    bibtex: `@article{devika-etal-2026-fedlitecan,
    title = "{FedLiTeCAN}: A federated lightweight transformer for fast and robust {CAN} bus intrusion detection",
    author = "S, Devika and Narang, Pratik and Alladi, Tejasvi",
    journal = "Ad Hoc Networks",
    volume = "190",
    pages = "104279",
    year = "2026"
}`,
  },
  {
    id: 'fedsecureformer-2026',
    title:
      'FedSecureFormer: A Fast, Federated and Secure Transformer Framework for Lightweight Intrusion Detection in Connected and Autonomous Vehicles',
    authors: ['Devika Sathyan', 'Vishnu Hari', 'Pratik Narang', 'Tejasvi Alladi', 'F. Richard Yu'],
    venue: 'IEEE Transactions on Vehicular Technology (IEEE TVT)',
    venueType: 'journal',
    year: 2026,
    quartile: 'Q1',
    pillarTag: 'Security and digital forensics',
    applications: ['Cybersecurity', 'Connected and autonomous vehicles'],
    featured: false,
    abstract:
      'Presents a fast, federated, and secure transformer framework for lightweight intrusion detection in connected and autonomous vehicles.',
    pdfUrl: null,
    pageUrl: null,
    codeUrl: null,
    bibtex: `@article{sathyan-etal-2026-fedsecureformer,
    title = "{FedSecureFormer}: A Fast, Federated and Secure Transformer Framework for Lightweight Intrusion Detection in Connected and Autonomous Vehicles",
    author = "Sathyan, Devika and Hari, Vishnu and Narang, Pratik and Alladi, Tejasvi and Yu, F. Richard",
    journal = "IEEE Transactions on Vehicular Technology",
    year = "2026"
}`,
  },
  {
    id: 'affectsrnet-2026',
    title: 'AffectSRNet: Facial Emotion-Aware Super-Resolution Network',
    authors: ['Syed Sameen Ahmad Rizvi', 'Soham Kumar', 'Aryan Seth', 'Pratik Narang'],
    venue: 'Cognitive Computation',
    venueType: 'journal',
    year: 2026,
    pages: '51',
    quartile: 'Q1',
    pillarTag: 'Computer vision and multimodal learning',
    featured: false,
    abstract:
      'Introduces AffectSRNet, a facial emotion-aware super-resolution network preserving affective cues during image upscaling.',
    pdfUrl: null,
    pageUrl: null,
    codeUrl: null,
    bibtex: `@article{rizvi-etal-2026-affectsrnet,
    title = "{AffectSRNet}: Facial Emotion-Aware Super-Resolution Network",
    author = "Rizvi, Syed Sameen Ahmad and Kumar, Soham and Seth, Aryan and Narang, Pratik",
    journal = "Cognitive Computation",
    volume = "18",
    pages = "51",
    year = "2026"
}`,
  },
  {
    id: 'infer-plus-plus-2024',
    title: 'InFER++: Real-World Indian Facial Expression Dataset',
    authors: ['Syed Sameen Ahmad Rizvi', 'Aryan Seth', 'Jagat Sesh Challa', 'Pratik Narang'],
    venue: 'IEEE Open Journal of the Computer Society (IEEE OJ-CS)',
    venueType: 'journal',
    year: 2024,
    pages: '406–417',
    doi: '10.1109/OJCS.2024.3443511',
    quartile: 'Q1',
    pillarTag: 'Computer vision and multimodal learning',
    featured: false,
    abstract:
      'Introduces InFER++, a real-world Indian facial expression dataset designed to improve demographic representation and grounding in affective computing.',
    pdfUrl: null,
    pageUrl: 'https://doi.org/10.1109/OJCS.2024.3443511',
    codeUrl: null,
    bibtex: `@article{narang-etal-2024-inferpp,
    title = "{InFER++}: Real-World Indian Facial Expression Dataset",
    author = "Rizvi, Syed Sameen Ahmad and Seth, Aryan and Challa, Jagat Sesh and Narang, Pratik",
    journal = "IEEE Open Journal of the Computer Society",
    volume = "5",
    pages = "406--417",
    year = "2024",
    doi = "10.1109/OJCS.2024.3443511"
}`,
  },
  {
    id: 'slem-music-genres-2024',
    title:
      'Classification and study of music genres with multimodal Spectro-Lyrical Embeddings for Music (SLEM)',
    authors: ['Ashman Mehra', 'Aryan Mehra', 'Pratik Narang'],
    venue: 'Multimedia Tools and Applications (MTAP)',
    venueType: 'journal',
    year: 2024,
    pages: '1–21',
    doi: '10.1007/s11042-024-19160-5',
    quartile: 'Q1',
    pillarTag: 'Computer vision and multimodal learning',
    secondaryPillarTag: 'Natural language processing',
    applications: ['Creative media and games'],
    featured: false,
    abstract:
      'Investigates music genre classification using multimodal Spectro-Lyrical Embeddings for Music (SLEM) combining audio spectrograms and lyrical representations.',
    pdfUrl: null,
    pageUrl: 'https://doi.org/10.1007/s11042-024-19160-5',
    codeUrl: null,
    bibtex: `@article{narang-etal-2024-slem,
    title = "Classification and study of music genres with multimodal Spectro-Lyrical Embeddings for Music ({SLEM})",
    author = "Mehra, Ashman and Mehra, Aryan and Narang, Pratik",
    journal = "Multimedia Tools and Applications",
    volume = "84",
    pages = "1--21",
    year = "2024",
    doi = "10.1007/s11042-024-19160-5"
}`,
  },
  {
    id: 'vadgan-2024',
    title:
      'VADGAN: An Unsupervised GAN Framework for Enhanced Anomaly Detection in Connected and Autonomous Vehicles',
    authors: ['Devika S', 'Rishi Rakesh Shrivastava', 'Pratik Narang', 'Tejasvi Alladi', 'F. Richard Yu'],
    venue: 'IEEE Transactions on Vehicular Technology (IEEE TVT)',
    venueType: 'journal',
    year: 2024,
    pages: '12458–12467',
    doi: '10.1109/TVT.2024.3388591',
    quartile: 'Q1',
    pillarTag: 'Security and digital forensics',
    applications: ['Cybersecurity', 'Connected and autonomous vehicles'],
    featured: false,
    abstract:
      'Proposes VADGAN, an unsupervised generative adversarial network framework for enhanced anomaly detection in connected and autonomous vehicles.',
    pdfUrl: null,
    pageUrl: 'https://doi.org/10.1109/TVT.2024.3388591',
    codeUrl: null,
    bibtex: `@article{narang-etal-2024-vadgan,
    title = "{VADGAN}: An Unsupervised {GAN} Framework for Enhanced Anomaly Detection in Connected and Autonomous Vehicles",
    author = "S, Devika and Shrivastava, Rishi Rakesh and Narang, Pratik and Alladi, Tejasvi and Yu, F. Richard",
    journal = "IEEE Transactions on Vehicular Technology",
    volume = "73",
    pages = "12458--12467",
    year = "2024",
    doi = "10.1109/TVT.2024.3388591"
}`,
  },
  {
    id: 'agd-net-2024',
    title: 'AGD-Net: Attention-Guided Dense Inception U-Net for Single-Image Dehazing',
    authors: ['Amit Chougule', 'Agneya Bhardwaj', 'Vinay Chamola', 'Pratik Narang'],
    venue: 'Cognitive Computation',
    venueType: 'journal',
    year: 2024,
    pages: '788–801',
    quartile: 'Q1',
    pillarTag: 'Computer vision and multimodal learning',
    featured: false,
    abstract:
      'Presents AGD-Net, an attention-guided dense inception U-Net architecture for single-image dehazing.',
    pdfUrl: null,
    pageUrl: null,
    codeUrl: null,
    bibtex: `@article{narang-etal-2024-agdnet,
    title = "{AGD-Net}: Attention-Guided Dense Inception {U-Net} for Single-Image Dehazing",
    author = "Chougule, Amit and Bhardwaj, Agneya and Chamola, Vinay and Narang, Pratik",
    journal = "Cognitive Computation",
    volume = "16",
    pages = "788--801",
    year = "2024"
}`,
  },
  {
    id: 'vqa-wheat-rust-2024',
    title:
      'Integrating deep learning for visual question answering in Agricultural Disease Diagnostics: Case Study of Wheat Rust',
    authors: ['Akash Nanavaty', 'Rishikesh Sharma', 'Bhuman Pandita', 'Ojasva Goyal', 'Srinivas Rallapalli', 'Murari Mandal', 'Vaibhav Kumar Singh', 'Pratik Narang', 'Vinay Chamola'],
    venue: 'Scientific Reports',
    venueType: 'journal',
    year: 2024,
    pages: '28203',
    quartile: 'Q1',
    pillarTag: 'Computer vision and multimodal learning',
    applications: ['Agriculture'],
    featured: false,
    abstract:
      'Integrates deep learning for visual question answering in agricultural disease diagnostics with a case study on wheat rust.',
    pdfUrl: null,
    pageUrl: null,
    codeUrl: null,
    bibtex: `@article{narang-etal-2024-wheat-rust-vqa,
    title = "Integrating deep learning for visual question answering in Agricultural Disease Diagnostics: Case Study of Wheat Rust",
    author = "Nanavaty, Akash and Sharma, Rishikesh and Pandita, Bhuman and Goyal, Ojasva and Rallapalli, Srinivas and Mandal, Murari and Singh, Vaibhav Kumar and Narang, Pratik and Chamola, Vinay",
    journal = "Scientific Reports",
    volume = "14",
    number = "1",
    pages = "28203",
    year = "2024"
}`,
  },
  {
    id: 'ai-remote-monitoring-covid19-2023',
    title: 'AI-enabled remote monitoring of vital signs for COVID-19: methods, prospects and challenges',
    authors: ['Honnesh Rohmetra', 'Navaneeth Raghunath', 'Pratik Narang', 'Vinay Chamola', 'Mohsen Guizani', 'Naga Rajiv Lakkaniga'],
    venue: 'Computing',
    venueType: 'journal',
    year: 2023,
    pages: '1–27',
    quartile: 'Q2',
    pillarTag: 'Computer vision and multimodal learning',
    applications: ['Healthcare'],
    featured: false,
    abstract:
      'Surveys AI-enabled remote monitoring of vital signs for COVID-19, examining methods, prospects, and deployment challenges.',
    pdfUrl: null,
    pageUrl: null,
    codeUrl: null,
    bibtex: `@article{narang-etal-2023-remote-monitoring,
    title = "{AI}-enabled remote monitoring of vital signs for {COVID-19}: methods, prospects and challenges",
    author = "Rohmetra, Honnesh and Raghunath, Navaneeth and Narang, Pratik and Chamola, Vinay and Guizani, Mohsen and Lakkaniga, Naga Rajiv",
    journal = "Computing",
    volume = "105",
    pages = "1--27",
    year = "2023"
}`,
  },
  {
    id: 'universal-metric-synthetic-tabular-2022',
    title: 'A universal metric for robust evaluation of synthetic tabular data',
    authors: ['Vikram S Chundawat', 'Ayush K Tarun', 'Murari Mandal', 'Mukund Lahoti', 'Pratik Narang'],
    venue: 'IEEE Transactions on Artificial Intelligence (IEEE TAI)',
    venueType: 'journal',
    year: 2022,
    pages: '300–309',
    quartile: 'Q1',
    pillarTag: 'Reinforcement learning and trustworthy AI',
    featured: false,
    abstract:
      'Proposes a universal evaluation metric for robustly assessing the quality and fidelity of synthetic tabular data.',
    pdfUrl: null,
    pageUrl: null,
    codeUrl: null,
    bibtex: `@article{narang-etal-2022-synthetic-tabular,
    title = "A universal metric for robust evaluation of synthetic tabular data",
    author = "Chundawat, Vikram S and Tarun, Ayush K and Mandal, Murari and Lahoti, Mukund and Narang, Pratik",
    journal = "IEEE Transactions on Artificial Intelligence",
    volume = "5",
    pages = "300--309",
    year = "2022"
}`,
  },
  {
    id: 'generalized-fake-news-detection-2022',
    title:
      'Understanding the use and abuse of social media: Generalized fake news detection with a multichannel deep neural network',
    authors: ['Rohit Kumar Kaliyar', 'Anurag Goswami', 'Pratik Narang', 'Vinay Chamola'],
    venue: 'IEEE Transactions on Computational Social Systems (IEEE TCSS)',
    venueType: 'journal',
    year: 2022,
    quartile: 'Q1',
    pillarTag: 'Natural language processing',
    secondaryPillarTag: 'Security and digital forensics',
    applications: ['Misinformation and synthetic media'],
    featured: false,
    abstract:
      'Investigates generalized fake news detection on social media using a multichannel deep neural network architecture.',
    pdfUrl: null,
    pageUrl: null,
    codeUrl: null,
    bibtex: `@article{narang-etal-2022-multichannel-fakenews,
    title = "Understanding the use and abuse of social media: Generalized fake news detection with a multichannel deep neural network",
    author = "Kaliyar, Rohit Kumar and Goswami, Anurag and Narang, Pratik and Chamola, Vinay",
    journal = "IEEE Transactions on Computational Social Systems",
    year = "2022"
}`,
  },
  {
    id: 'low-light-uav-enhancement-2022',
    title: 'Low-light image enhancement for UAVs with multi-feature fusion deep neural networks',
    authors: ['Anirudh Singh', 'Amit Chougule', 'Pratik Narang', 'Vinay Chamola', 'F. Richard Yu'],
    venue: 'IEEE Geoscience and Remote Sensing Letters (IEEE GRSL)',
    venueType: 'journal',
    year: 2022,
    pages: '1–5',
    quartile: 'Q1',
    pillarTag: 'Computer vision and multimodal learning',
    applications: ['Aerial and drone imagery'],
    featured: false,
    abstract:
      'Presents a multi-feature fusion deep neural network for low-light image enhancement in unmanned aerial vehicles (UAVs).',
    pdfUrl: null,
    pageUrl: null,
    codeUrl: null,
    bibtex: `@article{narang-etal-2022-uav-lowlight,
    title = "Low-light image enhancement for {UAV}s with multi-feature fusion deep neural networks",
    author = "Singh, Anirudh and Chougule, Amit and Narang, Pratik and Chamola, Vinay and Yu, F. Richard",
    journal = "IEEE Geoscience and Remote Sensing Letters",
    volume = "19",
    pages = "1--5",
    year = "2022"
}`,
  },
  {
    id: 'dronesegnet-2022',
    title: 'DroneSegNet: robust aerial semantic segmentation for UAV-based IoT applications',
    authors: ['Anirudh S Chakravarthy', 'Soumendu Sinha', 'Pratik Narang', 'Murari Mandal', 'Vinay Chamola', 'F. Richard Yu'],
    venue: 'IEEE Transactions on Vehicular Technology (IEEE TVT)',
    venueType: 'journal',
    year: 2022,
    pages: '4277–4286',
    quartile: 'Q1',
    pillarTag: 'Computer vision and multimodal learning',
    applications: ['Aerial and drone imagery'],
    featured: false,
    abstract:
      'Introduces DroneSegNet for robust aerial semantic segmentation in UAV-based Internet of Things applications.',
    pdfUrl: null,
    pageUrl: null,
    codeUrl: null,
    bibtex: `@article{narang-etal-2022-dronesegnet,
    title = "{DroneSegNet}: robust aerial semantic segmentation for {UAV}-based {IoT} applications",
    author = "Chakravarthy, Anirudh S and Sinha, Soumendu and Narang, Pratik and Mandal, Murari and Chamola, Vinay and Yu, F. Richard",
    journal = "IEEE Transactions on Vehicular Technology",
    volume = "71",
    pages = "4277--4286",
    year = "2022"
}`,
  },
  {
    id: 'aenet-2022',
    title:
      'AENeT: an attention-enabled neural architecture for fake news detection using contextual features',
    authors: ['Vidit Jain', 'Rohit Kumar Kaliyar', 'Anurag Goswami', 'Pratik Narang', 'Yashvardhan Sharma'],
    venue: 'Neural Computing and Applications',
    venueType: 'journal',
    year: 2022,
    pages: '771–782',
    quartile: 'Q1',
    pillarTag: 'Natural language processing',
    secondaryPillarTag: 'Security and digital forensics',
    applications: ['Misinformation and synthetic media'],
    featured: false,
    abstract:
      'Proposes AENeT, an attention-enabled neural architecture leveraging contextual features for fake news detection.',
    pdfUrl: null,
    pageUrl: null,
    codeUrl: null,
    bibtex: `@article{narang-etal-2022-aenet,
    title = "{AENeT}: an attention-enabled neural architecture for fake news detection using contextual features",
    author = "Jain, Vidit and Kaliyar, Rohit Kumar and Goswami, Anurag and Narang, Pratik and Sharma, Yashvardhan",
    journal = "Neural Computing and Applications",
    volume = "34",
    pages = "771--782",
    year = "2022"
}`,
  },
  {
    id: 'fakebert-2021',
    title: 'FakeBERT: Fake news detection in social media with a BERT-based deep learning approach',
    authors: ['Rohit Kumar Kaliyar', 'Anurag Goswami', 'Pratik Narang'],
    venue: 'Multimedia Tools and Applications (MTAP)',
    venueType: 'journal',
    year: 2021,
    pages: '1–24',
    quartile: 'Q1',
    pillarTag: 'Natural language processing',
    secondaryPillarTag: 'Security and digital forensics',
    applications: ['Misinformation and synthetic media'],
    featured: false,
    abstract:
      'Introduces FakeBERT, a BERT-based deep learning framework for detecting fake news across social media platforms.',
    pdfUrl: null,
    pageUrl: null,
    codeUrl: null,
    bibtex: `@article{narang-etal-2021-fakebert,
    title = "{FakeBERT}: Fake news detection in social media with a {BERT}-based deep learning approach",
    author = "Kaliyar, Rohit Kumar and Goswami, Anurag and Narang, Pratik",
    journal = "Multimedia Tools and Applications",
    volume = "80",
    pages = "1--24",
    year = "2021"
}`,
  },
  {
    id: 'reviewnet-2020',
    title:
      'ReViewNet: A fast and resource optimized network for enabling safe autonomous driving in hazy weather conditions',
    authors: ['Aryan Mehra', 'Murari Mandal', 'Pratik Narang', 'Vinay Chamola'],
    venue: 'IEEE Transactions on Intelligent Transportation Systems (IEEE T-ITS)',
    venueType: 'journal',
    year: 2020,
    pages: '4256–4266',
    quartile: 'Q1',
    pillarTag: 'Computer vision and multimodal learning',
    applications: ['Connected and autonomous vehicles'],
    featured: false,
    abstract:
      'Presents ReViewNet, a fast and resource-optimized neural network enabling safe autonomous driving under hazy weather conditions.',
    pdfUrl: null,
    pageUrl: null,
    codeUrl: null,
    bibtex: `@article{narang-etal-2020-reviewnet,
    title = "{ReViewNet}: A fast and resource optimized network for enabling safe autonomous driving in hazy weather conditions",
    author = "Mehra, Aryan and Mandal, Murari and Narang, Pratik and Chamola, Vinay",
    journal = "IEEE Transactions on Intelligent Transportation Systems",
    volume = "22",
    pages = "4256--4266",
    year = "2020"
}`,
  },
  {
    id: 'drone-surveillance-disaster-2020',
    title: 'Drone-surveillance for search and rescue in natural disaster',
    authors: ['Balmukund Mishra', 'Deepak Garg', 'Pratik Narang', 'Vipul Mishra'],
    venue: 'Computer Communications',
    venueType: 'journal',
    year: 2020,
    pages: '1–10',
    quartile: 'Q1',
    pillarTag: 'Computer vision and multimodal learning',
    applications: ['Aerial and drone imagery', 'Public safety'],
    featured: false,
    abstract:
      'Examines drone-based surveillance systems and communication architectures for search and rescue operations in natural disasters.',
    pdfUrl: null,
    pageUrl: null,
    codeUrl: null,
    bibtex: `@article{narang-etal-2020-drone-surveillance,
    title = "Drone-surveillance for search and rescue in natural disaster",
    author = "Mishra, Balmukund and Garg, Deepak and Narang, Pratik and Mishra, Vipul",
    journal = "Computer Communications",
    volume = "156",
    pages = "1--10",
    year = "2020"
}`,
  },

  // --- PI Publication Record: CORE-Ranked Conferences ---
  {
    id: 'exposing-deepfakes-hyperspectral-2026',
    title: 'Exposing DeepFakes via Hyperspectral Domain Mapping (Student Abstract)',
    authors: ['Aditya Mehta', 'Swarnim Chaudhary', 'Pratik Narang', 'Jagat Sesh Challa'],
    venue: 'AAAI Conference on Artificial Intelligence (AAAI 2026)',
    venueType: 'conference',
    year: 2026,
    coreRank: 'A*',
    pillarTag: 'Security and digital forensics',
    secondaryPillarTag: 'Computer vision and multimodal learning',
    applications: ['Misinformation and synthetic media'],
    featured: false,
    abstract:
      'Explores hyperspectral domain mapping as a representation for detecting manipulated deepfake media.',
    pdfUrl: null,
    pageUrl: null,
    codeUrl: null,
    bibtex: `@inproceedings{mehta-etal-2026-deepfakes,
    title = "Exposing {DeepFakes} via Hyperspectral Domain Mapping (Student Abstract)",
    author = "Mehta, Aditya and Chaudhary, Swarnim and Narang, Pratik and Challa, Jagat Sesh",
    booktitle = "Proceedings of the AAAI Conference on Artificial Intelligence",
    year = "2026"
}`,
  },
  {
    id: 'ldfacenet-2024',
    title: 'LDFaceNet: Latent Diffusion-Based Network for High-Fidelity Deepfake Generation',
    authors: ['Dwij Mehta', 'Aditya Mehta', 'Pratik Narang'],
    venue: 'International Conference on Pattern Recognition (ICPR 2024)',
    venueType: 'conference',
    year: 2024,
    coreRank: 'B',
    pillarTag: 'Computer vision and multimodal learning',
    secondaryPillarTag: 'Security and digital forensics',
    applications: ['Misinformation and synthetic media'],
    featured: false,
    abstract:
      'Presents LDFaceNet, a latent diffusion-based network for high-fidelity synthetic facial media generation.',
    pdfUrl: null,
    pageUrl: null,
    codeUrl: null,
    bibtex: `@inproceedings{narang-etal-2024-ldfacenet,
    title = "{LDFaceNet}: Latent Diffusion-Based Network for High-Fidelity Deepfake Generation",
    author = "Mehta, Dwij and Mehta, Aditya and Narang, Pratik",
    booktitle = "Proceedings of the International Conference on Pattern Recognition (ICPR)",
    year = "2024"
}`,
  },
  {
    id: 'balancing-scales-fer-2024',
    title:
      'Balancing the Scales: Enhancing Fairness in Facial Emotion Recognition with Latent Alignment',
    authors: ['Syed Sameen Ahmad Rizvi', 'Aryan Seth', 'Pratik Narang'],
    venue: 'International Conference on Pattern Recognition (ICPR 2024)',
    venueType: 'conference',
    year: 2024,
    coreRank: 'B',
    pillarTag: 'Reinforcement learning and trustworthy AI',
    secondaryPillarTag: 'Computer vision and multimodal learning',
    featured: false,
    abstract:
      'Enhances fairness in facial emotion recognition through latent space alignment across demographic groups.',
    pdfUrl: null,
    pageUrl: null,
    codeUrl: null,
    bibtex: `@inproceedings{narang-etal-2024-balancing-scales,
    title = "Balancing the Scales: Enhancing Fairness in Facial Emotion Recognition with Latent Alignment",
    author = "Rizvi, Syed Sameen Ahmad and Seth, Aryan and Narang, Pratik",
    booktitle = "Proceedings of the International Conference on Pattern Recognition (ICPR)",
    year = "2024"
}`,
  },
  {
    id: 'fair-fer-2024',
    title:
      'FAIR-FER: A Latent Alignment Approach for Mitigating Bias in Facial Expression Recognition (Student Abstract)',
    authors: ['Syed Sameen Ahmad Rizvi', 'Aryan Seth', 'Pratik Narang'],
    venue: 'AAAI Conference on Artificial Intelligence (AAAI 2024)',
    venueType: 'conference',
    year: 2024,
    coreRank: 'A*',
    pillarTag: 'Reinforcement learning and trustworthy AI',
    secondaryPillarTag: 'Computer vision and multimodal learning',
    featured: false,
    abstract:
      'Introduces FAIR-FER, a latent alignment approach for mitigating demographic bias in facial expression recognition.',
    pdfUrl: null,
    pageUrl: null,
    codeUrl: null,
    bibtex: `@inproceedings{narang-etal-2024-fair-fer,
    title = "{FAIR-FER}: A Latent Alignment Approach for Mitigating Bias in Facial Expression Recognition (Student Abstract)",
    author = "Rizvi, Syed Sameen Ahmad and Seth, Aryan and Narang, Pratik",
    booktitle = "Proceedings of the AAAI Conference on Artificial Intelligence",
    year = "2024"
}`,
  },
  {
    id: 'lvrnet-2023',
    title:
      'LVRNet: Lightweight Image Restoration for Aerial Images Under Low Visibility (Student Abstract)',
    authors: ['Esha Pahwa', 'Achleshwar Luthra', 'Pratik Narang'],
    venue: 'AAAI Conference on Artificial Intelligence (AAAI 2023)',
    venueType: 'conference',
    year: 2023,
    coreRank: 'A*',
    pillarTag: 'Computer vision and multimodal learning',
    applications: ['Aerial and drone imagery'],
    featured: false,
    abstract:
      'Proposes LVRNet, a lightweight neural network for restoring aerial imagery captured under low-visibility conditions.',
    pdfUrl: null,
    pageUrl: null,
    codeUrl: null,
    bibtex: `@inproceedings{narang-etal-2023-lvrnet,
    title = "{LVRNet}: Lightweight Image Restoration for Aerial Images Under Low Visibility (Student Abstract)",
    author = "Pahwa, Esha and Luthra, Achleshwar and Narang, Pratik",
    booktitle = "Proceedings of the AAAI Conference on Artificial Intelligence",
    year = "2023"
}`,
  },
  {
    id: 'uav-road-enhancement-percom-2023',
    title:
      'Fast and lightweight UAV-based road image enhancement under multiple Low-Visibility conditions',
    authors: ['Chaitanya Kapoor', 'Aadith Warrier', 'Mohit Singh', 'Pratik Narang', 'Harish Puppala', 'Srinivas Rallapalli', 'Ajit Pratap Singh'],
    venue: 'IEEE PerCom Workshops 2023',
    venueType: 'workshop',
    year: 2023,
    pillarTag: 'Computer vision and multimodal learning',
    applications: ['Aerial and drone imagery', 'Civil infrastructure'],
    featured: false,
    abstract:
      'Presents a fast, lightweight UAV-based road image enhancement method for diverse low-visibility environments.',
    pdfUrl: null,
    pageUrl: null,
    codeUrl: null,
    bibtex: `@inproceedings{narang-etal-2023-percom-uav,
    title = "Fast and lightweight {UAV}-based road image enhancement under multiple Low-Visibility conditions",
    author = "Kapoor, Chaitanya and Warrier, Aadith and Singh, Mohit and Narang, Pratik and Puppala, Harish and Rallapalli, Srinivas and Singh, Ajit Pratap",
    booktitle = "IEEE International Conference on Pervasive Computing and Communications Workshops (PerCom Workshops)",
    year = "2023"
}`,
  },
  {
    id: 'hyperspectral-aerial-dehazing-wacv-2021',
    title: 'Domain-Aware Unsupervised Hyperspectral Reconstruction for Aerial Image Dehazing',
    authors: ['Aditya Mehta', 'Harsh Sinha', 'Murari Mandal', 'Pratik Narang'],
    venue: 'IEEE/CVF Winter Conference on Applications of Computer Vision (WACV 2021)',
    venueType: 'conference',
    year: 2021,
    coreRank: 'A',
    pillarTag: 'Computer vision and multimodal learning',
    applications: ['Aerial and drone imagery'],
    featured: false,
    abstract:
      'Proposes a domain-aware unsupervised hyperspectral reconstruction method for aerial image dehazing.',
    pdfUrl: null,
    pageUrl: null,
    codeUrl: null,
    bibtex: `@inproceedings{narang-etal-2021-wacv-dehazing,
    title = "Domain-Aware Unsupervised Hyperspectral Reconstruction for Aerial Image Dehazing",
    author = "Mehta, Aditya and Sinha, Harsh and Mandal, Murari and Narang, Pratik",
    booktitle = "Proceedings of the IEEE/CVF Winter Conference on Applications of Computer Vision (WACV)",
    year = "2021"
}`,
  },
  {
    id: 'visual-quality-hyperspectral-aaai-2021',
    title: 'Learning to Enhance Visual Quality via Hyperspectral Domain Mapping (Student Abstract)',
    authors: ['Harsh Sinha', 'Aditya Mehta', 'Murari Mandal', 'Pratik Narang'],
    venue: 'AAAI Conference on Artificial Intelligence (AAAI 2021)',
    venueType: 'conference',
    year: 2021,
    coreRank: 'A*',
    pillarTag: 'Computer vision and multimodal learning',
    featured: false,
    abstract:
      'Explores learning-based visual quality enhancement by mapping RGB imagery into the hyperspectral domain.',
    pdfUrl: null,
    pageUrl: null,
    codeUrl: null,
    bibtex: `@inproceedings{narang-etal-2021-aaai-hyperspectral,
    title = "Learning to Enhance Visual Quality via Hyperspectral Domain Mapping (Student Abstract)",
    author = "Sinha, Harsh and Mehta, Aditya and Mandal, Murari and Narang, Pratik",
    booktitle = "Proceedings of the AAAI Conference on Artificial Intelligence",
    year = "2021"
}`,
  },
  {
    id: 'aerial-instance-segmentation-dark-aaai-2021',
    title:
      'Improving aerial instance segmentation in the dark with self-supervised low light enhancement (Student Abstract)',
    authors: ['Prateek Garg', 'Murari Mandal', 'Pratik Narang'],
    venue: 'AAAI Conference on Artificial Intelligence (AAAI 2021)',
    venueType: 'conference',
    year: 2021,
    coreRank: 'A*',
    pillarTag: 'Computer vision and multimodal learning',
    applications: ['Aerial and drone imagery'],
    featured: false,
    abstract:
      'Improves aerial instance segmentation in dark conditions using self-supervised low-light image enhancement.',
    pdfUrl: null,
    pageUrl: null,
    codeUrl: null,
    bibtex: `@inproceedings{narang-etal-2021-aaai-aerial-seg,
    title = "Improving aerial instance segmentation in the dark with self-supervised low light enhancement (Student Abstract)",
    author = "Garg, Prateek and Mandal, Murari and Narang, Pratik",
    booktitle = "Proceedings of the AAAI Conference on Artificial Intelligence",
    year = "2021"
}`,
  },
  // --- From the 2026 Faculty Excellence Award application ---
  {
    id: 'uav-critical-infrastructure-iotm-2022',
    title: 'Deep Learning Enhanced UAV Imagery for Critical Infrastructure Protection',
    authors: ['Dwij Mehta', 'Aditya Mehta', 'Pratik Narang', 'Vinay Chamola', 'Sherali Zeadally'],
    venue: 'IEEE Internet of Things Magazine (IEEE IoT Magazine)',
    venueType: 'journal',
    year: 2022,
    pages: '30–34',
    quartile: 'Q1',
    pillarTag: 'Computer vision and multimodal learning',
    applications: ['Aerial and drone imagery', 'Civil infrastructure'],
    featured: false,
    pdfUrl: null,
    pageUrl: null,
    codeUrl: null,
    bibtex: `@article{mehta-2022-uav,
    title = "Deep Learning Enhanced UAV Imagery for Critical Infrastructure Protection",
    author = "Mehta, Dwij and Mehta, Aditya and Narang, Pratik and Chamola, Vinay and Zeadally, Sherali",
    journal = "IEEE Internet of Things Magazine",
    volume = "5",
    pages = "30--34",
    year = "2022"
}`,
  },
  {
    id: 'deraingan-mtap-2021',
    title: 'DerainGAN: Single image deraining using Wasserstein GAN',
    authors: ['Sahil Yadav', 'Aryan Mehra', 'Honnesh Rohmetra', 'Rahul Ratnakumar', 'Pratik Narang'],
    venue: 'Multimedia Tools and Applications (MTAP)',
    venueType: 'journal',
    year: 2021,
    pages: '36491–36507',
    quartile: 'Q1',
    pillarTag: 'Computer vision and multimodal learning',
    featured: false,
    pdfUrl: null,
    pageUrl: null,
    codeUrl: null,
    bibtex: `@article{yadav-2021-deraingan,
    title = "DerainGAN: Single image deraining using Wasserstein GAN",
    author = "Yadav, Sahil and Mehra, Aryan and Rohmetra, Honnesh and Ratnakumar, Rahul and Narang, Pratik",
    journal = "Multimedia Tools and Applications",
    volume = "80",
    pages = "36491--36507",
    year = "2021"
}`,
  },
  {
    id: 'search-rescue-3dcnn-pso-nca-2021',
    title: 'A hybrid approach for search and rescue using 3DCNN and PSO',
    authors: ['Balmukund Mishra', 'Deepak Garg', 'Pratik Narang', 'Vipul Mishra'],
    venue: 'Neural Computing and Applications',
    venueType: 'journal',
    year: 2021,
    pages: '10813–10827',
    quartile: 'Q1',
    pillarTag: 'Computer vision and multimodal learning',
    applications: ['Aerial and drone imagery', 'Public safety'],
    featured: false,
    pdfUrl: null,
    pageUrl: null,
    codeUrl: null,
    bibtex: `@article{mishra-2021-search,
    title = "A hybrid approach for search and rescue using 3DCNN and PSO",
    author = "Mishra, Balmukund and Garg, Deepak and Narang, Pratik and Mishra, Vipul",
    journal = "Neural Computing and Applications",
    volume = "33",
    pages = "10813--10827",
    year = "2021"
}`,
  },
  {
    id: 'drone-action-recognition-drones-2021',
    title: 'Background invariant faster motion modeling for drone action recognition',
    authors: ['Ketan Kotecha', 'Deepak Garg', 'Balmukund Mishra', 'Pratik Narang', 'Vipul Kumar Mishra'],
    venue: 'Drones',
    venueType: 'journal',
    year: 2021,
    pages: '87',
    quartile: 'Q1',
    pillarTag: 'Computer vision and multimodal learning',
    applications: ['Aerial and drone imagery'],
    featured: false,
    pdfUrl: null,
    pageUrl: null,
    codeUrl: null,
    bibtex: `@article{kotecha-2021-drone,
    title = "Background invariant faster motion modeling for drone action recognition",
    author = "Kotecha, Ketan and Garg, Deepak and Mishra, Balmukund and Narang, Pratik and Mishra, Vipul Kumar",
    journal = "Drones",
    volume = "5",
    pages = "87",
    year = "2021"
}`,
  },
  {
    id: 'theianet-jvcir-2021',
    title: 'TheiaNet: Towards fast and inexpensive CNN design choices for image dehazing',
    authors: ['Aryan Mehra', 'Pratik Narang', 'Murari Mandal'],
    venue: 'Journal of Visual Communication and Image Representation (JVCIR)',
    venueType: 'journal',
    year: 2021,
    pages: '103137',
    quartile: 'Q1',
    pillarTag: 'Computer vision and multimodal learning',
    featured: false,
    pdfUrl: null,
    pageUrl: null,
    codeUrl: null,
    bibtex: `@article{mehra-2021-theianet,
    title = "TheiaNet: Towards fast and inexpensive CNN design choices for image dehazing",
    author = "Mehra, Aryan and Narang, Pratik and Mandal, Murari",
    journal = "Journal of Visual Communication and Image Representation",
    volume = "77",
    pages = "103137",
    year = "2021"
}`,
  },
  {
    id: 'uav-object-detection-ieee-network-2021',
    title: 'AI-enabled Object Detection in UAVs: Challenges, Design Choices, and Research Directions',
    authors: ['Ayush Jain', 'Ramprasad Rohit', 'Pratik Narang', 'Murari Mandal', 'Vinay Chamola', 'F. Richard Yu', 'Mohsen Guizani'],
    venue: 'IEEE Network',
    venueType: 'journal',
    year: 2021,
    pages: '129–135',
    quartile: 'Q1',
    pillarTag: 'Computer vision and multimodal learning',
    applications: ['Aerial and drone imagery'],
    featured: false,
    pdfUrl: null,
    pageUrl: null,
    codeUrl: null,
    bibtex: `@article{jain-2021-uav,
    title = "AI-enabled Object Detection in UAVs: Challenges, Design Choices, and Research Directions",
    author = "Jain, Ayush and Rohit, Ramprasad and Narang, Pratik and Mandal, Murari and Chamola, Vinay and Yu, F. Richard and Guizani, Mohsen",
    journal = "IEEE Network",
    volume = "35",
    pages = "129--135",
    year = "2021"
}`,
  },
  {
    id: 'echofaked-nca-2021',
    title: 'EchoFakeD: improving fake news detection in social media with an efficient deep neural network',
    authors: ['Rohit Kumar Kaliyar', 'Anurag Goswami', 'Pratik Narang'],
    venue: 'Neural Computing and Applications',
    venueType: 'journal',
    year: 2021,
    pages: '8597–8613',
    quartile: 'Q1',
    pillarTag: 'Natural language processing',
    secondaryPillarTag: 'Security and digital forensics',
    applications: ['Misinformation and synthetic media'],
    featured: false,
    pdfUrl: null,
    pageUrl: 'https://doi.org/10.1007/s00521-020-05611-1',
    codeUrl: null,
    bibtex: `@article{kaliyar-2021-echofaked,
    title = "EchoFakeD: improving fake news detection in social media with an efficient deep neural network",
    author = "Kaliyar, Rohit Kumar and Goswami, Anurag and Narang, Pratik",
    journal = "Neural Computing and Applications",
    volume = "33",
    pages = "8597--8613",
    year = "2021"
}`,
  },
  {
    id: 'deepfake-tensor-decomposition-jsc-2021',
    title: 'DeepFakE: improving fake news detection using tensor decomposition-based deep neural network',
    authors: ['Rohit Kumar Kaliyar', 'Anurag Goswami', 'Pratik Narang'],
    venue: 'The Journal of Supercomputing',
    venueType: 'journal',
    year: 2021,
    pages: '1015–1037',
    quartile: 'Q2',
    pillarTag: 'Natural language processing',
    secondaryPillarTag: 'Security and digital forensics',
    applications: ['Misinformation and synthetic media'],
    featured: false,
    pdfUrl: null,
    pageUrl: null,
    codeUrl: null,
    bibtex: `@article{kaliyar-2021-deepfake,
    title = "DeepFakE: improving fake news detection using tensor decomposition-based deep neural network",
    author = "Kaliyar, Rohit Kumar and Goswami, Anurag and Narang, Pratik",
    journal = "The Journal of Supercomputing",
    volume = "77",
    pages = "1015--1037",
    year = "2021"
}`,
  },
  {
    id: 'isdnet-toit-2020',
    title: 'ISDNet: AI-enabled instance segmentation of aerial scenes for smart cities',
    authors: ['Prateek Garg', 'Anirudh Srinivasan Chakravarthy', 'Murari Mandal', 'Pratik Narang', 'Vinay Chamola', 'Mohsen Guizani'],
    venue: 'ACM Transactions on Internet Technology (ACM TOIT)',
    venueType: 'journal',
    year: 2020,
    pages: '1–18',
    quartile: 'Q1',
    pillarTag: 'Computer vision and multimodal learning',
    applications: ['Aerial and drone imagery'],
    featured: false,
    pdfUrl: null,
    pageUrl: null,
    codeUrl: null,
    bibtex: `@article{garg-2020-isdnet,
    title = "ISDNet: AI-enabled instance segmentation of aerial scenes for smart cities",
    author = "Garg, Prateek and Chakravarthy, Anirudh Srinivasan and Mandal, Murari and Narang, Pratik and Chamola, Vinay and Guizani, Mohsen",
    journal = "ACM Transactions on Internet Technology",
    volume = "1",
    pages = "1--18",
    year = "2020"
}`,
  },
  {
    id: 'fndnet-csr-2020',
    title: 'FNDNet – a deep convolutional neural network for fake news detection',
    authors: ['Rohit Kumar Kaliyar', 'Anurag Goswami', 'Pratik Narang', 'Soumendu Sinha'],
    venue: 'Cognitive Systems Research',
    venueType: 'journal',
    year: 2020,
    pages: '32–44',
    quartile: 'Q2',
    pillarTag: 'Natural language processing',
    secondaryPillarTag: 'Security and digital forensics',
    applications: ['Misinformation and synthetic media'],
    featured: false,
    pdfUrl: null,
    pageUrl: null,
    codeUrl: null,
    bibtex: `@article{kaliyar-2020-fndnet,
    title = "FNDNet – a deep convolutional neural network for fake news detection",
    author = "Kaliyar, Rohit Kumar and Goswami, Anurag and Narang, Pratik and Sinha, Soumendu",
    journal = "Cognitive Systems Research",
    volume = "61",
    pages = "32--44",
    year = "2020"
}`,
  },
  {
    id: 'deep3dscan-iet-2020',
    title: 'Deep3DSCan: Deep residual network and morphological descriptor based framework for lung cancer classification and 3D segmentation',
    authors: ['Gaurang Bansal', 'Vinay Chamola', 'Pratik Narang', 'Subham Kumar', 'Sundaresan Raman'],
    venue: 'IET Image Processing',
    venueType: 'journal',
    year: 2020,
    pages: '1240–1247',
    quartile: 'Q2',
    pillarTag: 'Computer vision and multimodal learning',
    applications: ['Healthcare'],
    featured: false,
    pdfUrl: null,
    pageUrl: null,
    codeUrl: null,
    bibtex: `@article{bansal-2020-deep3dscan,
    title = "Deep3DSCan: Deep residual network and morphological descriptor based framework for lung cancer classification and 3D segmentation",
    author = "Bansal, Gaurang and Chamola, Vinay and Narang, Pratik and Kumar, Subham and Raman, Sundaresan",
    journal = "IET Image Processing",
    volume = "14",
    pages = "1240--1247",
    year = "2020"
}`,
  },
  {
    id: 'drone-extreme-low-visibility-icaart-2023',
    title: 'Drone Surveillance in Extreme Low Visibility Conditions',
    authors: ['Prachi Agrawal', 'Anant Verma', 'Pratik Narang'],
    venue: 'International Conference on Agents and Artificial Intelligence (ICAART 2023)',
    venueType: 'conference',
    year: 2023,
    pages: '658–664',
    coreRank: 'B',
    pillarTag: 'Computer vision and multimodal learning',
    applications: ['Aerial and drone imagery'],
    featured: false,
    pdfUrl: null,
    pageUrl: null,
    codeUrl: null,
    bibtex: `@inproceedings{agrawal-2023-drone,
    title = "Drone Surveillance in Extreme Low Visibility Conditions",
    author = "Agrawal, Prachi and Verma, Anant and Narang, Pratik",
    booktitle = "Proceedings of the 15th International Conference on Agents and Artificial Intelligence (ICAART)",
    pages = "658--664",
    year = "2023"
}`,
  },
  {
    id: 'infer-icaart-2023',
    title: 'InFER: A Multi-Ethnic Indian Facial Expression Recognition Dataset',
    authors: ['Syed Sameen Ahmad Rizvi', 'Preyansh Agrawal', 'Jagat Sesh Challa', 'Pratik Narang'],
    venue: 'International Conference on Agents and Artificial Intelligence (ICAART 2023)',
    venueType: 'conference',
    year: 2023,
    pages: '550–557',
    coreRank: 'B',
    pillarTag: 'Computer vision and multimodal learning',
    featured: false,
    pdfUrl: null,
    pageUrl: null,
    codeUrl: null,
    bibtex: `@inproceedings{rizvi-2023-infer,
    title = "InFER: A Multi-Ethnic Indian Facial Expression Recognition Dataset",
    author = "Rizvi, Syed Sameen Ahmad and Agrawal, Preyansh and Challa, Jagat Sesh and Narang, Pratik",
    booktitle = "Proceedings of the 15th International Conference on Agents and Artificial Intelligence (ICAART)",
    pages = "550--557",
    year = "2023"
}`,
  },
  {
    id: 'uav-pavement-imagery-mipr-2023',
    title: 'Attention-enabled Deep Neural Network for Enhancing UAV-Captured Pavement Imagery in Poor Visibility',
    authors: ['Chaitanya Kapoor', 'Aadith Warrier', 'Mohit Singh', 'Pratik Narang', 'Harish Puppala', 'Srinivas Rallapalli', 'Ajit Pratap Singh'],
    venue: 'IEEE International Conference on Multimedia Information Processing and Retrieval (MIPR 2023)',
    venueType: 'conference',
    year: 2023,
    pages: '1–4',
    pillarTag: 'Computer vision and multimodal learning',
    applications: ['Aerial and drone imagery', 'Civil infrastructure'],
    featured: false,
    pdfUrl: null,
    pageUrl: null,
    codeUrl: null,
    bibtex: `@inproceedings{kapoor-2023-uav,
    title = "Attention-enabled Deep Neural Network for Enhancing UAV-Captured Pavement Imagery in Poor Visibility",
    author = "Kapoor, Chaitanya and Warrier, Aadith and Singh, Mohit and Narang, Pratik and Puppala, Harish and Rallapalli, Srinivas and Singh, Ajit Pratap",
    booktitle = "IEEE International Conference on Multimedia Information Processing and Retrieval (MIPR)",
    pages = "1--4",
    year = "2023"
}`,
  },
  {
    id: 'mfdn-tencon-2022',
    title: 'MFDN: Multiception Feature Distillation Network',
    authors: ['Syed Sameen Ahmad Rizvi', 'Usneek Singh', 'Pratik Narang'],
    venue: 'IEEE Region 10 Conference (TENCON 2022)',
    venueType: 'conference',
    year: 2022,
    pages: '1–6',
    coreRank: 'C',
    pillarTag: 'Computer vision and multimodal learning',
    featured: false,
    pdfUrl: null,
    pageUrl: null,
    codeUrl: null,
    bibtex: `@inproceedings{rizvi-2022-mfdn,
    title = "MFDN: Multiception Feature Distillation Network",
    author = "Rizvi, Syed Sameen Ahmad and Singh, Usneek and Narang, Pratik",
    booktitle = "IEEE Region 10 Conference (TENCON)",
    pages = "1--6",
    year = "2022"
}`,
  },
  {
    id: 'eraisnet-tencon-2022',
    title: 'EraisNET: An Optical Flow based 3D ConvNET for Erasing Obstructions',
    authors: ['Syed Sameen Ahmad Rizvi', 'Arpit Kumar', 'Amitesh Singh Rajput', 'Pratik Narang'],
    venue: 'IEEE Region 10 Conference (TENCON 2022)',
    venueType: 'conference',
    year: 2022,
    pages: '1–6',
    coreRank: 'C',
    pillarTag: 'Computer vision and multimodal learning',
    featured: false,
    pdfUrl: null,
    pageUrl: null,
    codeUrl: null,
    bibtex: `@inproceedings{rizvi-2022-eraisnet,
    title = "EraisNET: An Optical Flow based 3D ConvNET for Erasing Obstructions",
    author = "Rizvi, Syed Sameen Ahmad and Kumar, Arpit and Rajput, Amitesh Singh and Narang, Pratik",
    booktitle = "IEEE Region 10 Conference (TENCON)",
    pages = "1--6",
    year = "2022"
}`,
  },
  {
    id: 'ntire-2022-efficient-sr',
    title: 'NTIRE 2022 Challenge on Efficient Super-Resolution: Methods and Results',
    authors: ['Yawei Li', 'Kai Zhang', 'Radu Timofte', 'Luc Van Gool', '…', 'Pratik Narang', 'et al.'],
    venue: 'IEEE/CVF Conference on Computer Vision and Pattern Recognition Workshops (CVPRW 2022)',
    venueType: 'workshop',
    year: 2022,
    pages: '1061–1101',
    pillarTag: 'Computer vision and multimodal learning',
    featured: false,
    pdfUrl: null,
    pageUrl: null,
    codeUrl: null,
    bibtex: `@inproceedings{li-2022-ntire,
    title = "NTIRE 2022 Challenge on Efficient Super-Resolution: Methods and Results",
    author = "Li, Yawei and Zhang, Kai and Timofte, Radu and Gool, Luc Van and Narang, Pratik and others",
    booktitle = "IEEE/CVF Conference on Computer Vision and Pattern Recognition Workshops (CVPRW)",
    pages = "1061--1101",
    year = "2022"
}`,
  },
  {
    id: 'fake-news-covid-dataset-icaart-2021',
    title: 'A Hybrid Model for Effective Fake News Detection with a Novel COVID-19 Dataset',
    authors: ['Rohit Kumar Kaliyar', 'Anurag Goswami', 'Pratik Narang'],
    venue: 'International Conference on Agents and Artificial Intelligence (ICAART 2021)',
    venueType: 'conference',
    year: 2021,
    coreRank: 'B',
    pillarTag: 'Natural language processing',
    secondaryPillarTag: 'Security and digital forensics',
    applications: ['Misinformation and synthetic media'],
    featured: false,
    pdfUrl: null,
    pageUrl: null,
    codeUrl: null,
    bibtex: `@inproceedings{kaliyar-2021-fake,
    title = "A Hybrid Model for Effective Fake News Detection with a Novel COVID-19 Dataset",
    author = "Kaliyar, Rohit Kumar and Goswami, Anurag and Narang, Pratik",
    booktitle = "Proceedings of the 13th International Conference on Agents and Artificial Intelligence (ICAART)",
    year = "2021"
}`,
  },
  {
    id: 'mcnnet-cods-comad-2021',
    title: 'MCNNet: generalizing fake news detection with a multichannel convolutional neural network using a novel COVID-19 dataset',
    authors: ['Rohit Kumar Kaliyar', 'Anurag Goswami', 'Pratik Narang'],
    venue: 'ACM India Joint International Conference on Data Science and Management of Data (CODS-COMAD 2021)',
    venueType: 'conference',
    year: 2021,
    pages: '437',
    pillarTag: 'Natural language processing',
    secondaryPillarTag: 'Security and digital forensics',
    applications: ['Misinformation and synthetic media'],
    featured: false,
    pdfUrl: null,
    pageUrl: null,
    codeUrl: null,
    bibtex: `@inproceedings{kaliyar-2021-mcnnet,
    title = "MCNNet: generalizing fake news detection with a multichannel convolutional neural network using a novel COVID-19 dataset",
    author = "Kaliyar, Rohit Kumar and Goswami, Anurag and Narang, Pratik",
    booktitle = "Proceedings of the 3rd ACM India Joint International Conference on Data Science and Management of Data (CODS-COMAD)",
    pages = "437",
    year = "2021"
}`,
  },
  {
    id: 'deblurrl-cvip-2020',
    title: 'DeblurRL: Image Deblurring with Deep Reinforcement Learning',
    authors: ['Jai Singhal', 'Pratik Narang'],
    venue: 'International Conference on Computer Vision and Image Processing (CVIP 2020)',
    venueType: 'conference',
    year: 2021,
    pages: '445–454',
    pillarTag: 'Computer vision and multimodal learning',
    secondaryPillarTag: 'Reinforcement learning and trustworthy AI',
    featured: false,
    pdfUrl: null,
    pageUrl: null,
    codeUrl: null,
    bibtex: `@inproceedings{singhal-2021-deblurrl,
    title = "DeblurRL: Image Deblurring with Deep Reinforcement Learning",
    author = "Singhal, Jai and Narang, Pratik",
    booktitle = "International Conference on Computer Vision and Image Processing (CVIP)",
    pages = "445--454",
    year = "2021"
}`,
  },
  {
    id: 'aim-2020-extreme-inpainting',
    title: 'AIM 2020 Challenge on Image Extreme Inpainting',
    authors: ['Evangelos Ntavelis', 'Andrés Romero', 'Siavash Bigdeli', 'Radu Timofte', 'Zheng Hui', '…', 'Pratik Narang', 'Murari Mandal', 'Pranjal Singh Chauhan', 'et al.'],
    venue: 'European Conference on Computer Vision Workshops (ECCVW 2020)',
    venueType: 'workshop',
    year: 2021,
    pages: '716–741',
    pillarTag: 'Computer vision and multimodal learning',
    featured: false,
    pdfUrl: null,
    pageUrl: null,
    codeUrl: null,
    bibtex: `@inproceedings{ntavelis-2021-aim,
    title = "AIM 2020 Challenge on Image Extreme Inpainting",
    author = "Ntavelis, Evangelos and Romero, Andrés and Bigdeli, Siavash and Timofte, Radu and Hui, Zheng and Narang, Pratik and Mandal, Murari and Chauhan, Pranjal Singh and others",
    booktitle = "European Conference on Computer Vision Workshops (ECCVW)",
    pages = "716--741",
    year = "2021"
}`,
  },
  {
    id: 'visdrone-det2020',
    title: 'VisDrone-DET2020: The Vision Meets Drone Object Detection in Image Challenge Results',
    authors: ['Dawei Du', 'Longyin Wen', 'Pengfei Zhu', 'Heng Fan', 'Qinghua Hu', '…', 'Murari Mandal', 'Petros Daras', 'Pratik Narang', 'Qiong Liu', 'et al.'],
    venue: 'European Conference on Computer Vision Workshops (ECCVW 2020)',
    venueType: 'workshop',
    year: 2020,
    pages: '692–712',
    pillarTag: 'Computer vision and multimodal learning',
    applications: ['Aerial and drone imagery'],
    featured: false,
    pdfUrl: null,
    pageUrl: null,
    codeUrl: null,
    bibtex: `@inproceedings{du-2020-visdrone,
    title = "VisDrone-DET2020: The Vision Meets Drone Object Detection in Image Challenge Results",
    author = "Du, Dawei and Wen, Longyin and Zhu, Pengfei and Fan, Heng and Hu, Qinghua and Mandal, Murari and Daras, Petros and Narang, Pratik and Liu, Qiong and others",
    booktitle = "European Conference on Computer Vision Workshops (ECCVW)",
    pages = "692--712",
    year = "2020"
}`,
  },
  {
    id: 'hidegan-cvprw-2020',
    title: 'HIDeGan: A Hyperspectral-Guided Image Dehazing GAN',
    authors: ['Aditya Mehta', 'Harsh Sinha', 'Pratik Narang', 'Murari Mandal'],
    venue: 'IEEE/CVF Conference on Computer Vision and Pattern Recognition Workshops (CVPRW 2020)',
    venueType: 'workshop',
    year: 2020,
    pages: '212–213',
    pillarTag: 'Computer vision and multimodal learning',
    featured: false,
    pdfUrl: null,
    pageUrl: null,
    codeUrl: null,
    bibtex: `@inproceedings{mehta-2020-hidegan,
    title = "HIDeGan: A Hyperspectral-Guided Image Dehazing GAN",
    author = "Mehta, Aditya and Sinha, Harsh and Narang, Pratik and Mandal, Murari",
    booktitle = "IEEE/CVF Conference on Computer Vision and Pattern Recognition Workshops (CVPRW)",
    pages = "212--213",
    year = "2020"
}`,
  },
  {
    id: 'ntire-2020-nonhomogeneous-dehazing',
    title: 'NTIRE 2020 Challenge on Nonhomogeneous Dehazing',
    authors: ['Codruta O. Ancuti', 'Cosmin Ancuti', 'Florin-Alexandru Vasluianu', 'Radu Timofte', 'Jing Liu', '…', 'Pratik Narang', 'Aryan Mehra', 'Navaneeth Raghunath', 'Murari Mandal', 'et al.'],
    venue: 'IEEE/CVF Conference on Computer Vision and Pattern Recognition Workshops (CVPRW 2020)',
    venueType: 'workshop',
    year: 2020,
    pages: '490–491',
    pillarTag: 'Computer vision and multimodal learning',
    featured: false,
    pdfUrl: null,
    pageUrl: null,
    codeUrl: null,
    bibtex: `@inproceedings{ancuti-2020-ntire,
    title = "NTIRE 2020 Challenge on Nonhomogeneous Dehazing",
    author = "Ancuti, Codruta O. and Ancuti, Cosmin and Vasluianu, Florin-Alexandru and Timofte, Radu and Liu, Jing and Narang, Pratik and Mehra, Aryan and Raghunath, Navaneeth and Mandal, Murari and others",
    booktitle = "IEEE/CVF Conference on Computer Vision and Pattern Recognition Workshops (CVPRW)",
    pages = "490--491",
    year = "2020"
}`,
  },
  {
    id: 'multiclass-fake-news-iacc-2019',
    title: 'Multiclass fake news detection using ensemble machine learning',
    authors: ['Rohit Kumar Kaliyar', 'Anurag Goswami', 'Pratik Narang'],
    venue: 'IEEE International Conference on Advanced Computing (IACC 2019)',
    venueType: 'conference',
    year: 2019,
    pages: '103–107',
    pillarTag: 'Natural language processing',
    secondaryPillarTag: 'Security and digital forensics',
    applications: ['Misinformation and synthetic media'],
    featured: false,
    pdfUrl: null,
    pageUrl: null,
    codeUrl: null,
    bibtex: `@inproceedings{kaliyar-2019-multiclass,
    title = "Multiclass fake news detection using ensemble machine learning",
    author = "Kaliyar, Rohit Kumar and Goswami, Anurag and Narang, Pratik",
    booktitle = "IEEE 9th International Conference on Advanced Computing (IACC)",
    pages = "103--107",
    year = "2019"
}`,
  },
  {
    id: 'sms-spam-filtering-iacc-2018',
    title: 'SMS Spam Filtering on Multiple Background Datasets Using Machine Learning Techniques: A Novel Approach',
    authors: ['Rohit Kumar Kaliyar', 'Pratik Narang', 'Anurag Goswami'],
    venue: 'IEEE International Advance Computing Conference (IACC 2018)',
    venueType: 'conference',
    year: 2018,
    pages: '59–65',
    pillarTag: 'Natural language processing',
    secondaryPillarTag: 'Security and digital forensics',
    applications: ['Cybersecurity'],
    featured: false,
    pdfUrl: null,
    pageUrl: null,
    codeUrl: null,
    bibtex: `@inproceedings{kaliyar-2018-sms,
    title = "SMS Spam Filtering on Multiple Background Datasets Using Machine Learning Techniques: A Novel Approach",
    author = "Kaliyar, Rohit Kumar and Narang, Pratik and Goswami, Anurag",
    booktitle = "IEEE 8th International Advance Computing Conference (IACC)",
    pages = "59--65",
    year = "2018"
}`,
  },

];

// ============================================================================
// 4. Ongoing Projects (Public Site View — No Grant Amounts)
// ============================================================================

export const projects: readonly Project[] = [
  {
    id: 'ai-ml-investigation-conviction-rate',
    title:
      'Leveraging Artificial Intelligence and Machine Learning for Effective Investigation and Improvement of Conviction Rate',
    agency: 'Gujarat Police, Government of Gujarat',
    duration: 'April 2026–March 2027',
    status: 'ongoing',
    role: 'PI',
    pillarTag: 'Natural language processing',
    applications: ['Law enforcement'],
    summary: 'Draft placeholder — detailed public description requires faculty confirmation.',
    imagePath: null,
  },
  {
    id: 'resilient-iot-federated-learning-generative-ai-security-agents',
    title: 'Toward Resilient IoT: Federated Learning with Generative AI Security Agents',
    agency: 'ANRF',
    duration: 'April 2026–March 2029',
    status: 'ongoing',
    role: 'Co-PI',
    pillarTag: 'Security and digital forensics',
    secondaryPillarTag: 'Reinforcement learning and trustworthy AI',
    applications: ['Cybersecurity'],
    summary: 'Draft placeholder — detailed public description requires faculty confirmation.',
    imagePath: null,
  },
  {
    id: 'sentiment-business-recommendations-llms',
    title: 'Sentiment-based Business Recommendations using Large Language Models',
    agency: 'BirdEye',
    duration: 'March 2024–March 2027',
    status: 'ongoing',
    role: 'PI',
    pillarTag: 'Natural language processing',
    applications: ['Customer feedback analysis'],
    summary: 'Draft placeholder — detailed public description requires faculty confirmation.',
    imagePath: null,
  },
  {
    id: 'kwikpic-emotion-demographics',
    title: 'Enhancing Emotion and Demographic Inference for Low-resolution Video Feeds in the Indian Context',
    agency: 'Kwikpic AI Solutions',
    duration: 'Completed January 2024',
    status: 'completed',
    role: 'PI',
    pillarTag: 'Computer vision and multimodal learning',
    applications: [],
    summary: '',
    imagePath: null,
  },
  {
    id: 'nrida-pmgsy-roads',
    title: 'AI-enabled Remote Health Assessment of PMGSY Roads',
    agency: 'NRIDA, Ministry of Rural Development, Government of India',
    duration: 'Completed December 2023',
    status: 'completed',
    role: 'PI',
    pillarTag: 'Computer vision and multimodal learning',
    applications: ['Civil infrastructure'],
    summary: '',
    imagePath: null,
  },
  {
    id: 'sici-autonomous-vehicles',
    title: 'AI-enabled Security Provisioning and Vehicular Vision Innovations for Autonomous Vehicles',
    agency: 'Shastri Indo-Canadian Institute (SICI)',
    duration: 'Completed 2023',
    status: 'completed',
    role: 'Co-PI',
    pillarTag: 'Security and digital forensics',
    secondaryPillarTag: 'Computer vision and multimodal learning',
    applications: ['Cybersecurity', 'Connected and autonomous vehicles'],
    summary: '',
    imagePath: null,
  },
  {
    id: 'artpark-drone-low-visibility',
    title: 'Enhancing Drone-based Surveillance in Low-visibility Conditions',
    agency: 'ARTPARK, IISc Bengaluru',
    duration: 'Completed August 2022',
    status: 'completed',
    role: 'PI',
    pillarTag: 'Computer vision and multimodal learning',
    applications: ['Aerial and drone imagery'],
    summary: '',
    imagePath: null,
  },
];

// ============================================================================
// 5. People (Grouped by PI, PhD, ResearchAssistants, Masters, Undergraduates, Alumni)
// ============================================================================

// ============================================================================
// Datasets (shown on the Datasets, code and demos page; add url once released)
// ============================================================================

export const datasets: readonly Dataset[] = [
  {
    id: 'infer-plus-plus',
    name: 'InFER++',
    description: 'Real-world Indian facial expression dataset.',
    relatedPublicationId: 'infer-plus-plus-2024',
    url: null,
  },
  {
    id: 'infer',
    name: 'InFER',
    description: 'Multi-ethnic Indian facial expression recognition dataset.',
    relatedPublicationId: 'infer-icaart-2023',
    url: null,
  },
  {
    id: 'praxis',
    name: 'PRAXIS',
    description: 'Benchmark covering 68 industries for pragmatic-form bias in suggestion mining.',
    relatedPublicationId: 'praxis-2026',
    url: null,
  },
  {
    id: 'covid-fake-news',
    name: 'COVID-19 fake news dataset',
    description: 'Fake news dataset on COVID-19, introduced with our hybrid fake news detection model.',
    relatedPublicationId: 'fake-news-covid-dataset-icaart-2021',
    url: null,
  },
];

export const people: PeopleByGroup = {
  PI: [
    {
      id: 'pratik-narang',
      slug: 'pratik-narang',
      name: 'Prof. Pratik Narang',
      group: 'PI',
      role: 'Associate Professor, Department of CSIS, BITS Pilani · IEEE Senior Member',
      photoPath: 'images/team/pratik-narang.jpg',
      isPlaceholderPhoto: false,
      bio: 'Pratik Narang is an Associate Professor in the Department of CSIS at BITS Pilani and a Senior Member of IEEE. He works on machine learning for cybersecurity, computer vision and healthcare. He has led sponsored research projects funded by the Government of India and by industry, and collaborates with NUS, UIC, IBM, NVIDIA and Birdeye.',
      interests: [
        'Artificial intelligence',
        'Machine learning',
        'Cybersecurity',
        'Computer vision',
        'Healthcare',
      ],
      links: {
        email: 'pratik.narang@pilani.bits-pilani.ac.in',
        googleScholar: 'https://scholar.google.com/citations?hl=en&user=YyCGRO8AAAAJ',
        linkedin: 'https://www.linkedin.com/in/pratik-narang/',
      },
      experience: [
        { period: '2023–present', role: 'Associate Professor', organization: 'BITS Pilani' },
        { period: '2018–2023', role: 'Assistant Professor', organization: 'BITS Pilani' },
        {
          period: '2017–2018',
          role: 'Assistant Professor',
          organization: 'Bennett University, U.P.',
        },
        {
          period: '2016',
          role: 'Postdoctoral Researcher',
          organization: 'National University of Singapore',
        },
        {
          period: '2014',
          role: 'Visiting Researcher',
          organization: 'New York University Abu Dhabi',
        },
      ],
      awards: [
        "Vice-Chancellor's Award (2024), BITS Pilani, for a highly cited research paper in the last 5 years",
        'NVIDIA Academic GPU Grant (Aug 2018), for research in AI and Cybersecurity (one Titan Xp GPU)',
      ],
      administration: [
        'Convener, AI Strategy Development Committee (Institute-wide), May 2025 onwards',
        'Member, Departmental Research Committee, Dept. of CSIS, Sep 2024 onwards',
        'Member, Departmental Committee on Academics, Dept. of CSIS, Sep 2022–2024',
        'Nucleus Member, Sponsored Research and Consultancy Division, July 2020–June 2022',
        'Faculty Advisor, Google Developer Student Club',
        'Campus Facilitator and Certified Trainer, Google Cloud Readiness Program',
      ],
      metrics: {
        googleScholarCitations: 6729,
        googleScholarHIndex: 29,
        scopusCitations: 3364,
        scopusHIndex: 25,
        totalPublicationsLabel: '50+ publications',
        indexedJournals: { q1: 25, q2: 5, q3: 2 },
        coreConferences: { aStar: 6, a: 2, b: 5, c: 2 },
      },
      publicationIds: [
        'praxis-2026',
        'certified-cost-optimal-triage-2026',
        'reviewsense-2026',
        'hybrid-supervised-llm-suggestion-mining-2026',
        'gems-tmlr-2026',
        'fast-ids',
        'fedlitecan-2026',
        'fedsecureformer-2026',
        'affectsrnet-2026',
        'infer-plus-plus-2024',
        'slem-music-genres-2024',
        'vadgan-2024',
        'agd-net-2024',
        'vqa-wheat-rust-2024',
        'ai-remote-monitoring-covid19-2023',
        'universal-metric-synthetic-tabular-2022',
        'generalized-fake-news-detection-2022',
        'low-light-uav-enhancement-2022',
        'dronesegnet-2022',
        'aenet-2022',
        'fakebert-2021',
        'reviewnet-2020',
        'drone-surveillance-disaster-2020',
        'exposing-deepfakes-hyperspectral-2026',
        'ldfacenet-2024',
        'balancing-scales-fer-2024',
        'fair-fer-2024',
        'lvrnet-2023',
        'uav-road-enhancement-percom-2023',
        'hyperspectral-aerial-dehazing-wacv-2021',
        'visual-quality-hyperspectral-aaai-2021',
        'aerial-instance-segmentation-dark-aaai-2021',
      ],
    },
  ],
  PhD: [
    {
      id: 'kartikey-bhandari',
      slug: 'kartikey-bhandari',
      name: 'Kartikey Singh Bhandari',
      group: 'PhD',
      role: 'PhD Student',
      photoPath: 'images/team/kartikey.jpeg',
      isPlaceholderPhoto: false,
      links: {
        email: 'p20241006@pilani.bits-pilani.ac.in',
        linkedin: 'https://www.linkedin.com/in/kartikeybhandari/',
      },
      publicationIds: ['reviewsense-2026', 'gems-tmlr-2026', 'beyond-sentiment-2026', 'overlap-trust-region-2026'],
    },
    {
      id: 'aniket-upadhyay',
      slug: 'aniket-upadhyay',
      name: 'Aniket Upadhyay',
      group: 'PhD',
      role: 'PhD Student',
      photoPath: null,
      isPlaceholderPhoto: true,
      publicationIds: [
        'praxis-2026',
        'certified-cost-optimal-triage-2026',
        'hybrid-supervised-llm-suggestion-mining-2026',
      ],
    },
  ],
  ResearchAssistants: [
    {
      id: 'archit-agrawal',
      slug: 'archit-agrawal',
      name: 'Archit Agrawal',
      group: 'ResearchAssistants',
      role: 'Research Assistant',
      photoPath: 'images/team/archit.jpeg',
      isPlaceholderPhoto: false,
      links: { linkedin: 'https://www.linkedin.com/in/archit-agrawal-019040196/' },
      publicationIds: ['beyond-sentiment-2026'],
    },
    {
      id: 'aakash-trivedi',
      slug: 'aakash-trivedi',
      name: 'Aakash Trivedi',
      group: 'ResearchAssistants',
      role: 'Research Assistant',
      photoPath: 'images/team/aakash.jpeg',
      isPlaceholderPhoto: false,
      links: { linkedin: 'https://www.linkedin.com/in/aakash-trivedi-at007052000/' },
      publicationIds: [
        'praxis-2026',
        'certified-cost-optimal-triage-2026',
        'hybrid-supervised-llm-suggestion-mining-2026',
      ],
    },
  ],
  Masters: [],
  Undergraduates: [
    {
      id: 'amey-gupta',
      slug: 'amey-gupta',
      name: 'Amey Gupta',
      group: 'Undergraduates',
      role: 'Student Researcher',
      photoPath: 'images/team/amey.jpeg',
      isPlaceholderPhoto: false,
      links: {
        linkedin: 'https://www.linkedin.com/in/amey-gupta-b568971b8/',
      },
      publicationIds: [],
    },
    {
      id: 'raghav-bhootra',
      slug: 'raghav-bhootra',
      name: 'Raghav Bhootra',
      group: 'Undergraduates',
      role: 'Student Researcher',
      photoPath: 'images/team/raghav.jpeg',
      isPlaceholderPhoto: false,
      links: {
        email: 'f20230980@pilani.bits-pilani.ac.in',
      },
      publicationIds: [],
    },
    {
      id: 'sumit-kumar',
      slug: 'sumit-kumar',
      name: 'Sumit Kumar',
      group: 'Undergraduates',
      role: 'Student Researcher',
      photoPath: 'images/team/sumit.jpeg',
      isPlaceholderPhoto: false,
      links: {
        googleScholar: 'https://scholar.google.com/citations?user=_ux26EkAAAAJ&hl=en',
        linkedin: 'https://www.linkedin.com/in/sumitkumarbeniwal/',
      },
      publicationIds: [],
    },
    {
      id: 'yashvee-gupta',
      slug: 'yashvee-gupta',
      name: 'Yashvee Gupta',
      group: 'Undergraduates',
      role: 'Student Researcher',
      photoPath: 'images/team/yashvee.jpeg',
      isPlaceholderPhoto: false,
      links: {
        email: 'f20230578@pilani.bits-pilani.ac.in',
        linkedin: 'https://www.linkedin.com/in/yashvee-gupta-146619277/',
      },
      publicationIds: [],
    },
    {
      id: 'swarnim-chaudhary',
      slug: 'swarnim-chaudhary',
      name: 'Swarnim Chaudhary',
      group: 'Undergraduates',
      role: 'Student Researcher',
      photoPath: null,
      isPlaceholderPhoto: true,
      links: {
        email: 'f20231040@pilani.bits-pilani.ac.in',
        googleScholar: 'https://scholar.google.com/citations?user=8ylaiIwAAAAJ&hl=en',
        linkedin: 'https://in.linkedin.com/in/swarnim-c',
      },
      publicationIds: ['exposing-deepfakes-hyperspectral-2026'],
    },
  ],
  Alumni: [
    {
      id: 'aarya-wadhwani',
      slug: 'aarya-wadhwani',
      name: 'Aarya Wadhwani',
      group: 'Alumni',
      role: 'Alumni',
      photoPath: 'images/team/aarya.jpeg',
      isPlaceholderPhoto: false,
      links: {
        email: 'wadhwaniaarya@gmail.com',
        linkedin: 'https://www.linkedin.com/in/aarya-wadhwani-5581742a2/',
      },
      publicationIds: [],
    },
    {
      id: 'ameesh-sethi',
      slug: 'ameesh-sethi',
      name: 'Ameesh Sethi',
      group: 'Alumni',
      role: 'Alumni',
      photoPath: null,
      isPlaceholderPhoto: false,
      links: {
        linkedin: 'https://www.linkedin.com/in/ameesh-sethi/',
      },
      publicationIds: [],
    },
    {
      id: 'anmol-pratham',
      slug: 'anmol-pratham',
      name: 'Anmol Pratham',
      group: 'Alumni',
      role: 'Alumni',
      photoPath: 'images/team/anmol.jpeg',
      isPlaceholderPhoto: false,
      links: {
        email: 'anmolpratham@gmail.com',
        linkedin: 'https://www.linkedin.com/in/anmol-pratham-a59b95243/',
      },
      publicationIds: [],
    },
    {
      id: 'aryan-seth',
      slug: 'aryan-seth',
      name: 'Aryan Seth',
      group: 'Alumni',
      role: 'Alumni',
      photoPath: 'images/team/aryan.jpeg',
      isPlaceholderPhoto: false,
      links: {
        linkedin: 'https://www.linkedin.com/in/aryanseth/',
      },
      publicationIds: ['affectsrnet-2026', 'infer-plus-plus-2024', 'balancing-scales-fer-2024', 'fair-fer-2024'],
    },
    {
      id: 'aviral-gupta',
      slug: 'aviral-gupta',
      name: 'Aviral Gupta',
      group: 'Alumni',
      role: 'Alumni',
      photoPath: 'images/team/aviral.jpeg',
      isPlaceholderPhoto: false,
      links: {
        linkedin: 'https://www.linkedin.com/in/aviral-gupta-690309169/',
      },
      publicationIds: [],
    },
    {
      id: 'devika-s',
      slug: 'devika-s',
      name: 'Devika S',
      group: 'Alumni',
      role: 'Alumni',
      photoPath: 'images/team/devika.jpeg',
      isPlaceholderPhoto: false,
      links: {
        email: 'p20210024@pilani.bits-pilani.ac.in',
        googleScholar: 'https://scholar.google.com/citations?user=9NfDo7QAAAAJ&hl=en',
        linkedin: 'https://www.linkedin.com/in/devikasathyan/',
      },
      publicationIds: ['fast-ids', 'fedlitecan-2026', 'fedsecureformer-2026', 'vadgan-2024'],
    },
    {
      id: 'dwij-mehta',
      slug: 'dwij-mehta',
      name: 'Dwij Mehta',
      group: 'Alumni',
      role: 'Alumni',
      photoPath: 'images/team/dwij.jpeg',
      isPlaceholderPhoto: false,
      links: {
        googleScholar: 'https://scholar.google.com/citations?user=x0F5a-MAAAAJ&hl=en',
        linkedin: 'https://www.linkedin.com/in/dwij-mehta/',
        website: 'https://dwij2212.github.io/',
      },
      publicationIds: ['ldfacenet-2024', 'uav-critical-infrastructure-iotm-2022'],
    },
    {
      id: 'gayatri-pravin-rathod',
      slug: 'gayatri-pravin-rathod',
      name: 'Gayatri Pravin Rathod',
      group: 'Alumni',
      role: 'Alumni',
      photoPath: 'images/team/gayatri.jpeg',
      isPlaceholderPhoto: false,
      links: {
        linkedin: 'https://www.linkedin.com/in/gayatri0509/',
      },
      publicationIds: [],
    },
    {
      id: 'ivan-jacob',
      slug: 'ivan-jacob',
      name: 'Ivan Jacob',
      group: 'Alumni',
      role: 'Alumni',
      photoPath: 'images/team/ivan.jpeg',
      isPlaceholderPhoto: false,
      links: {
        email: 'f20212552p@alumni.bits-pilani.ac.in',
        linkedin: 'https://www.linkedin.com/in/ivanj0/',
      },
      publicationIds: [],
    },
    {
      id: 'manav-ganesh',
      slug: 'manav-ganesh',
      name: 'Manav Ganesh',
      group: 'Alumni',
      role: 'Alumni',
      photoPath: 'images/team/manav.jpeg',
      isPlaceholderPhoto: false,
      links: {
        email: 'manavganesh246@gmail.com',
      },
      publicationIds: [],
    },
    {
      id: 'mridul-bhatia',
      slug: 'mridul-bhatia',
      name: 'Mridul Bhatia',
      group: 'Alumni',
      role: 'Alumni',
      photoPath: null,
      isPlaceholderPhoto: false,
      links: {
        linkedin: 'https://www.linkedin.com/in/mridul-bhatia-05255020b/',
      },
      publicationIds: [],
    },
    {
      id: 'preyansh-agrawal',
      slug: 'preyansh-agrawal',
      name: 'Preyansh Agrawal',
      group: 'Alumni',
      role: 'Alumni',
      photoPath: 'images/team/preyansh.jpeg',
      isPlaceholderPhoto: false,
      links: {
        linkedin: 'https://www.linkedin.com/in/preyansh-agrawal/',
      },
      publicationIds: ['infer-icaart-2023'],
    },
    {
      id: 'siddhartha-krothapalli',
      slug: 'siddhartha-krothapalli',
      name: 'Siddhartha Krothapalli',
      group: 'Alumni',
      role: 'Alumni',
      photoPath: 'images/team/siddhartha.jpeg',
      isPlaceholderPhoto: false,
      links: {
        email: 'siddhartha1253@gmail.com',
        googleScholar: 'https://scholar.google.com/citations?user=a90-ExMAAAAJ&hl=en',
        linkedin: 'https://www.linkedin.com/in/siddhartha-krothapalli-82891a277/',
      },
      publicationIds: ['reviewsense-2026'],
    },
    {
      id: 'soham-kumar',
      slug: 'soham-kumar',
      name: 'Soham Kumar',
      group: 'Alumni',
      role: 'Alumni',
      photoPath: 'images/team/soham.jpeg',
      isPlaceholderPhoto: false,
      links: {
        linkedin: 'https://www.linkedin.com/in/soham-kumar-2a5559255/',
      },
      publicationIds: ['affectsrnet-2026'],
    },
    {
      id: 'syed-sameen-ahmad-rizvi',
      slug: 'syed-sameen-ahmad-rizvi',
      name: 'Dr. Syed Sameen Ahmad Rizvi',
      group: 'Alumni',
      role: 'PhD alumnus, now Assistant Professor at SRM University–AP',
      photoPath: 'images/team/syed-rizvi.jpeg',
      isPlaceholderPhoto: false,
      links: {
        email: 'sameen.s@srmap.edu.in',
        googleScholar: 'https://scholar.google.com/citations?user=vFs1I9cAAAAJ&hl=en',
        linkedin: 'https://in.linkedin.com/in/syed-sameen-ahmad-rizvi-phd-41b82972',
        website: 'https://sameen-ahmadrizvi.github.io/',
      },
      publicationIds: ['affectsrnet-2026', 'infer-plus-plus-2024', 'balancing-scales-fer-2024', 'fair-fer-2024', 'infer-icaart-2023', 'mfdn-tencon-2022', 'eraisnet-tencon-2022'],
    },
    {
      id: 'tanish-jain',
      slug: 'tanish-jain',
      name: 'Tanish Jain',
      group: 'Alumni',
      role: 'Alumni',
      photoPath: 'images/team/tanish.jpeg',
      isPlaceholderPhoto: false,
      links: {
        linkedin: 'https://www.linkedin.com/in/tanishjain0001/',
      },
      publicationIds: ['beyond-sentiment-2026'],
    },
    {
      id: 'usneek-singh',
      slug: 'usneek-singh',
      name: 'Usneek Singh',
      group: 'Alumni',
      role: 'Alumni',
      photoPath: 'images/team/usneek.jpeg',
      isPlaceholderPhoto: false,
      links: {
        linkedin: 'https://www.linkedin.com/in/usneek-singh-1469961ab/',
      },
      publicationIds: ['mfdn-tencon-2022'],
    },
    {
      id: 'vishnu-hari',
      slug: 'vishnu-hari',
      name: 'Vishnu Hari',
      group: 'Alumni',
      role: 'Alumni',
      photoPath: null,
      isPlaceholderPhoto: true,
      links: {
        email: 'f20220094p@alumni.bits-pilani.ac.in',
        googleScholar: 'https://scholar.google.com/citations?user=ryGp_SIAAAAJ&hl=en',
        linkedin: 'https://www.linkedin.com/in/hvishnu',
      },
      publicationIds: ['fast-ids', 'fedsecureformer-2026'],
    },
  ],
};

// ============================================================================
// 6. News & Announcements
// ============================================================================

export const news: readonly NewsItem[] = [
  {
    id: 'toi-gujarat-police-copilot-2026',
    date: '2026-10-24',
    title: 'Our work with Gujarat Police in The Times of India',
    summary:
      'A Times of India feature on young people working on public systems in Gujarat covers our AI investigation copilot for Gujarat Police. It helps investigating officers by reading legacy police records and multilingual legal documents. The team is Aakash Trivedi, Archit Agrawal and Aman Akash, with Amit Dua and Dhruv Kumar.',
    status: 'published',
    link: {
      href: 'https://timesofindia.indiatimes.com/city/ahmedabad/sunday-special-gujarat-taps-gen-z-to-rewire-public-systems/articleshow/135175854.cms',
      label: 'Read the article',
    },
  },
  {
    id: 'birdeye-papers-emnlp-pricai-2026',
    date: '2026-08-26',
    title: 'Three papers accepted at EMNLP and PRICAI 2026',
    summary:
      'All three come from our work with the BirdEye AI Lab. They cover bias in suggestion-mining benchmarks, lower-cost LLM triage of reviews, and turning customer reviews into business recommendations.',
    status: 'published',
    relatedPublicationIds: [
      'praxis-2026',
      'certified-cost-optimal-triage-2026',
      'reviewsense-2026',
    ],
  },
  {
    id: 'emnlp-2026-anthology-published',
    date: '2026-10',
    title: 'EMNLP 2026 papers now in the ACL Anthology',
    summary: 'PRAXIS and Certified Cost-Optimal Triage were presented in Budapest and are now in the ACL Anthology.',
    status: 'candidate',
    relatedPublicationIds: ['praxis-2026', 'certified-cost-optimal-triage-2026'],
  },
  {
    id: 'eacl-2026-industry-track-acceptance',
    date: '2026-03',
    title: 'Paper accepted at the EACL 2026 Industry Track and presented in Rabat, Morocco',
    summary:
      'Aakash Trivedi, Aniket Upadhyay and co-authors describe a pipeline that pairs a supervised model with an LLM to find actionable suggestions in customer reviews.',
    status: 'published',
    relatedPublicationIds: ['hybrid-supervised-llm-suggestion-mining-2026'],
  },
  {
    id: 'gems-tmlr-2026-acceptance',
    date: '2026',
    title: 'GEMS accepted in TMLR',
    summary:
      'Our paper on GEMS, a method for multi-agent reinforcement learning, will appear in Transactions on Machine Learning Research.',
    status: 'candidate',
    relatedPublicationIds: ['gems-tmlr-2026'],
  },
  {
    id: 'aaai-2026-hyperspectral-deepfake',
    date: '2026',
    title: 'Student abstract accepted at AAAI 2026',
    summary:
      'Aditya Mehta and Swarnim Chaudhary will present their work on detecting deepfakes using hyperspectral images.',
    status: 'candidate',
    relatedPublicationIds: ['exposing-deepfakes-hyperspectral-2026'],
  },
  {
    id: 'ai-strategy-committee-convener-2025',
    date: '2025-05',
    title: 'Prof. Pratik Narang to lead the BITS Pilani AI Strategy Development Committee',
    summary: 'He has convened the institute-wide committee since May 2025.',
    status: 'candidate',
  },
];
