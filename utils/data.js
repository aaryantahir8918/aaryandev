export const personal = {
  name: "Muhammad Aaryan Tahir",
  brand: "Aaryan Tahir",
  title: "Computer Engineering Student • AI & Systems Builder",
  university: "Drexel University",
  status: "Tech AI Intern at SIG • Drexel University",
  email: "at3624@drexel.edu",
  phone: "+1 267 881 5623",
  location: "Philadelphia, PA",
  links: {
    github: "https://github.com/aaryantahir8918",
    linkedin: "https://www.linkedin.com/in/muhammad-aaryan-tahir-807b3b2bb/",
    resume: "/resume.pdf",
    email: "mailto:at3624@drexel.edu",
  },
};

export const about = {
  intro:
    "I am a Computer Engineering student at Drexel University building applied AI, automation, and computer-vision systems. My experience spans enterprise AI at Susquehanna International Group and Exelon/PECO, from RAG assistants and agent workflows to utility operations automation and drone-based inspection.",
  detail:
    "As Founder and Research Lead at Drexel Alumni Labs from June 2025 to September 2026, I led development of an NVIDIA Jetson Nano safety device using YOLOv8 and multimodal detection. I enjoy turning complex data and operational needs into practical tools, from LLM audit evaluation and support-ticket automation to real-time vision systems.",
};

export const projects = [
  {
    title: "CCI-Bot (College of Computing & Informatics)",
    role: "Python • Ollama • Hugging Face • Qdrant • MCP • RAG • n8n",
    description:
      "Built an on-premise chatbot grounded in 10+ years of Drexel support documentation, serving 5,000+ students monthly. Added an authenticated, read-only MCP server for BookStack search and nightly-refreshed Qdrant embeddings; migrated the initial n8n implementation to Python. Achieved 86% satisfaction and reduced support wait times by 20%.",
    color: "#d8d3cd"
  },
  {
    title: "Custom Multi-Agent Orchestration Harness",
    role: "Python • MCP • vLLM • Docker • Tailscale • Pytest • FastAPI",
    description:
      "Built an agent runtime with a planning loop, tool-calling, sandboxed execution, and persistent memory. Added tool-scope enforcement, rate limiting, a kill switch, and a 60+ scenario regression suite. Connected personal resource servers through Tailscale and deployed Arch Router across two VMs and four GPUs.",
    color: "#e3e5e7"
  },
  {
    title: "Vision AI (Drexel Alumni Labs)",
    role: "Edge AI • Computer Vision",
    description:
      "Developed real-time edge vision systems that monitor 40+ camera feeds on NVIDIA Jetson hardware.",
    color: "#8c8c8c"
  },
  {
    title: "PM-AI & AVIS Defect Detection",
    role: "Enterprise RAG • Computer Vision",
    description:
      "Deployed an enterprise RAG chatbot and autonomous drone-based defect inspection pipeline for Exelon/PECO.",
    color: "#e0dedc"
  },
  {
    title: "Drexel Bench",
    role: "IoT & Smart Campus",
    description:
      "Engineered a seat occupancy system using ESP32, ultrasonic sensors, OLED displays, and a web portal.",
    color: "#a4a8aa"
  },
  {
    title: "What's in My Fridge",
    role: "Full Stack Web App",
    description:
      "Interactive recipe suggestion web app that dynamically generates meal ideas from available pantry ingredients.",
    color: "#c2c7ca"
  },
];

