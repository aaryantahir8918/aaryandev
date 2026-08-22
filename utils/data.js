export const personal = {
  name: "Muhammad Aaryan Tahir",
  brand: "Aaryan Tahir",
  title: "Electrical & Computer Engineer • AI & Systems Builder",
  university: "Drexel University",
  location: "Philadelphia, PA",
  email: "at3624@drexel.edu",
  phone: "+1 267 881 5623",
  status: "AI Co-op at Susquehanna International Group (SIG) • Drexel ECE",
  links: {
    github: "https://github.com/aaryantahir8918",
    linkedin: "https://www.linkedin.com/in/muhammad-aaryan-tahir-807b3b2bb/",
    resume: "/resume.pdf",
    resumeDrive:
      "https://drive.google.com/file/d/19OYYgkC8cym_eOqSGMDnyB2OMvG_9RZm/view?usp=sharing",
    email: "mailto:at3624@drexel.edu",
    visionAi: "https://visionii.vercel.app",
  },
};

export const stats = [
  { value: "94%", label: "Real-time threat detection accuracy via Vision AI" },
  { value: "83%", label: "Audit workflow overhead reduction at PECO via AVIS" },
  { value: "5,000+", label: "Students served monthly by on-premise CCI-Bot" },
  { value: "30%", label: "Wait time cut across 1,000+ users via Drexel Bench" },
];

export const about = {
  intro:
    "I am an Electrical and Computer Engineering student at Drexel University concentrating in Computer Science, with enterprise AI co-op experience at Susquehanna International Group (SIG) and Exelon/PECO. I build and deploy production machine learning systems, real-time edge inference pipelines, and scalable on-premise LLM platforms.",
  detail:
    "As Lead Researcher and Founder of Drexel Alumni Labs (Vision AI), I lead a team of 5 researchers developing edge-inference computer vision devices that monitor 40+ camera feeds simultaneously on Nvidia Jetson hardware. My work bridges deep hardware engineering, autonomous agent architectures, and enterprise AI systems.",
};

export const projects = [
  {
    title: "Vision AI (Drexel Alumni Labs)",
    category: "Edge AI & Threat Detection",
    role: "Lead Researcher & Founder • STAR Scholar",
    description:
      "Autonomous edge-inference computer vision safety platform monitoring 40+ camera feeds simultaneously using Nvidia Jetson devices. Cuts incident response times to under 60 seconds with 94% detection accuracy and 73% fewer false alarms. Co-authoring publication with Drexel faculty.",
    tools: ["Python", "PyTorch", "Nvidia Jetson", "OpenCV", "FastAPI", "Docker", "Next.js"],
    demo: "https://visionii.vercel.app",
    github: "https://github.com/aaryantahir8918/Vision",
    featured: true,
  },
  {
    title: "PM-AI & AVIS Defect Detection",
    category: "Enterprise GenAI & Computer Vision",
    role: "AI & Automation Intern • Exelon / PECO",
    description:
      "Engineered PM-AI, an enterprise RAG-powered chatbot trained on 15+ years of departmental data for 100+ active users. Developed AVIS, an autonomous LLM + computer vision defect detection and standards validation system with companion drone mission automation, slashing audit overhead by 83%.",
    tools: ["Python", "LangChain", "RAG", "Vector DBs", "Computer Vision", "AI Drones", "Power BI"],
    demo: "",
    github: "https://github.com/aaryantahir8918",
    featured: true,
  },
  {
    title: "CCI-Bot (Drexel CCI)",
    category: "On-Premise Enterprise LLM",
    role: "Full Stack AI Developer",
    description:
      "Deployed on-premise LLM chatbot trained on 10+ years of Drexel support data, serving 5,000+ students monthly with an 86% satisfaction rate and 20% wait time reduction. Hosted entirely on private Linux servers with zero cloud dependency.",
    tools: ["Ollama", "HuggingFace", "n8n", "Vector Storage", "Linux Server", "TDX"],
    demo: "",
    github: "https://github.com/aaryantahir8918",
    featured: true,
  },
  {
    title: "Aarz (Autonomous Agent Runtime)",
    category: "AI Agent Architecture",
    role: "Lead Engineer & Architect",
    description:
      "Architected a complete autonomous agent runtime from scratch with an adaptive planning loop, local tool-calling protocol, custom persistent memory system, and sandboxed code execution pipeline.",
    tools: ["Python", "Multi-Agent Systems", "Tool-Calling", "LLM Guardrails", "Eval Frameworks"],
    demo: "",
    github: "https://github.com/aaryantahir8918",
    featured: false,
  },
  {
    title: "Drexel Bench",
    category: "IoT & Smart Campus Infrastructure",
    role: "Lead Hardware & Full Stack Engineer",
    description:
      "Engineered an IoT seating tracker using Raspberry Pi/ESP32, ultrasonic sensors, OLED displays, and a real-time web portal in collaboration with Drexel Dining, cutting student wait times by 30% for 1,000+ users.",
    tools: ["Raspberry Pi", "ESP32", "OLED", "C++", "JavaScript", "HTML/CSS", "Blender 3D"],
    demo: "",
    github: "https://github.com/aaryantahir8918",
    featured: false,
  },
  {
    title: "What’s in My Fridge",
    category: "Full Stack Web Application",
    role: "Full Stack Developer & Team Lead",
    description:
      "Interactive full-stack recipe suggestion web app that dynamically generates meal ideas from available pantry ingredients with high-efficiency SQL query structures and responsive UI cards.",
    tools: ["React.js", "SQL", "JavaScript", "REST APIs", "CSS Modules"],
    demo: "",
    github: "https://github.com/aaryantahir8918",
    featured: false,
  },
];

