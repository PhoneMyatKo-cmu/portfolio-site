const MEDIA = "https://pub-f400ae203e6546e9bc084059160413e1.r2.dev/videos";

export const projects = [
  {
    title: "Immersio: Japanese Learning via YouTube",
    category: "AI/ML",
    year: "2026",
    metric: "Whisper CER + librosa pitch scoring · ~15s → <1s on EC2 GPU",
    tags: [
      "FastAPI",
      "PostgreSQL",
      "AWS EC2",
      "GitHub Actions",
      "React",
      "Whisper",
      "librosa",
      "Gemini",
      "MeCab",
    ],
    summary:
      "AI-powered Japanese learning platform turning YouTube videos into sentence-level study with MeCab NLP, Whisper/librosa scoring, and Gemini.",
    impact: [
      "Built sentence-by-sentence pronunciation scoring combining Whisper medium (Character Error Rate against reference YouTube transcripts) with sentence-level pitch-accent comparison using librosa.",
      "Deployed Whisper medium on an AWS EC2 GPU instance, cutting inference latency from ~15 s locally to under 1 s per 20 s audio clip (~15× speedup) for interactive speaking feedback.",
      "Built a MeCab NLP pipeline to tokenize Japanese transcripts into sentence-level study units with readings, meanings, and JLPT difficulty levels.",
      "Designed a recommendation engine ranking videos to each learner's vocabulary level, integrated Gemini (LLM) for contextual explanations, and automated tests and deploys via GitHub Actions CI/CD.",
    ],
    repo: "https://github.com/PhoneMyatKo-cmu/immersio-backend",
    frontendRepo: "https://github.com/PhoneMyatKo-cmu/immersio-frontend",
    // Set this to the deployed URL to surface a "Live Demo" button on the card and detail page.
    demo: null,
    video: `${MEDIA}/immersio_manual.mp4`,
    architecture: [
      "Caption & NLP pipeline: fetches YouTube transcripts via yt-dlp, reconstructs timestamped sentence units, and runs MeCab tokenization for readings, JSONB meanings, and JLPT levels stored in PostgreSQL (SQLAlchemy 2.0).",
      "Pronunciation scoring pipeline: transcribes learner audio with Whisper medium on an AWS EC2 GPU (<1 s per 20 s clip) to compute sentence-level CER against the YouTube transcript, paired with sentence-level pitch-accent comparison via librosa.",
      "Layered FastAPI backend (routers → services → pure utils) with Pydantic v2 boundary validation, serving a React frontend with synced captions, audio recording, and tap-to-lookup popups.",
      "Personalization & AI layer: ranks content against learner vocabulary level and calls Gemini for generated explanations, shipped via GitHub Actions CI/CD.",
    ],
    caseStudy: {
      problem:
        "Language learners struggle to practice listening and speaking from native YouTube content: raw captions lack sentence structure, vocabulary lookup, difficulty matching, and pronunciation feedback.",
      constraints:
        "Sentence-by-sentence pronunciation scoring needs fast ASR turnaround — local Whisper medium took ~15 s per 20 s clip, too slow for interactive practice — and Japanese lacks whitespace word boundaries.",
      approach:
        "Deployed Whisper medium on an AWS EC2 GPU (<1 s per 20 s clip) to transcribe user speech and compute Character Error Rate (CER) alongside sentence-level librosa pitch-accent comparison against reference YouTube sentences, backed by MeCab, layered FastAPI + PostgreSQL, vocabulary-level ranking, and Gemini explanations.",
      worked:
        "GPU inference made sentence-level CER and librosa pitch-accent feedback practical at interactive speeds, MeCab produced clean vocabulary units, and GitHub Actions CI/CD kept deployments repeatable.",
      limitations:
        "Pitch-accent comparison currently operates at the sentence level rather than aligning individual morae, and dedicated GPU hosting carries idle cloud cost when not scaled on demand.",
      next: "Approach mora-level pitch-accent scoring for more accurate pronunciation feedback.",
    },
  },
  {
    title: "Recipe Search & Recommendation Engine",
    category: "IR/Search",
    year: "2026",
    metric: "500k recipes · TF-IDF + Gemini RAG + Hybrid Rec",
    tags: [
      "FastAPI",
      "RAG",
      "PostgreSQL",
      "scikit-learn",
      "Gemini",
      "TF-IDF",
      "Matrix Factorization",
      "SymSpell",
    ],
    summary:
      "IR and recommendation backend over 500k recipes unifying spell-corrected TF-IDF search, Gemini RAG Q&A, and hybrid recommendations.",
    impact: [
      "Indexed a 500k-recipe dataset with spell-corrected TF-IDF search (SymSpell + Porter stemming) to recover relevant matches from typo-filled free-text queries.",
      "Built a Gemini-powered RAG endpoint that retrieves relevant recipes from the catalog and generates grounded natural-language answers.",
      "Implemented a hybrid recommendation engine blending LSA content similarity with matrix-factorization collaborative filtering, alongside an evaluation route to measure recommendation quality.",
      "Shipped JWT authentication, bookmark and folder management, and a PostgreSQL/SQLAlchemy data layer backing a live deployed app.",
    ],
    repo: "https://github.com/PhoneMyatKo-cmu/recipe-recommendation-api",
    demo: "https://recipe-recommendation-app-hnw4.vercel.app",
    video: `${MEDIA}/food-recommendation.mp4`,
    architecture: [
      "Unified FastAPI backend serving three retrieval paths over a 500k-recipe catalog: keyword search, RAG Q&A, and hybrid recommendations.",
      "Search pipeline: query normalization → SymSpell correction → Porter stemming → TF-IDF ranking.",
      "RAG pipeline: retrieves top candidate recipes as grounding context and prompts Gemini to synthesize natural-language answers.",
      "Hybrid recommender & persistence: blends LSA content similarity with matrix-factorization collaborative filtering over user interactions stored in PostgreSQL (SQLAlchemy + JWT auth).",
    ],
    caseStudy: {
      problem:
        "Searching a 500k-recipe catalog requires typo-tolerant search, grounded Q&A, and recommendations that stay useful even with sparse user history.",
      constraints:
        "Cold-start users with few bookmarks, noisy free-text queries, and hallucination risk when generating answers with an LLM.",
      approach:
        "Unified classic IR (TF-IDF + SymSpell + stemming), a retrieval-grounded Gemini RAG path, and a hybrid recommender blending content-based LSA with collaborative matrix factorization.",
      worked:
        "Spell correction and stemming recovered relevant results from malformed queries, recipe retrieval kept Gemini answers grounded, and LSA softened cold-start gaps.",
      limitations:
        "Collaborative filtering quality still depends on accumulating enough user interaction data for matrix factorization.",
      next: "Expanded offline IR/ranking benchmarks (Precision@K, NDCG), a learned reranker, and hybrid vector retrieval for the RAG path.",
    },
  },
  {
    title: "Myanmar Readability Assessment",
    category: "AI/ML",
    year: "2026",
    metric: "75.6% accuracy · Sentence-level Myanmar NLP",
    tags: [
      "Python",
      "scikit-learn",
      "NLP",
      "Low-Resource NLP",
      "Text Classification",
    ],
    summary:
      "ML web tool that grades Myanmar text readability sentence by sentence, trained on school textbooks mapped to Myanmar education levels.",
    impact: [
      "Framed readability as grade-level classification using the Myanmar education system (primary, lower secondary, upper secondary) in the absence of an official difficulty standard.",
      "Trained and evaluated scikit-learn models on a labeled corpus of school textbooks, achieving 75.6% accuracy on a low-resource language with limited existing NLP tooling.",
      "Built a web interface that accepts Myanmar text and returns a predicted difficulty level for each sentence.",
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
        "Grade-band labeling gave an interpretable, education-aligned difficulty scale with sentence-level feedback at 75.6% accuracy.",
      limitations:
        "Coverage is bounded by the textbook corpus and the coarseness of the grade bands.",
      next: "Broader training data, finer difficulty gradation, and validation against human readability judgments.",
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
    title: "Bookshop Web Application",
    hidden: true,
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
    hidden: true,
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
    hidden: true,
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
    hidden: true,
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

export const skills = [
  {
    title: "Languages",
    items: ["Python", "SQL", "JavaScript", "Java"],
  },
  {
    title: "Frameworks & ML",
    items: [
      "FastAPI",
      "React",
      "Express.js",
      "scikit-learn",
      "Whisper / librosa",
      "MeCab",
    ],
  },
  {
    title: "Databases & Infra",
    items: [
      "PostgreSQL",
      "SQLite",
      "MySQL",
      "AWS (EC2)",
      "Docker / Linux",
      "GitHub Actions (CI/CD)",
    ],
  },
  {
    title: "Systems & AI Focus",
    items: [
      "REST API & OpenAPI",
      "Concurrency & State Machines",
      "Information Retrieval & RAG",
      "MQTT / Device Integration",
      "NLP & Speech",
    ],
  },
];

export const filters = ["All", "AI/ML", "IR/Search"];

export const contact = {
  email: "hponemyut@gmail.com",
  github: "https://github.com/PhoneMyatKo-cmu",
  linkedin: "https://www.linkedin.com/in/phone-myat-ko-ko-381b9622b",
};
