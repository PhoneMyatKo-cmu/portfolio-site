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
    title: 'Image Edge Detection and Cropping Tool',
    category: 'CV/ML',
    tags: ['Java', 'JavaFX', 'Image Processing', 'Concurrency'],
    summary:
      'Built a desktop tool for batch image cropping with interactive previews and edge-detection-assisted workflows.',
    impact: [
      'Added edge-detection features to improve crop boundary confidence during repetitive edits.',
      'Used JavaFX concurrency to keep the UI responsive while processing multiple images.',
      'Reduced manual editing friction with a workflow-oriented desktop interface.'
    ],
    links: { repo: 'https://github.com', demo: 'https://github.com' },
    caseStudy:
      'Problem: repetitive image editing was slow and error-prone. Constraints: desktop performance and usability expectations. Approach: combine edge detection with batch processing and asynchronous JavaFX tasks. Worked: smoother high-volume editing sessions. Did not: advanced model-based segmentation. Next: smarter auto-crop suggestions.'
  },
  {
    title: 'Bookshop Web Application',
    category: 'Web',
    tags: ['Express.js', 'Vanilla JS', 'Bootstrap', 'MySQL', 'AWS', 'GitHub Actions'],
    summary: 'Delivered a full-stack bookstore app with cloud deployment and CI/CD automation.',
    impact: [
      'Implemented product and order workflows with an Express.js backend and MySQL persistence.',
      'Built a practical frontend with Vanilla JS and Bootstrap for fast interaction cycles.',
      'Deployed to AWS with GitHub Actions pipeline for repeatable delivery.'
    ],
    links: { repo: 'https://github.com', demo: 'https://github.com' },
    caseStudy:
      'Problem: shipping a complete storefront requires backend, frontend, and deployment coordination. Constraints: student-project timeline and infrastructure setup. Approach: simple service architecture with relational schema and CI/CD deployment pipeline. Worked: reliable deployment flow with quick iteration. Did not: deeper observability setup. Next: add integration tests and monitoring.'
  },
  {
    title: 'Anti-Fake News System',
    category: 'IR/Search',
    tags: ['Web Platform', 'Voting System', 'Content Moderation', 'Data-Driven Design'],
    summary:
      'Created a social platform concept where users publish news and community voting helps flag authenticity.',
    impact: [
      'Designed end-to-end flow for posting, reviewing, and authenticity voting.',
      'Focused product behavior around misinformation mitigation and transparent feedback loops.',
      'Established a foundation for trust scoring and future ML-assisted moderation.'
    ],
    links: { repo: 'https://github.com', demo: 'https://github.com' },
    caseStudy:
      'Problem: fake news spreads quickly across social channels. Constraints: community moderation bias and abuse risk. Approach: user-posted content with structured voting signals and moderation-oriented data model. Worked: clear participation flow and explainable vote outcomes. Did not: automated credibility scoring. Next: hybrid moderation with ML classifiers and source-level trust metrics.'
  }
];

export const filters = ['All', 'Systems', 'Networking', 'IR/Search', 'CV/ML', 'Web'];