export const experiences = [
  {
    company: "Susquehanna International Group (SIG)",
    location: "Bala Cynwyd, PA",
    position: "Artificial Intelligence Co-op",
    period: "Sep 2026 – Present",
    details: [
      "Building LLM- and NLP-powered automation tools at a leading proprietary trading firm, applying generative AI to enterprise workflows.",
      "Developing production-oriented AI pipelines across cloud infrastructure (AWS/Azure/GCP), applying modern MLOps practices.",
      "Partnering with SIG's technology team to architect AI-driven systems for firmwide automation initiatives.",
    ],
    skills: ["Generative AI", "LLMs", "Python", "Cloud (AWS/Azure)", "MLOps"],
  },
  {
    company: "Exelon – PECO | Technical Services",
    location: "Philadelphia, PA",
    position: "AI & Automation Intern",
    period: "Mar 2026 – Sep 2026",
    details: [
      "Deployed PM-AI, an enterprise RAG-powered AI Chatbot trained on 15+ years of departmental data, serving 100+ active users across PECO.",
      "Engineered AVIS, a fully autonomous Large Language Model + computer vision defect detection and Standards validation system.",
      "Architected a custom AI-powered drone for AVIS field deployment with automated pipelines in mission planning and job selection.",
      "Reduced audit workflow overhead by 83% and in-field manual labor by 60% through AVIS and custom automations.",
    ],
    skills: ["RAG / LangChain", "Computer Vision", "AI Drones", "Python", "Vector DBs"],
  },
  {
    company: "Exelon – PECO | Distribution Standards",
    location: "Philadelphia, PA",
    position: "Preventative Maintenance Engineer Intern",
    period: "Sep 2025 – Mar 2026",
    details: [
      "Deployed a Department Server to host automated operational scripts and multiple Power BI dashboards for real-time data reporting.",
      "Automated multiple departmental workflows, including monthly PUC reporting and Circuit Patrol, saving 20+ hours of monthly reporting effort.",
      "Managed 300+ work orders for defective distribution poles, achieving 100% compliance across 3 PECO territories.",
      "Conducted 6 field audits across 3 PECO territories, ensuring 100% WO Standards compliance.",
    ],
    skills: ["Power BI", "Python Automation", "Server Admin", "Standards Compliance"],
  },
  {
    company: "Drexel University | College of Engineering",
    location: "Philadelphia, PA",
    position: "Lead Researcher and Founder: Drexel Alumni Labs (Vision AI)",
    period: "Jun 2025 – Present",
    details: [
      "Led a team of 5 researchers to deploy an edge-inference computer vision safety device for autonomous multi-feed threat detection across campus.",
      "Monitors 40+ camera feeds simultaneously using Nvidia Jetson, Vision, and Edge AI, cutting incident response time to under 60 seconds.",
      "Achieved 94% detection accuracy and 73% reduction in false alarms by training real-time threat detection models with mass datasets.",
      "Co-authoring publication with Drexel faculty on AI security systems, documenting Vision AI's architecture and real-world deployment.",
    ],
    skills: ["Nvidia Jetson", "PyTorch", "Edge AI", "Computer Vision", "Research Leadership"],
  },
  {
    company: "Drexel University | College of Computing & Informatics (CCI)",
    location: "Philadelphia, PA",
    position: "Senior Technical Ambassador",
    period: "Mar 2025 – Present",
    details: [
      "Directed a team of 12 Technical Ambassadors on tasks across Canvas, Blackboard, and 20+ university hackathons and technical events.",
      "Engineered an LLM-powered ticket automation system that processes 100+ support tickets simultaneously, reducing manual support overhead by 70%.",
    ],
    skills: ["Team Leadership", "LLM Automation", "Technical Operations", "Ticket Handling"],
  },
];

