export const projects = [
  {
    title: 'Subscription Tracker (Gmail)',
    category: 'Web',
    tags: ['Python', 'Node', 'Gmail API', 'NLP', 'Heuristics'],
    summary: 'Automates subscription detection from inbox data and surfaces renewal/cost visibility in one dashboard.',
    impact: [
      'Improved detection accuracy through ensemble scoring across sender reputation, keywords, transaction hints, and thread clustering.',
      'Reduced manual inbox cleanup by prioritizing high-confidence recurring services.',
      'Centralized active subscriptions, renewal dates, and estimated monthly costs.'
    ],
    links: { repo: 'https://github.com', demo: 'https://github.com' },
    caseStudy:
      'Problem: subscription signals are noisy and fragmented in email threads. Constraints: sparse labels and changing sender formats. Approach: layered heuristics + lightweight NLP signals + cluster-level aggregation. Worked: combined features reduced false positives versus keyword-only detection. Did not: edge cases around bundled invoices. Next: feedback loop with user-confirmed labels.'
  },
  {
    title: 'Football Analytics: Player Tracking / Highlights',
    category: 'CV/ML',
    tags: ['YOLOv5', 'Tracking', 'Video Segmentation', 'Sports Analytics'],
    summary: 'Built a CV pipeline for player detection/tracking and event-driven highlight generation.',
    impact: [
      'Diagnosed ID switch failure modes under occlusion and camera movement.',
      'Improved ID stability by tuning association thresholds and motion model settings.',
      'Integrated event timestamps to produce cleaner highlight boundaries.'
    ],
    links: { repo: 'https://github.com', demo: 'https://github.com' },
    caseStudy:
      'Problem: player IDs drift during collisions and abrupt cuts. Constraints: broadcast camera variance and real-time tradeoffs. Approach: detector + tracker baseline, failure-mode logging, threshold/Kalman tuning, and appearance embedding experiments. Worked: fewer visible ID swaps in continuous play. Did not: severe crowding moments. Next: stronger re-identification model.'
  },
  {
    title: 'Search / IR Engine (BM25 + PageRank Experiments)',
    category: 'IR/Search',
    tags: ['Python', 'Pandas', 'Flask', 'BM25', 'PageRank'],
    summary: 'Implemented an end-to-end search stack from crawl/index pipeline to ranking API endpoints.',
    impact: [
      'Established ranking pipeline: indexing to scoring to reranking experiments.',
      'Compared BM25-only baseline against link-analysis augmented ranking.',
      'Exposed query API to support reproducible ranking analysis.'
    ],
    links: { repo: 'https://github.com', demo: 'https://github.com' },
    caseStudy:
      'Problem: naive keyword matching returned weak relevance. Constraints: small corpus and limited compute. Approach: structured indexing, BM25 scoring, then link-analysis reranking trials. Worked: better top-result precision on curated queries. Did not: sparse-link documents remained hard. Next: query expansion and evaluation harness.'
  },
  {
    title: 'JavaFX Asteroids with Boss Stage',
    category: 'Systems',
    tags: ['Java', 'JavaFX', 'Game Loop'],
    summary: 'Created an arcade-style game with progression pacing and boss-stage mechanics.',
    impact: [
      'Implemented collision rules and deterministic update loop.',
      'Added staged difficulty scaling and boss behavior patterns.'
    ],
    links: { repo: 'https://github.com', demo: 'https://github.com' },
    caseStudy: 'Game architecture focused on predictable update-order and clear state transitions.'
  },
  {
    title: 'Restaurant Management System',
    category: 'Web',
    tags: ['Django', 'SQL', 'Auth'],
    summary: 'Delivered a full-stack restaurant workflow with role-based access and relational data handling.',
    impact: [
      'Integrated authentication and authorization flows.',
      'Used raw SQL where ORM abstraction limited query control.'
    ],
    links: { repo: 'https://github.com', demo: 'https://github.com' },
    caseStudy: 'Focused on balancing framework ergonomics with explicit SQL control for performance-critical reads.'
  },
  {
    title: 'Frontend and Deployment Debugging Notes',
    category: 'Networking',
    tags: ['Vue', 'EC2', 'Debugging'],
    summary: 'Documented deployment issues and resolution flow for cloud-hosted frontend apps.',
    impact: [
      'Traced environment and networking misconfigurations systematically.',
      'Built a repeatable symptom-to-root-cause debugging checklist.'
    ],
    links: { repo: 'https://github.com', demo: 'https://github.com' },
    caseStudy: 'Captured infra debugging heuristics to reduce repeated setup failures.'
  }
];

export const caseStudies = [
  {
    title: 'Improving subscription detection recall/precision',
    content:
      'Problem: recurring-payment emails are inconsistent. Constraints: weak labels and mixed templates. Approach: combine sender trust, keyword features, and thread-level grouping. Worked: better precision than single-rule filters. Did not: bundled billing edge cases. Next: active-learning labels from user corrections.'
  },
  {
    title: 'Diagnosing ID switches in player tracking',
    content:
      'Problem: trackers swap IDs during heavy occlusion. Constraints: camera cuts and scale variance. Approach: log failure windows, tune association thresholds, and test appearance embeddings. Worked: lower switch frequency on medium-density clips. Did not: crowded penalty-box sequences. Next: domain-specific re-ID model.'
  },
  {
    title: 'Why BM25 + link analysis can beat naive keyword search',
    content:
      'Problem: keyword frequency alone over-ranks noisy pages. Constraints: small web graph and limited evaluation set. Approach: BM25 baseline with PageRank-informed reranking. Worked: stronger top-5 relevance on intent-heavy queries. Did not: sparse-link corpus segments. Next: query expansion and offline relevance judgments.'
  }
];

export const notes = [
  {
    title: 'Segmentation notes: common pitfalls',
    href: 'https://github.com',
    text: 'Mental model notes around segmentation boundaries, address translation assumptions, and common mistakes.'
  },
  {
    title: 'Building an HTTP server in C: parsing, sockets, concurrency',
    href: 'https://github.com',
    text: 'Implementation log for socket lifecycle, request parsing edge cases, and concurrency decisions.'
  },
  {
    title: 'Debugging mental model: from symptoms to root cause',
    href: 'https://github.com',
    text: 'A practical debugging framework for narrowing uncertainty and validating fixes.'
  }
];

export const filters = ['All', 'Systems', 'Networking', 'IR/Search', 'CV/ML', 'Web'];