export const experiences = [
  {
    company: "Susquehanna International Group (SIG)",
    logo: "sig-international",
    position: "Tech AI Intern",
    period: "September 2026 – March 2027",
    resumeBullets: [
      "Completed SIG's 8-week Tech AI program: RAG, MCPs, agent orchestration, context engineering, LoRA, SLMs, harness engineering.",
      "Built AuditBot, automating SIG LLP’s annual audit for 40+ accountants; 20,000 requests per day, flagging financial-statement issues.",
      "Engineered AuditBot end-to-end: a VM-hosted, load-balanced web app; OCR and deterministic checks feed LLM-based audit evaluation.",
      "Developed SIG's AI Knowledge Bot on a HippoRAG 2 architecture based on vector retrieval seeding knowledge-graph search.",
      "Powered by embedding-based retrieval, knowledge-graph RAG, and an agentic fallback layer answering when retrieval evidence runs thin.",
    ],
    details:
      "Completed SIG's 8-week Tech AI program covering RAG, MCPs, agent orchestration, context engineering, LoRA, SLMs, and harness engineering. Built AuditBot for the annual audit of 40+ accountants, processing 20,000 requests per day and flagging financial-statement issues, and an AI Knowledge Bot using HippoRAG 2, vector retrieval, and an agentic fallback layer.",
  },
  {
    company: "Exelon – PECO | Technical Services",
    logo: "peco-energy",
    position: "AI & Automation Intern",
    period: "March 2026 – September 2026",
    resumeBullets: [
      "Engineered PM-AI, a RAG chatbot for Distribution Standards: vector-indexed standards, hybrid retrieval, serving 100+ engineers.",
      "Built AVIS, a vision-language model + LLM defect-detection system for utility infrastructure inspection, deployed for field crews.",
      "Built the AVIS pipeline: an autonomous drone captures field images; multimodal LLMs audit repairs against PDF-extracted work orders.",
      "Cut audit workflow overhead by 83% via AVIS and PECO automations, processing thousands of daily field-audit records.",
    ],
    details:
      "Built PM-AI, a RAG chatbot for Distribution Standards serving 100+ engineers, and AVIS, a vision-language and LLM defect-detection system for utility inspections. Automated drone image capture and audit-repair workflows, reducing audit overhead by 83% across thousands of daily field-audit records.",
  },
  {
    company: "Exelon – PECO | Distribution Standards",
    logo: "peco-energy",
    position: "Systems Engineer Intern",
    period: "September 2025 – March 2026",
    resumeBullets: [
      "Provisioned and configured an on-premises VM hosting Power BI dashboards with real-time operational reporting, serving 50+ engineers.",
      "Automated PUC reporting + Circuit Patrol with deterministic Python scripts, stateless, headless, VM-hosted, saving 20+ hours monthly.",
      "Managed 300+ work orders with 100% compliance via prioritization and tracking; conducted 6 field audits across PECO territories.",
    ],
    details:
      "Configured an on-premises VM for real-time Power BI reporting serving 50+ engineers. Automated PUC reporting and Circuit Patrol with Python, saving 20+ hours monthly; managed 300+ work orders at 100% compliance and conducted six PECO field audits.",
  },
  {
    company: "Drexel University | College of Engineering",
    logo: "drexel-university",
    position: "Lead Researcher & Founder, Drexel Alumni Labs (Visionii)",
    period: "June 2025 – September 2026",
    resumeBullets: [
      "Led 5 engineers creating an NVIDIA Jetson Nano edge-inference safety device running YOLOv8 vision models for campus threat detection.",
      "Fine-tuned YOLOv8 to detect firearms, aggression, and falls; layered audio detection of calls for help - multimodal edge inference.",
      "Monitored 40+ live camera feeds; cut incident response to under 60 seconds with 94% detection accuracy and 73% fewer false alarms.",
      "Co-authoring a Drexel publication on AI security deployment architecture covering the Visionii edge-inference pipeline.",
    ],
    details:
      "Led five engineers building a Jetson Nano safety device with YOLOv8 vision and audio-based multimodal detection. Monitored 40+ live camera feeds, achieving 94% detection accuracy, 73% fewer false alarms, and incident response under 60 seconds.",
  },
  {
    company: "Drexel University | College of Computing",
    logo: "drexel-university",
    position: "Technical Ambassador",
    period: "March 2025 – Present",
    resumeBullets: [
      "Hosted 20+ hackathons and multiple CCI events, coordinating logistics, scheduling, and student juries, as well as aiding professors.",
      "Built an LLM ticket pipeline that processes 100+ CCI support tickets at once, routing them to the correct on-call ambassador staff.",
      "Auto-triage and auto-resolve support tickets with LangChain + Ollama; cut manual support overhead by 70% at CCI’s help desk.",
    ],
    details:
      "Hosted 20+ hackathons and CCI events, coordinating logistics and supporting professors. Built an LLM ticket pipeline for 100+ support tickets at once, using LangChain and Ollama to automate triage and resolution and reduce manual support overhead by 70%.",
  },
];

export const skills = [
  "Python",
  "C/C++",
  "SQL",
  "Qdrant",
  "PostgreSQL",
  "SQLite",
  "Git",
  "GitLab CI/CD",
  "PyTorch",
  "FastAPI",
  "LangChain",
  "LangGraph",
  "RAG",
  "MCP",
  "LoRA",
  "n8n",
  "Pytest",
  "OpenCV",
  "Hugging Face",
  "Docker",
  "Kubernetes",
  "Linux",
  "Tailscale",
  "React",
  "Next.js",
  "AWS",
  "Azure",
  "GCP",
  "Ollama",
  "vLLM",
  "NVIDIA Jetson",
];

export const education = "Computer Engineering — Drexel University";
