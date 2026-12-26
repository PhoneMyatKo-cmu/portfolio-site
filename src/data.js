const MEDIA = "https://pub-f400ae203e6546e9bc084059160413e1.r2.dev/videos";

export const projects = [
  {
    title: "Immersio: Japanese Learning via YouTube",
    category: "AI/ML",
    year: "2026",
    tags: [
      "FastAPI",
      "SQLAlchemy 2.0",
      "PostgreSQL",
      "Pydantic v2",
      "yt-dlp",
      "NLP",
    ],
    summary:
      "A Japanese-learning web app that turns YouTube videos into study material: fetching captions, splitting them into sentence-level units, and enabling in-context vocabulary lookup with readings, meanings, and JLPT-style difficulty.",
    impact: [
      "Built a caption pipeline with yt-dlp that reconstructs raw YouTube captions (json3) into clean sentence units with start/end/duration timestamps.",
      "Designed a strictly layered FastAPI backend (routers → services → pure utils) on SQLAlchemy 2.0 and Pydantic v2, backed by PostgreSQL with JSONB vocabulary storage.",
      "Modeled the learning domain (videos, processed captions, and vocabulary with readings, JSONB meanings, and JLPT-style difficulty levels) for in-context study.",
      "Delivered a synced caption UI with tap-to-lookup vocabulary popups and text-to-speech via the Web Speech API.",
    ],
    repo: "https://github.com/PhoneMyatKo-cmu/immersio-backend",
    // Set this to the deployed URL to surface a "Live Demo" button on the card and detail page.
    demo: null,
    video: `${MEDIA}/immersio_manual.mp4`,
    architecture: [
      "Layered FastAPI backend: routers handle HTTP, services hold business logic, and pure utilities stay side-effect-free.",
      "Caption pipeline reconstructs YouTube json3 captions into timestamped sentence units via yt-dlp.",
      "PostgreSQL through SQLAlchemy 2.0 models videos, processed captions, and vocabulary, with meanings stored as JSONB.",
      "Pydantic v2 schemas validate requests and responses at the API boundary.",
    ],
    caseStudy: {
      problem:
        "Language learners struggle to study from real native content: raw video captions are messy and lack per-sentence structure or vocabulary support.",
      constraints:
        "YouTube captions arrive as noisy json3 fragments, and vocabulary needs readings, meanings, and difficulty tailored to different learner levels.",
      approach:
        "A layered FastAPI backend that fetches captions with yt-dlp, reconstructs them into timestamped sentence units, and stores vocabulary (readings + JSONB meanings + JLPT-style levels) for in-context lookup.",
      worked:
        "Clean sentence-level units synced to playback made real videos usable as structured study material with tap-to-lookup vocabulary.",
      limitations:
        "Vocabulary sourcing and difficulty estimation still need a more authoritative reference than a translation fallback.",
      next: "Firmer vocabulary sourcing (e.g. JMdict), user accounts with progress tracking, and richer difficulty modeling.",
    },
  },
  {
    title: "Subscription Tracker (Gmail)",
    // Work in progress — flip to false (or remove) to show it again once finished.
    hidden: true,
    category: "AI/ML",
    year: "2026",
    tags: ["Python", "Node", "Gmail API", "NLP", "Heuristics"],
    summary:
      "Automates subscription detection from inbox data and surfaces renewal and cost visibility in one dashboard.",
    impact: [
      "Improved detection accuracy through ensemble scoring across sender reputation, keywords, transaction hints, and thread clustering.",
      "Reduced manual inbox cleanup by prioritizing high-confidence recurring services.",
      "Centralized active subscriptions, renewal dates, and estimated monthly costs.",
    ],
    repo: null,
    video: `${MEDIA}/subscription-tracker.mp4`,
    architecture: [
      "Gmail API ingestion feeds an ensemble scoring stage over sender reputation, keyword patterns, transaction hints, and thread clustering.",
      "Scored signals aggregate into a dashboard of active subscriptions, renewal dates, and estimated monthly cost.",
    ],
    caseStudy: {
      problem:
        "Subscription signals are noisy and fragmented across email threads, making renewals and recurring costs hard to see.",
      constraints:
        "Sparse labels and constantly changing sender formats limited any single-signal approach.",
      approach:
        "Layered heuristics combined with lightweight NLP signals and cluster-level aggregation across threads.",
      worked:
        "Combining features reduced false positives substantially versus keyword-only detection.",
      limitations:
        "Bundled invoices and multi-service receipts remained an edge case.",
      next: "A feedback loop that learns from user-confirmed labels.",
    },
  },
  {
    title: "Myanmar Readability Assessment",
    category: "AI/ML",
    year: "2026",
    tags: [
      "Python",
      "NLP",
      "Machine Learning",
      "Text Classification",
      "Myanmar Language",
    ],
    summary:
      "A web tool that grades the reading difficulty of Myanmar text sentence by sentence, using models trained on school textbooks mapped to Myanmar education levels.",
    impact: [
      "Framed readability as grade-level classification using the Myanmar education system (primary, lower secondary, upper secondary) in the absence of an official difficulty standard.",
      "Trained models on textbook corpora labeled by grade level to predict per-sentence difficulty.",
      "Built a web interface that accepts Myanmar text and returns a difficulty level for each sentence.",
    ],
    repo: "https://github.com/PhoneMyatKo-cmu/myanmar-readability-assessment-app",
    video: `${MEDIA}/readability.mp4`,
    architecture: [
      "Text-classification models trained on grade-labeled Myanmar textbook corpora.",
      "Grade bands from the Myanmar education system form the difficulty label space.",
      "Web interface segments input into sentences and returns a per-sentence difficulty level.",
    ],
    caseStudy: {
      problem:
        "There is no official, standardized way to grade the reading difficulty of Myanmar text.",
      constraints:
        "No ready-made labeled difficulty dataset, and Myanmar script segmentation adds NLP overhead.",
      approach:
        "Adopt the Myanmar education system's grade bands as difficulty labels, train models on textbook material from each level, then serve per-sentence predictions through a web interface.",
      worked:
        "Grade-band labeling gave an interpretable, education-aligned difficulty scale with sentence-level feedback.",
      limitations:
        "Coverage is bounded by the textbook corpus and the coarseness of the grade bands.",
      next: "Broader training data, finer difficulty gradation, and validation against human readability judgments.",
    },
  },
  {
    title: "Recipe Search & Recommendation Engine",
    category: "IR/Search",
    year: "2026",
    tags: [
      "FastAPI",
      "PostgreSQL",
      "TF-IDF",
      "SymSpell",
      "RAG",
      "Matrix Factorization",
      "scikit-learn",
    ],
    summary:
      "A FastAPI backend for a food app that unifies spell-corrected recipe search, a RAG question-answering endpoint, and a hybrid recommender.",
    impact: [
      "Built spell-corrected TF-IDF search over recipes with SymSpell and Porter stemming for robust matching on typo-filled queries.",
      "Added a RAG endpoint that retrieves relevant recipes and generates grounded, natural-language answers.",
      "Combined LSA content similarity with matrix-factorization collaborative filtering for hybrid recommendations, plus an evaluation route to measure quality.",
      "Shipped JWT auth, bookmark and folder management, and a PostgreSQL/SQLAlchemy data layer.",
    ],
    repo: null,
    demo: "https://recipe-recommendation-app-hnw4.vercel.app",
    video: `${MEDIA}/food-recommendation.mp4`,
    architecture: [
      "FastAPI backend exposing three paths: spell-corrected search, RAG question-answering, and a hybrid recommender.",
      "Search combines SymSpell correction and Porter stemming over a TF-IDF index.",
      "Recommender blends LSA content similarity with matrix-factorization collaborative filtering.",
      "PostgreSQL/SQLAlchemy data layer with JWT auth and bookmark/folder management.",
    ],
    caseStudy: {
      problem:
        "A food app needs search, Q&A, and recommendations that stay useful even with typo-filled queries and sparse user history.",
      constraints:
        "Cold-start users with few bookmarks, plus noisy free-text queries.",
      approach:
        "Layer classic IR (TF-IDF + SymSpell + stemming) with a RAG answer path, and a hybrid recommender that blends content-based LSA with collaborative matrix factorization.",
      worked:
        "Spell correction and stemming recovered relevant results from malformed queries; blending content and collaborative signals softened cold-start gaps.",
      limitations:
        "Recommendation quality still depends on enough interaction data for the matrix-factorization component.",
      next: "Richer offline evaluation, a learned ranker, and stronger retrieval for the RAG path.",
    },
  },
  {
    title: "Bookshop Web Application",
    category: "Web",
    year: "2024",
    tags: [
      "Express.js",
      "Vanilla JS",
      "Bootstrap",
      "MySQL",
      "AWS",
      "GitHub Actions",
    ],
    summary:
      "A full-stack bookstore application with cloud deployment and CI/CD automation.",
    impact: [
      "Implemented product and order workflows on an Express.js backend with MySQL persistence.",
      "Built a practical frontend with Vanilla JS and Bootstrap for fast interaction cycles.",
      "Deployed to AWS with a GitHub Actions pipeline for repeatable delivery.",
    ],
    repo: "https://github.com/PhoneMyatKo-cmu/Bookstore",
    video: `${MEDIA}/bookstore.mp4`,
    architecture: [
      "Express.js backend with MySQL persistence driving product and order workflows.",
      "Vanilla JS and Bootstrap frontend for fast interaction cycles.",
      "Deployed to AWS through a GitHub Actions CI/CD pipeline.",
    ],
    caseStudy: {
      problem:
        "Shipping a complete storefront requires backend, frontend, and deployment to work together.",
      constraints:
        "A student-project timeline plus infrastructure setup from scratch.",
      approach:
        "A simple service architecture with a relational schema and a CI/CD deployment pipeline.",
      worked: "A reliable deployment flow that supported quick iteration.",
      limitations: "Deeper observability was out of scope.",
      next: "Integration tests and runtime monitoring.",
    },
  },
  {
    title: "Anti-Fake News System",
    category: "Web",
    year: "2025",
    tags: [
      "Vue.js",
      "Voting System",
      "Content Moderation",
      "Data-Driven Design",
    ],
    summary:
      "A social platform where users publish news and community voting helps flag authenticity.",
    impact: [
      "Designed an end-to-end flow for posting, reviewing, and authenticity voting.",
      "Shaped product behavior around misinformation mitigation and transparent feedback loops.",
      "Established a foundation for trust scoring and future ML-assisted moderation.",
    ],
    repo: "https://github.com/chartchai-class/project-01-the-anti-fake-news-system-fakenono",
    architecture: [
      "Vue.js single-page frontend over a data-driven content and voting model.",
      "Posting, review, and authenticity-voting flows produce explainable vote outcomes.",
    ],
    caseStudy: {
      problem: "Fake news spreads quickly across social channels.",
      constraints: "Community-moderation bias and abuse risk.",
      approach:
        "User-posted content with structured voting signals and a moderation-oriented data model.",
      worked: "A clear participation flow with explainable vote outcomes.",
      limitations: "No automated credibility scoring yet.",
      next: "Hybrid moderation with ML classifiers and source-level trust metrics.",
    },
  },
  {
    title: "Image Edge Detection and Cropping Tool",
    category: "Desktop",
    year: "2023",
    tags: ["Java", "JavaFX", "Image Processing", "Concurrency"],
    summary:
      "A desktop tool for batch image cropping with interactive previews and edge-detection-assisted workflows.",
    impact: [
      "Added edge-detection features to improve crop-boundary confidence during repetitive edits.",
      "Used JavaFX concurrency to keep the UI responsive while processing multiple images.",
      "Reduced manual editing friction with a workflow-oriented desktop interface.",
    ],
    repo: "https://github.com/PhoneMyatKo-cmu/ImageEdgeDetectionAndCropping",
    architecture: [
      "JavaFX desktop application for batch image cropping with interactive previews.",
      "Edge detection assists crop-boundary selection during repetitive edits.",
      "JavaFX concurrency keeps the UI responsive while processing multiple images.",
    ],
    caseStudy: {
      problem: "Repetitive image editing was slow and error-prone.",
      constraints: "Desktop performance and everyday usability expectations.",
      approach:
        "Combine edge detection with batch processing and asynchronous JavaFX tasks.",
      worked: "Smoother high-volume editing sessions.",
      limitations: "Advanced model-based segmentation was out of scope.",
      next: "Smarter auto-crop suggestions.",
    },
  },
  {
    title: "JavaFX Asteroids with Boss Stage",
    category: "Desktop",
    year: "2023",
    tags: ["Java", "JavaFX", "Game Loop"],
    summary:
      "An arcade-style game with progression pacing and boss-stage mechanics.",
    impact: [
      "Implemented collision rules and a deterministic update loop.",
      "Added staged difficulty scaling and boss behavior patterns.",
    ],
    repo: "https://github.com/PhoneMyatKo-cmu/Asteroid-Game",
    video: `${MEDIA}/asteroid.mp4`,
    architecture: [
      "Built with JavaFX as a desktop application, packaged as a runnable JAR.",
      "Centers on a predictable update order with explicit state transitions between stages.",
    ],
    userManual: [
      "Use A, W, S, D keys for movement.",
      "Use left and right arrow keys for rotation.",
      "Press Space to shoot.",
      "Press B to use bombs.",
      "You start with 3 lives and 3 bombs.",
      "You lose a life when colliding with an enemy or enemy bullet.",
      "You win by defeating the final boss.",
    ],
    caseStudy: {
      note: "The game architecture centers on a predictable update order and clear, explicit state transitions between stages.",
    },
  },
];

