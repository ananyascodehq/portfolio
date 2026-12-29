export const flagshipRepos = [
  {
    id: "01",
    repo: "stock-anomaly-detector",
    title: "Real-Time Stock Anomaly Detector",
    description: "Engineered a 4-layer ensemble ML pipeline detecting irregular market behaviour across 3 live tickers at a 60-second interval; presented at SVCE Student Research Day 2026 and deployed live on Render.",
    architecture: ["Python", "Scikit-learn", "TensorFlow", "SQLite", "Streamlit", "yfinance"]
  },
  {
    id: "02",
    repo: "chennai-weather-prediction",
    title: "Chennai Weather Prediction System",
    description: "Built an ensemble-based ML model to forecast hourly Sunday weather for Chennai (FODSE SVCE ML competition).",
    architecture: ["XGBoost", "LightGBM", "Python"]
  },
  {
    id: "03",
    repo: "attendance-tracker",
    title: "Campus Attendance Tracker",
    description: "Cloud-synced attendance platform cutting onboarding from 15 minutes to 30 seconds via shareable timetable templates; 7-table PostgreSQL schema with RLS for multi-tenant isolation and Google OAuth domain restriction with HTTP-only cookie sessions.",
    architecture: ["Next.js", "TypeScript", "Supabase", "Tailwind", "PostgreSQL"]
  }
];

export const internships = [
  {
    id: "hcltech",
    company: "HCLTech",
    client: "Citi",
    role: "Intern",
    duration: "Nov 2026 – Dec 2026",
    status: "COMPLETED · 2026",
    bullets: [
      "Built an AI Financial Assistant for Citi in a three-person team, on a Groq-hosted LLM with local Qwen3 8B via Ollama as fallback. I built the chatbot, which answers questions about a user's own expenses and general personal finance, plus its API and the React interface.",
      "Designed the LangGraph workflow: the team's expense-analysis functions are wrapped as tools so the model explains real numbers instead of guessing them, and a router sends each question to the expense tools or the finance knowledge base.",
      "Built the knowledge base as RAG over 12 finance documents with Chroma and nomic-embed-text, with tool calling and a query router between expense analysis and retrieval.",
      "Built the FastAPI endpoints and React interface for chat, CSV upload and the dashboard; wrote 66 automated tests."
    ]
  },
  {
    id: "future-interns",
    company: "Future Interns",
    role: "Machine Learning Intern",
    duration: "Dec 2025 (1 Month)",
    status: "COMPLETED · 2025",
    bullets: [
      "Built ML pipelines for customer churn prediction, sales forecasting and a customer support chatbot."
    ]
  },
  {
    id: "3skill",
    company: "3Skill",
    role: "Machine Learning Intern",
    duration: "Nov 2025 – Dec 2025",
    status: "COMPLETED · 2025",
    bullets: [
      "Developed an end-to-end Wine Quality Prediction system using Python, Pandas, and Scikit-learn.",
      "Implemented data preprocessing, feature engineering, model training, hyperparameter tuning, and evaluation to predict wine quality from physicochemical attributes."
    ]
  }
];

export const hackathons = [
  {
    id: "sih-2026",
    name: "Smart India Hackathon 2026",
    project: "Sovereign AI Workbench",
    description: "Sovereign On-Premise Agentic AI Workbench using Open-Weight Multimodal LLMs for Confidential Industrial Work.",
    achievement: "Shortlisted in Internal Hackathon",
    architecture: ["Agentic AI", "Multimodal LLMs"]
  },
  {
    id: "blueprints-2026",
    name: "Blueprints 2026",
    project: "Digital Pulse",
    description: "AI-powered real-time virality intelligence platform to monitor, analyze, and forecast digital trends using engagement signals and narrative discovery.",
    achievement: "Developed The Contextual Cultural Intelligence Engine",
    architecture: ["Next.js 14", "FastAPI", "Supabase", "Sentence Transformers", "BERTopic"]
  },
  {
    id: "heatcode",
    name: "HEATCODE 2025",
    project: "Chennai Weather Predictor",
    description: "ML competition organized by FODSE SVCE to predict Chennai's Sunday temperature.",
    achievement: "Built Predictive ML Model",
    architecture: ["Machine Learning", "Python", "Data Science"]
  },
  {
    id: "dec-algo-2025",
    name: "A December of Algorithms 2025",
    project: "Algorithmic Challenges",
    description: "Month-long algorithms and data structures coding challenge conducted by ACM SVCE.",
    achievement: "Participant",
    architecture: ["Algorithms", "Problem Solving"]
  }
];