export const leadership = [
  {
    title: "Student Advisor for Senior Design",
    organization: "Drexel College of Engineering",
    description:
      "Guide Senior Design teams through project planning, technical troubleshooting, and milestone delivery as a bridge to faculty advisors. Unblock 5-7 design teams per term across hardware and software.",
  },
  {
    title: "Club Sports Supervisor",
    organization: "Drexel University Recreation",
    description:
      "Oversee 300+ clubs in sports operations, coordinating scheduling, facility use, and team logistics for safe athletic programming for 1,500+ student athletes across 40+ clubs.",
  },
  {
    title: "Technology and Digital Communications Coordinator",
    organization: "The Step School System",
    description:
      "Manage technology systems and digital communication channels, supporting outreach initiatives and reliable information flow org-wide.",
  },
  {
    title: "Engineering Peer Mentor (Software & Electrical)",
    organization: "National University of Sciences and Technology (NUST)",
    description:
      "Mentored engineering students in software and electrical coursework; conducted 1:1 architecture walkthroughs, code reviews, and debug sessions, accelerating mentees' time-to-first-feature by ~30%.",
  },
];

export const skillCategories = [
  {
    category: "GenAI, LLMOps & Machine Learning",
    items: [
      "PyTorch",
      "OpenCV",
      "LangChain",
      "LangGraph",
      "HuggingFace",
      "Ollama",
      "Qdrant",
      "Pinecone",
      "RAG Pipelines",
      "Vector DBs",
      "MLOps",
    ],
  },
  {
    category: "Languages & Software Engineering",
    items: [
      "Python",
      "C#",
      "C/C++",
      "JavaScript",
      "TypeScript",
      "SQL",
      "React",
      "Next.js",
      "FastAPI",
      "HTML5/SCSS",
    ],
  },
  {
    category: "Cloud, Linux & Infrastructure",
    items: [
      "AWS",
      "Azure",
      "Docker",
      "Kubernetes",
      "Linux (Ubuntu/Debian)",
      "GitLab CI/CD",
      "Git",
      "n8n",
      "Power BI",
    ],
  },
  {
    category: "Embedded, Hardware & Edge AI",
    items: [
      "Nvidia Jetson",
      "Raspberry Pi",
      "ESP32",
      "Arduino",
      "Microcontrollers",
      "Sensors & Actuators",
      "Circuit Design",
      "IoT Protocols",
    ],
  },
  {
    category: "CAD, 3D Modeling & Design",
    items: [
      "Blender",
      "SolidWorks",
      "AutoCAD",
      "Fusion 360",
      "ArcGIS",
      "Figma",
      "Adobe Photoshop",
      "After Effects",
    ],
  },
];

export const skills = [
  "Python",
  "PyTorch",
  "Nvidia Jetson",
  "LangChain",
  "OpenCV",
  "React",
  "Next.js",
  "Docker",
  "Kubernetes",
  "C/C++",
  "C#",
  "SQL",
  "AWS",
  "Azure",
  "Linux",
  "Raspberry Pi",
  "ESP32",
  "Blender",
];

export const education = {
  degree: "B.S. in Electrical & Computer Engineering",
  concentration: "Concentration in Computer Science",
  institution: "Drexel University",
  location: "Philadelphia, PA",
  timeline: "Expected June 2028",
  honors: [
    "Dean’s List",
    "Drexel Founder Scholar (Merit Scholarship)",
    "STAR Scholar (Students Tackling Advanced Research)",
  ],
  highlights:
    "Rigorous curriculum spanning Embedded Systems, Real-Time Edge Computing, Autonomous Systems, and Applied Machine Learning.",
};

