export const profile = {
  name: 'Yatharth Kherodia',
  role: 'AI Engineer',
  location: 'Chennai, India',
  email: 'yatharth00kherodia@gmail.com',
  links: {
    github: 'https://TODO',
    linkedin: 'https://TODO',
    resume: '/Yatharth_Kherodia_Resume.pdf',
  },
  tagline: 'I build reliable LLM and retrieval systems, and I measure whether they actually work.',
  summary:
    'AI Engineer specializing in LLM-powered applications and retrieval systems. Experienced in developing enterprise GraphRAG pipelines, hybrid search architectures, and RAG evaluation and benchmarking frameworks. Proficient in Python, FastAPI, vector databases, and knowledge graph technologies, with a focus on building reliable AI systems through rigorous evaluation and backend engineering.',
  heroRoles: ['LLM Engineer', 'RAG & GraphRAG', 'Evaluation', 'Backend (FastAPI)'],
};

export const experience = [
  {
    company: 'Synapt',
    title: 'AI Engineering Intern',
    period: 'June 2026 – November 2026',
    bullets: [
      'Contributed as an LLM and RAG Evaluation Engineer and Backend Engineer on an enterprise GraphRAG platform built with Neo4j, Milvus, and FastAPI.',
      'Designed and implemented evaluation APIs using FastAPI and OpenAPI/Swagger, alongside a multi-metric graph health monitoring system to assess knowledge graph quality and pipeline reliability.',
      'Developed an LLM evaluation framework using DeepEval, RAGAS, and BERTScore to assess hallucination, faithfulness, and context precision/recall, achieving a 92% pass rate across 2,000 test cases from an open-source telecom dataset.',
      'Identified and resolved defects in graph health metric calculations and chunk-ID mapping through validation against production data, improving the reliability of evaluation outputs.',
      'Built a 25-metric evaluation suite adopted in client presentations, translating technical evaluation results into measurable product capabilities and customer-facing value.',
    ],
    stats: [
      { value: 92, suffix: '%', label: 'pass rate on 2,000 test cases' },
      { value: 25, suffix: '', label: 'metrics in the evaluation suite' },
    ],
    tags: ['GraphRAG', 'Neo4j', 'Milvus', 'FastAPI', 'DeepEval', 'RAGAS', 'BERTScore'],
  },
  {
    company: 'Hvantage Tech Solutions Pvt. Ltd., Indore',
    title: 'Data Science Intern',
    period: 'May 2025 – July 2025',
    bullets: [
      'Cleaned large datasets in Pandas and NumPy, keeping 98% data integrity and cutting training time by 20%.',
      'Raised model predictive accuracy by 12% through validation with F1-score and ROC-AUC.',
    ],
    stats: [
      { value: 98, suffix: '%', label: 'data integrity' },
      { value: 20, suffix: '%', label: 'less training time' },
      { value: 12, suffix: '%', label: 'accuracy gain' },
    ],
    tags: ['Pandas', 'NumPy', 'F1', 'ROC-AUC'],
  },
];

export const projects = [
  {
    id: 'rfp-intelligence',
    title: 'RFP Intelligence Platform',
    kind: 'RAG application',
    blurb:
      'End-to-end RAG application for ingesting, indexing, searching, and extracting intelligence from RFP documents.',
    details: [
      'Hybrid retrieval using BM25/FTS5 and Qdrant vector search, Reciprocal Rank Fusion, and cross-encoder reranking.',
      'Multi-agent Q&A with question classification and cited responses.',
      'Structured information extraction with confidence scoring.',
    ],
    stack: ['FastAPI', 'React', 'Qdrant', 'BM25/FTS5', 'RRF', 'Cross-encoder'],
    links: { github: 'https://TODO', live: null },
    featured: true,
  },
  {
    id: 'bci-als',
    title: 'Low-Cost Brain-Computer Interface for ALS Patients',
    kind: 'Hardware + signal processing · Patent filed',
    blurb:
      'Low-cost, single-channel EEG-based assistive system that turns eye-blink patterns into computer control commands.',
    details: [
      'Built with an AD8232 signal acquisition module and ESP32.',
      'Real-time signal processing and blink-detection algorithms.',
      'Runs without relying on external processing infrastructure.',
    ],
    stack: ['ESP32', 'AD8232', 'EEG', 'Signal processing'],
    links: { github: null, live: null },
    featured: true,
    badge: 'Patent Filed',
  },
  {
    id: 'coding-platform',
    title: 'AI-Driven Coding Practice and Assessment Platform',
    kind: 'Full-stack web app',
    blurb:
      'Full-stack AI-powered coding platform that delivers personalized coding challenges and AI-generated feedback.',
    details: ['Automated hints and adaptive difficulty adjustment.', 'LLM APIs for feedback generation.'],
    stack: ['React', 'Node.js', 'LLM APIs'],
    links: { github: null, live: 'https://TODO' },
    featured: false,
  },
];

export const skills = {
  Languages: ['Python', 'Java', 'SQL', 'Cypher'],
  'LLM & GenAI': [
    'LLM APIs',
    'Prompt Engineering',
    'RAG',
    'GraphRAG',
    'AI Agents',
    'Multi-Agent Systems',
    'Tool Calling',
    'MCP',
    'LangChain',
    'Hybrid Search (BM25 + Vector)',
    'Embeddings',
    'Reranking',
    'RRF',
  ],
  'LLM Evaluation': ['DeepEval', 'RAGAS', 'LLM-as-a-Judge', 'Agent Evaluation'],
  'Backend & Data': ['FastAPI', 'MySQL', 'Neo4j', 'Milvus', 'Qdrant', 'Docker'],
  'DevOps & Testing': [
    'Git',
    'Azure DevOps',
    'CI/CD',
    'pytest',
    'Playwright',
    'Unit & Integration Testing',
    'Regression Testing',
    'Test Automation',
  ],
};

export const education = {
  school: 'VIT Chennai, Chennai, India',
  degree: 'Bachelor of Technology in Computer Science and Engineering',
  graduated: 'August 2026',
  cgpa: '7.65/10',
  honors: ['Semi-Finalist, Build with India Hackathon (2024)'],
};