export const experiences = [
  {
    role: "Backend Developer Intern",
    company: "XENOptics Limited",
    location: "Chiang Mai, Thailand",
    period: "Nov 2026 – Mar 2027",
    current: true,
    summary:
      "Building a backend device-integration service for the XSOS optical switching platform, automating EXFO OTDR fiber testing with state tracking, concurrency control, and MQTT integration.",
    highlights: [
      "Built a FastAPI wrapper service around an EXFO OTDR's REST API, working from its Swagger/OpenAPI specification, to automate fiber testing for the XSOS device.",
      "Persisted measurement results in SQLite so test data is stored and retrievable across runs instead of being lost after execution.",
      "Implemented a state machine to track test lifecycle (idle → running → completed/failed) and added a locking mechanism around device operations to enforce the OTDR's one-test-at-a-time constraint and prevent conflicting requests.",
      "Integrating the service into the existing element management system (Python, MQTT) as part of the XSOS platform.",
    ],
    tags: [
      "Python",
      "FastAPI",
      "OpenAPI / Swagger",
      "SQLite",
      "MQTT",
      "State Machines",
      "Concurrency Control",
    ],
  },
];

export const filters = ["All", "AI/ML", "IR/Search", "Web", "Desktop"];

export const contact = {
  email: "hponemyut@gmail.com",
  github: "https://github.com/PhoneMyatKo-cmu",
  linkedin: "https://www.linkedin.com/in/phone-myat-ko-ko-381b9622b",
};
