import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { Github, Linkedin, Mail, ExternalLink, Terminal, Cpu, Database, Server, ChevronDown, Download, Code, Brain, Zap, Layers, BookOpen, ArrowRight, GraduationCap, MapPin, Network, Workflow, Lock } from 'lucide-react';

// --- Data ---

const PERSONAL_DETAILS = {
    name: "Perumalla Surya Pranav",
    role: "AI Engineer | Building Reliable GenAI Systems, RAG Pipelines & LLM Orchestration",
    tagline: "I design and ship production-ready GenAI systems — treating LLMs as unreliable dependencies and building guardrails with orchestration, retrieval, caching, and fallback logic.",
    credibilityLine: "Built multi-backend LLM orchestration engines, offline RAG systems, and agent-driven academic platforms used in real workflows.",
    location: "Hyderabad, India",
    email: "suryapranavperumalla@gmail.com",
    phone: "+91 7780688133",
    github: "https://github.com/surya-p7",
    linkedin: "https://www.linkedin.com/in/surya-pranav-perumalla-266311367",
};

const EDUCATION = [
    {
        degree: "B.Tech in Computer Science (Data Science)",
        institution: "Vignan Institute of Technology and Science",
        location: "Hyderabad, India",
        period: "2022 – 2026",
        status: "Current CGPA: 8.19"
    }
];

const EXPERIENCE = [
    {
        company: "DimensionLeap Technologies Pvt. Ltd.",
        role: "AI / GenAI Intern",
        period: "Dec 2025 – Present",
        logo: "/dimensionleap.jfif",
        linkedIn: "https://in.linkedin.com/company/dimensionleap-technologies-pvt-ltd",
        description: "Core contributor to an Academic AI Agent system for curriculum intelligence.",
        achievements: [
            "Designed caching strategies reducing API latency by 65% for curriculum data retrieval.",
            "Built knowledge-base–driven workflows (JSON/Structured) eliminating 90% of PDF parsing errors.",
            "Integrated multi-agent coordination serving 500+ academic queries with 98% accuracy."
        ],
        tech: ["GenAI Agents", "RAG", "System Design", "CrewAI"]
    },
    {
        company: "L&T Technology Services (LTTS)",
        role: "AI / GenAI Intern",
        period: "May 2025 – Aug 2025",
        logo: "/ltts.jpg",
        linkedIn: "https://www.linkedin.com/company/lntts/",
        description: "Researched and implemented enterprise-grade LLM solutions using IBM Granite.",
        achievements: [
            "Reduced hallucination rate by 40% using strict prompt constraints and retrieval grounding.",
            "Built offline RAG pipelines processing 10,000+ document pages with 95% extraction accuracy.",
            "Delivered React dashboards visualizing AI insights for 15+ enterprise stakeholders."
        ],
        tech: ["IBM Granite", "LangChain", "FAISS", "Node.js", "React"]
    }
];

const PROJECTS = [
    {
        title: "PromptForge",
        subtitle: "LLM Orchestration Engine for Reliable GenAI Systems",
        category: "LLM Orchestration",
        impactHook: "A production-focused LLM orchestration engine that enables deterministic behavior across multiple providers using reverse prompting, dynamic prompt construction, and automatic fallback.",
        problem: "Modern LLM applications are brittle — responses vary across providers, failures are silent, and hallucinations are hard to control in production.",
        points: [
            "Designed an orchestration layer that treats LLMs as unreliable external services",
            "Implemented reverse prompting and dynamic prompt assembly to maintain output consistency",
            "Added automatic fallback across Gemini, OpenAI, Ollama, and mock backends",
            "Built a RAG-ready retriever layer using FAISS and sentence-transformers",
            "Dockerized the system with CI-ready workflows for local and offline execution"
        ],
        outcome: "Enables teams to build GenAI systems that continue working even when models fail, drift, or return inconsistent outputs.",
        stats: "Multi-Backend",
        tech: ["Python", "FAISS", "sentence-transformers", "Gemini", "OpenAI", "Ollama", "Docker", "CI"],
        color: "from-gray-800 to-black",
        image: "/promptf.png",
        github: "https://github.com/surya-p7/PromptForge",
        demo: null,
        isFlagship: true
    },
    {
        title: "Offline RFP Analyzer",
        subtitle: "Privacy-First RAG System for Confidential Documents",
        category: "Enterprise GenAI",
        impactHook: "An offline, privacy-preserving RAG system for analyzing large RFP documents in air-gapped enterprise environments.",
        problem: "Enterprises handling sensitive RFPs cannot send documents to cloud-hosted LLM APIs, yet still need fast summarization and query-based exploration.",
        points: [
            "Designed a fully offline RAG pipeline using IBM Granite via Ollama",
            "Implemented structured document parsing with OCR for scanned PDFs",
            "Used FAISS for semantic retrieval with strict grounding",
            "Enforced context-only answering to reduce hallucination",
            "Optimized chunking and retrieval strategies for long documents"
        ],
        outcome: "Reduced manual RFP review effort while maintaining data confidentiality and deterministic responses.",
        stats: "Offline RAG",
        tech: ["Python", "IBM Granite", "Ollama", "FAISS", "PaddleOCR", "RAG"],
        color: "from-gray-700 to-gray-900",
        image: "/RFP.png",
        imagePosition: "left",
        github: "https://github.com/surya-p7",
        demo: null,
        isFlagship: false
    },
    {
        title: "AI Image Caption Generator",
        subtitle: "Production-Ready Vision-Language App",
        category: "Full-Stack AI",
        impactHook: "A full-stack image captioning application delivering contextual, multilingual captions with a production-grade backend.",
        problem: "Most image captioning demos fail in real usage due to unstable APIs, poor deployment practices, and lack of observability.",
        points: [
            "Developed a FastAPI backend using Gemini Vision Pro",
            "Designed API-first architecture with environment isolation",
            "Implemented Dockerized deployment and CI/CD pipelines",
            "Focused on reliability, uptime, and predictable inference behavior"
        ],
        outcome: "Demonstrates end-to-end ownership: model integration, backend engineering, deployment, and frontend integration.",
        stats: "Production-Ready",
        tech: ["FastAPI", "Gemini Vision Pro", "React", "Docker", "CI/CD"],
        color: "from-gray-600 to-gray-800",
        image: "/AI_IMAGE_CAPTION.png",
        github: "https://github.com/surya-p7/image_caption_backup",
        demo: null,
        isFlagship: false
    }
];

const SKILLS = {
    "GenAI Systems & Orchestration": [
        "LLM Orchestration Engines",
        "Reverse Prompting",
        "Multi-provider Adapters",
        "Automatic Fallback Handling",
        "Deterministic Behavior"
    ],
    "RAG Architectures": [
        "FAISS-based Retrievers",
        "Sentence-transformers",
        "Structured KB Design",
        "JSON-first Knowledge Bases",
        "Offline RAG Pipelines"
    ],
    "Agent Frameworks & Tooling": [
        "CrewAI & Multi-Agent Systems",
        "LangChain Orchestration",
        "Tool Calling & Coordination",
        "Shared Memory Strategies",
        "Curriculum Intelligence"
    ],
    "Performance & Reliability": [
        "Response Caching Layers",
        "Latency Reduction",
        "Hallucination Mitigation",
        "Backend Failure Recovery",
        "Docker & CI/CD"
    ]
};

const BLOG_POSTS = [
    {
        title: "The AI Engineer: Building the Future of Applications with GenAI",
        description: "Explores how Generative AI is reshaping product engineering, shifting from AI as a feature to AI-first products. Highlights the rise of the AI Engineer role, AI-native pipelines, and how prompt testing, orchestration, and monitoring define the next era of software.",
        link: "https://medium.com/@suryapranavperumalla/the-ai-engineer-building-the-future-of-applications-with-genai-3d5e53c600dd",
        date: "Latest"
    },
    {
        title: "From Machine Learning to MLOps: The Evolution of AI Engineering",
        description: "A deep dive into the journey of machine learning into production-ready systems. Covers the challenges of scaling ML, the birth of MLOps, and best practices for CI/CD, monitoring, and automation in ML pipelines—making AI not just experimental, but truly enterprise-ready.",
        link: "https://medium.com/@suryapranavperumalla/from-machine-learning-to-mlops-the-evolution-of-ai-engineering-8a8450d11895",
        date: "Guide"
    }
];

// --- Components ---

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const navItems = ['Why Me', 'Experience', 'Work', 'Blog', 'Contact'];

    return (
        <>
            {/* Top Navbar */}
            <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100">
                <div className="max-w-6xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
                    {/* Brand with Photo */}
                    <motion.a
                        href="#"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="flex items-center gap-3"
                    >
                        <img
                            src={`${PERSONAL_DETAILS.github}.png`}
                            alt={PERSONAL_DETAILS.name}
                            className="w-10 h-10 rounded-full object-cover border-2 border-gray-100"
                            onError={(e) => {
                                e.currentTarget.src = "https://api.dicebear.com/7.x/avataaars/svg?seed=Felix";
                            }}
                        />
                        <div className="hidden sm:block">
                            <p className="font-bold text-gray-900 text-sm leading-tight">{PERSONAL_DETAILS.name.split(' ').slice(1).join(' ')}</p>
                            <div className="flex items-center gap-1.5">
                                <span className="text-xs text-gray-500">AI Engineer</span>
                                <span className="flex items-center gap-1 text-xs text-green-600 font-medium">
                                    <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
                                    Open to work
                                </span>
                            </div>
                        </div>
                    </motion.a>

                    {/* Desktop Nav */}
                    <div className="hidden md:flex gap-6 text-sm font-medium text-gray-600">
                        {navItems.map((item, i) => (
                            <motion.a
                                key={item}
                                href={`#${item.toLowerCase().replace(' ', '')}`}
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                                className="hover:text-black transition-colors"
                            >
                                {item}
                            </motion.a>
                        ))}
                    </div>

                    {/* Mobile Hamburger Button */}
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
                        aria-label="Toggle menu"
                    >
                        <div className="w-6 flex flex-col gap-1.5">
                            <motion.span
                                animate={{ rotate: isOpen ? 45 : 0, y: isOpen ? 8 : 0 }}
                                className="block h-0.5 w-6 bg-black rounded-full origin-center"
                            />
                            <motion.span
                                animate={{ opacity: isOpen ? 0 : 1 }}
                                className="block h-0.5 w-6 bg-black rounded-full"
                            />
                            <motion.span
                                animate={{ rotate: isOpen ? -45 : 0, y: isOpen ? -8 : 0 }}
                                className="block h-0.5 w-6 bg-black rounded-full origin-center"
                            />
                        </div>
                    </button>
                </div>

                {/* Mobile Menu Overlay */}
                <AnimatePresence>
                    {isOpen && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="md:hidden bg-white border-t border-gray-100 overflow-hidden"
                        >
                            <div className="px-6 py-4 flex flex-col gap-4">
                                {navItems.map((item, i) => (
                                    <motion.a
                                        key={item}
                                        href={`#${item.toLowerCase().replace(' ', '')}`}
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: i * 0.05 }}
                                        onClick={() => setIsOpen(false)}
                                        className="text-lg font-medium text-gray-700 hover:text-black transition-colors py-2 border-b border-gray-100 last:border-0"
                                    >
                                        {item}
                                    </motion.a>
                                ))}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </nav>

            {/* Mobile Bottom Nav */}
            <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-t border-gray-200 safe-area-bottom">
                <div className="flex justify-around items-center h-16 px-2">
                    {[
                        { name: 'Why Me', icon: '💡', href: '#whyme' },
                        { name: 'Work', icon: '🚀', href: '#work' },
                        { name: 'Experience', icon: '💼', href: '#experience' },
                        { name: 'Blog', icon: '📝', href: '#blog' },
                        { name: 'Contact', icon: '📧', href: '#contact' }
                    ].map((item) => (
                        <a
                            key={item.name}
                            href={item.href}
                            className="flex flex-col items-center gap-0.5 text-gray-600 hover:text-black transition-colors px-3 py-2"
                        >
                            <span className="text-lg">{item.icon}</span>
                            <span className="text-[10px] font-medium">{item.name}</span>
                        </a>
                    ))}
                </div>
            </nav>
        </>
    );
};


const Hero = () => {
    const { scrollY } = useScroll();
    const y1 = useTransform(scrollY, [0, 500], [0, 200]);
    const y2 = useTransform(scrollY, [0, 500], [0, -150]);

    const nameWords = PERSONAL_DETAILS.name.split(" ");

    return (
        <section className="min-h-screen pt-32 pb-20 px-6 relative overflow-hidden flex items-center">
            {/* Abstract Background Elements - Greyscale for monochrome theme */}
            <motion.div style={{ y: y1 }} className="absolute top-20 right-[10%] w-96 h-96 bg-gray-100 rounded-full blur-3xl opacity-30 -z-10" />
            <motion.div style={{ y: y2 }} className="absolute bottom-20 left-[10%] w-72 h-72 bg-gray-50 rounded-full blur-3xl opacity-30 -z-10" />

            <div className="max-w-6xl mx-auto w-full grid md:grid-cols-2 gap-12 items-center">
                <div className="order-2 md:order-1">


                    <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-gray-900 mb-6 leading-[1.1]">
                        {/* Staggered Text Reveal - Name */}
                        <div className="flex flex-wrap gap-x-3 gap-y-1">
                            {nameWords.map((word, i) => (
                                <motion.span
                                    key={i}
                                    initial={{ y: 100, opacity: 0, rotate: 5 }}
                                    animate={{ y: 0, opacity: 1, rotate: 0 }}
                                    transition={{
                                        duration: 0.8,
                                        delay: i * 0.1,
                                        type: "spring",
                                        stiffness: 100
                                    }}
                                    className="inline-block origin-bottom-left"
                                >
                                    {word}
                                </motion.span>
                            ))}
                        </div>
                    </h1>

                    <motion.h2
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.6, duration: 0.8 }}
                        className="text-xl md:text-2xl font-medium text-gray-700 mb-6 flex items-center gap-2"
                    >
                        <span className="w-8 h-1 bg-black rounded-full inline-block"></span>
                        {PERSONAL_DETAILS.role}
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.8, duration: 0.8 }}
                        className="text-lg text-gray-600 max-w-xl mb-4 leading-relaxed"
                    >
                        {PERSONAL_DETAILS.tagline}
                    </motion.p>

                    {/* Credibility Line */}
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.9, duration: 0.8 }}
                        className="text-sm text-gray-400 max-w-xl mb-10 leading-relaxed italic"
                    >
                        {PERSONAL_DETAILS.credibilityLine}
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1 }}
                        className="flex flex-wrap gap-4"
                    >
                        <a href="#work" className="bg-black text-white px-8 py-4 rounded-full font-medium hover:bg-gray-800 transition-all flex items-center gap-2 group">
                            View Projects
                            <ChevronDown className="group-hover:translate-y-1 transition-transform" size={18} />
                        </a>
                        <a
                            href="/resume.pdf"
                            download
                            className="bg-gray-100 text-black px-8 py-4 rounded-full font-medium hover:bg-gray-200 transition-all flex items-center gap-2"
                        >
                            Download CV
                            <Download size={18} />
                        </a>
                    </motion.div>
                </div>

                {/* Profile Photo Section */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9, rotate: -5 }}
                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                    transition={{ delay: 0.4, duration: 0.8 }}
                    className="order-1 md:order-2 flex justify-center md:justify-end"
                >
                    <div className="relative w-64 h-64 md:w-80 md:h-80">
                        <div className="absolute inset-0 bg-gray-100 rounded-full blur-2xl opacity-50 animate-pulse" />
                        <div className="relative w-full h-full rounded-full border-4 border-white shadow-2xl overflow-hidden bg-gray-100">
                            {/* Using GitHub Profile Image as a smart default */}
                            <img
                                src={`${PERSONAL_DETAILS.github}.png`}
                                alt={PERSONAL_DETAILS.name}
                                className="w-full h-full object-cover"
                                onError={(e) => {
                                    e.currentTarget.src = "https://api.dicebear.com/7.x/avataaars/svg?seed=Felix"; // Fallback avatar
                                }}
                            />
                        </div>
                        {/* Floating Badge */}
                        <motion.div
                            animate={{ y: [0, -10, 0] }}
                            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                            className="absolute bottom-4 -left-4 bg-white/90 backdrop-blur-sm p-3 rounded-xl shadow-lg border border-gray-100 flex items-center gap-3"
                        >
                            <div className="bg-gray-100 p-2 rounded-full text-black">
                                <Code size={20} />
                            </div>
                            <div className="text-sm">
                                <p className="font-bold text-gray-800">Open for Work</p>
                                <p className="text-xs text-gray-500">GenAI & Full Stack</p>
                            </div>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

const ValueProp = () => {
    return (
        <section id="whyme" className="py-24 bg-gray-50">
            <div className="max-w-6xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="grid md:grid-cols-2 gap-16 items-center"
                >
                    {/* Narrative Side */}
                    <div>
                        <div className="flex items-center gap-2 mb-4">
                            <div className="h-1 w-10 bg-black rounded-full" />
                            <span className="text-sm font-bold uppercase tracking-widest text-gray-500">What I Actually Do</span>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold mb-6 tracking-tighter leading-tight">
                            I work on GenAI as a <span className="text-gray-500 line-through decoration-2 decoration-gray-300">demo</span> <span className="underline decoration-black decoration-4 underline-offset-4">systems</span> problem.
                        </h2>
                        <p className="text-lg text-gray-600 leading-relaxed mb-8">
                            My focus is on making LLM-based applications deterministic, observable, and production-ready. I treat LLMs as unreliable dependencies and design systems that remain stable when they fail.
                        </p>
                    </div>

                    {/* AI Productivity Visual */}
                    <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm relative overflow-hidden">
                        <div className="absolute -top-4 -right-4 w-20 h-20 bg-gray-100 rounded-full blur-2xl -z-10" />

                        {/* AI Multiplier Animation */}
                        <div className="mb-0">
                            {/* Top Row: Equation */}
                            <div className="flex items-center justify-center gap-3 md:gap-4 mb-8">
                                <motion.div
                                    initial={{ scale: 0.8, opacity: 0 }}
                                    whileInView={{ scale: 1, opacity: 1 }}
                                    viewport={{ once: true }}
                                    className="flex flex-col items-center gap-2"
                                >
                                    <div className="w-14 h-14 md:w-16 md:h-16 bg-black rounded-full flex items-center justify-center text-white text-2xl font-bold font-mono">
                                        1
                                    </div>
                                    <span className="text-xs font-semibold text-gray-400 uppercase tracking-wide">Engineer</span>
                                </motion.div>

                                <motion.div
                                    initial={{ scale: 0, rotate: -15 }}
                                    whileInView={{ scale: 1, rotate: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.2 }}
                                    className="text-orange-400 text-3xl"
                                >
                                    <Zap size={28} fill="currentColor" />
                                </motion.div>

                                <motion.div
                                    initial={{ scale: 0 }}
                                    whileInView={{ scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.4 }}
                                    className="bg-black px-5 py-2.5 rounded-full text-white font-bold text-lg border-2 border-transparent"
                                >
                                    + AI
                                </motion.div>

                                <motion.span
                                    initial={{ opacity: 0 }}
                                    whileInView={{ opacity: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.5 }}
                                    className="text-3xl font-bold text-gray-300 mx-1"
                                >
                                    =
                                </motion.span>

                                <motion.div
                                    initial={{ scale: 0.8, opacity: 0 }}
                                    whileInView={{ scale: 1, opacity: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.6 }}
                                    className="flex items-center gap-1.5"
                                >
                                    {[1, 2, 3, 4].map((n, i) => (
                                        <motion.div
                                            key={n}
                                            initial={{ scale: 0, opacity: 0 }}
                                            whileInView={{ scale: 1, opacity: 1 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: 0.8 + i * 0.1, type: "spring", stiffness: 200 }}
                                            className="w-9 h-9 md:w-10 md:h-10 bg-green-500 rounded-full flex items-center justify-center text-white shadow-sm"
                                        >
                                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                                <polyline points="20 6 9 17 4 12"></polyline>
                                            </svg>
                                        </motion.div>
                                    ))}
                                </motion.div>
                            </div>

                            {/* Headline */}
                            <motion.p
                                initial={{ opacity: 0, y: 10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 1.2 }}
                                className="text-center text-xl font-bold text-gray-900 mb-10"
                            >
                                I deliver <span className="text-green-600">4x output</span> using AI-powered workflows
                            </motion.p>
                        </div>

                        {/* What I've Built Section */}
                        <div className="border-t border-gray-100 pt-8">
                            <h3 className="font-bold text-sm mb-5 flex items-center gap-2 text-gray-500 uppercase tracking-wider">
                                <Zap className="text-black" size={16} fill="currentColor" />
                                What I've built:
                            </h3>
                            <ul className="space-y-4">
                                {[
                                    "LLM orchestration with auto-fallback",
                                    "Multi-agent academic systems",
                                    "Offline RAG for enterprise",
                                    "Cache-aware AI architectures"
                                ].map((item, i) => (
                                    <li key={i} className="flex items-start gap-3 text-gray-700 font-medium">
                                        <div className="mt-2 w-1.5 h-1.5 rounded-full bg-black shrink-0" />
                                        <span className="leading-snug">{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};


const Education = () => {
    return (
        <section className="py-10 px-6 bg-white border-b border-gray-100">
            <div className="max-w-6xl mx-auto">
                {/* Changed background from blue-50 to white, changed border to gray-200 */}
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 p-8 bg-white rounded-2xl border border-gray-200 shadow-sm">
                    <div className="flex items-start gap-4">
                        {/* Changed icon color to black */}
                        <div className="bg-gray-50 p-3 rounded-xl shadow-sm text-black border border-gray-100">
                            <GraduationCap size={28} />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-gray-900 tracking-tight">{EDUCATION[0].degree}</h3>
                            <p className="text-gray-600 font-medium flex items-center gap-2 mt-1">
                                {EDUCATION[0].institution}
                            </p>
                            <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                                <span className="flex items-center gap-1"><MapPin size={14} /> {EDUCATION[0].location}</span>
                                <span className="bg-gray-50 px-2 py-0.5 rounded border border-gray-200">{EDUCATION[0].period}</span>
                            </div>
                        </div>
                    </div>
                    <div className="text-right">
                        <span className="inline-block bg-black text-white px-4 py-2 rounded-full text-sm font-semibold">
                            {EDUCATION[0].status}
                        </span>
                    </div>
                </div>
            </div>
        </section>
    );
};

const Experience = () => {
    return (
        <section id="experience" className="py-32 px-6">
            <div className="max-w-6xl mx-auto">
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="mb-16"
                >
                    <h2 className="text-4xl font-bold mb-4 tracking-tighter">Experience</h2>
                    <div className="h-1 w-20 bg-black rounded-full" />
                </motion.div>

                <div className="space-y-12">
                    {EXPERIENCE.map((exp, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.2 }}
                            className="group relative pl-8 border-l-2 border-gray-200 hover:border-black transition-colors duration-500"
                        >
                            <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-white border-2 border-gray-300 group-hover:border-black group-hover:scale-125 transition-all duration-300" />

                            <div className="flex flex-col md:flex-row md:items-center justify-between mb-2">
                                <div className="flex items-center gap-3">
                                    {exp.logo && (
                                        <a href={exp.linkedIn} target="_blank" rel="noreferrer" className="shrink-0">
                                            <img
                                                src={exp.logo}
                                                alt={`${exp.company} logo`}
                                                className="w-10 h-10 rounded-lg object-contain bg-white border border-gray-100 p-1 hover:border-black transition-colors"
                                                onError={(e) => {
                                                    e.currentTarget.style.display = 'none';
                                                }}
                                            />
                                        </a>
                                    )}
                                    <h3 className="text-2xl font-bold group-hover:text-black transition-colors tracking-tight">{exp.company}</h3>
                                </div>
                                <span className="text-sm font-medium text-gray-400 bg-gray-50 px-3 py-1 rounded-full border border-gray-100 mt-2 md:mt-0">{exp.period}</span>
                            </div>

                            <h4 className="text-lg font-medium text-gray-700 mb-4">{exp.role}</h4>


                            <ul className="space-y-2 mb-6">
                                {exp.achievements.map((item, j) => (
                                    <li key={j} className="text-gray-600 flex items-start gap-2 text-sm leading-relaxed">
                                        <span className="mt-1.5 w-1.5 h-1.5 bg-black rounded-full shrink-0" />
                                        {item}
                                    </li>
                                ))}
                            </ul>

                            <div className="flex flex-wrap gap-2">
                                {exp.tech.map((t, k) => (
                                    <span key={k} className="text-xs font-semibold text-gray-500 bg-gray-100 px-2 py-1 rounded">
                                        {t}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

const Projects = () => {
    return (
        <section id="work" className="py-32 px-6 bg-white overflow-hidden">
            <div className="max-w-6xl mx-auto">
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="mb-20 flex justify-between items-end"
                >
                    <div>
                        <h2 className="text-4xl font-bold mb-4 tracking-tighter text-gray-900">Selected Projects</h2>
                        <div className="h-1 w-20 bg-black rounded-full" />
                    </div>
                </motion.div>

                <div className="space-y-12">
                    {PROJECTS.map((project, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className={`bg-white rounded-2xl overflow-hidden group border ${project.isFlagship ? 'border-black shadow-lg' : 'border-gray-200'} hover:shadow-xl transition-all duration-300`}
                        >
                            <div className="grid md:grid-cols-3 gap-0">
                                {/* Image Section */}
                                <div className={`h-64 md:h-auto bg-gradient-to-br ${project.color} relative overflow-hidden`}>
                                    {project.image ? (
                                        <img
                                            src={project.image}
                                            alt={project.title}
                                            className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity duration-500"
                                            style={{ objectPosition: project.imagePosition || 'center' }}
                                        />
                                    ) : (
                                        <div className="absolute inset-0 flex items-center justify-center">
                                            <Code className="text-white/90 w-16 h-16" />
                                        </div>
                                    )}

                                    {/* Badges */}
                                    <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                                        {project.isFlagship && (
                                            <span className="bg-black text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                                                ⭐ Flagship
                                            </span>
                                        )}
                                        <span className="bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-xs font-medium border border-white/20 text-white">
                                            {project.category}
                                        </span>
                                    </div>
                                </div>

                                {/* Content Section */}
                                <div className="md:col-span-2 p-8">
                                    <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-2 mb-4">
                                        <div>
                                            <h3 className="text-2xl font-bold tracking-tight text-gray-900">{project.title}</h3>
                                            <p className="text-sm text-gray-500 font-medium">{project.subtitle}</p>
                                        </div>
                                        <span className="text-black text-xs font-bold uppercase tracking-wider bg-gray-100 px-3 py-1.5 rounded-full shrink-0">
                                            {project.stats}
                                        </span>
                                    </div>

                                    {/* Impact Hook */}
                                    <p className="text-gray-700 font-medium mb-4 leading-relaxed">
                                        {project.impactHook}
                                    </p>

                                    {/* Problem */}
                                    <div className="bg-gray-50 rounded-lg p-4 mb-4 border-l-4 border-gray-300">
                                        <p className="text-sm text-gray-600">
                                            <span className="font-semibold text-gray-800">Problem: </span>
                                            {project.problem}
                                        </p>
                                    </div>

                                    {/* What I Built */}
                                    <div className="mb-4">
                                        <p className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">What I Built</p>
                                        <ul className="space-y-1.5">
                                            {project.points.slice(0, 4).map((point, j) => (
                                                <li key={j} className="flex items-start gap-2 text-sm text-gray-600 leading-relaxed">
                                                    <span className="mt-1.5 w-1.5 h-1.5 bg-black rounded-full shrink-0" />
                                                    {point}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    {/* Outcome */}
                                    <div className="bg-green-50 rounded-lg p-4 mb-6 border-l-4 border-green-500">
                                        <p className="text-sm text-green-800">
                                            <span className="font-semibold">Outcome: </span>
                                            {project.outcome}
                                        </p>
                                    </div>

                                    {/* Tech Stack */}
                                    <div className="flex flex-wrap gap-2 pt-4 border-t border-gray-100 mb-4">
                                        {project.tech.map((t, k) => (
                                            <span key={k} className="text-xs text-gray-600 bg-gray-50 border border-gray-200 px-2 py-1 rounded font-medium">
                                                {t}
                                            </span>
                                        ))}
                                    </div>

                                    {/* Links */}
                                    <div className="flex gap-4">
                                        {project.github && (
                                            <a href={project.github} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-sm text-gray-700 hover:text-black transition-colors font-semibold">
                                                <Github size={18} /> View Code
                                            </a>
                                        )}
                                        {project.demo && (
                                            <a href={project.demo} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-sm text-gray-700 hover:text-black transition-colors font-semibold">
                                                <ExternalLink size={18} /> Live Demo
                                            </a>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};


const Skills = () => {
    return (
        <section className="py-24 px-6 border-b border-gray-100 bg-gray-50/50">
            <div className="max-w-6xl mx-auto">
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="mb-16"
                >
                    <h2 className="text-4xl font-bold mb-4 tracking-tighter">Core Capabilities</h2>
                    <div className="h-1 w-20 bg-black rounded-full" />
                </motion.div>

                <div className="grid md:grid-cols-2 gap-12">
                    {Object.entries(SKILLS).map(([category, items], i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="bg-white p-8 rounded-2xl border border-gray-200 hover:border-black transition-colors duration-300"
                        >
                            <h3 className="text-xl font-bold mb-6 flex items-center gap-3 tracking-tight text-black">
                                {i === 0 && <Network className="text-black" size={24} />}
                                {i === 1 && <Database className="text-black" size={24} />}
                                {i === 2 && <Workflow className="text-black" size={24} />}
                                {i === 3 && <Lock className="text-black" size={24} />}
                                {category}
                            </h3>
                            <ul className="space-y-3">
                                {items.map((skill, j) => (
                                    <li key={j} className="flex items-start gap-3 text-gray-700 text-sm font-medium">
                                        <div className="mt-1.5 w-1.5 h-1.5 bg-gray-400 rounded-full shrink-0" />
                                        {skill}
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

const Blog = () => {
    return (
        <section id="blog" className="py-24 px-6 bg-gray-50">
            <div className="max-w-6xl mx-auto">
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="mb-16"
                >
                    <h2 className="text-4xl font-bold mb-4 tracking-tighter flex items-center gap-3">
                        Blog & Articles
                    </h2>
                    <div className="h-1 w-20 bg-black rounded-full" />
                </motion.div>

                <div className="grid md:grid-cols-2 gap-8">
                    {BLOG_POSTS.map((post, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.2 }}
                            whileHover={{ y: -5 }}
                            className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm hover:shadow-lg transition-all duration-300 group"
                        >
                            <div className="flex items-center justify-between mb-4">
                                {/* Changed pill from blue to gray/black */}
                                <span className="bg-gray-100 text-black px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider">
                                    {post.date}
                                </span>
                                <BookOpen size={20} className="text-gray-300 group-hover:text-black transition-colors" />
                            </div>

                            <h3 className="text-xl font-bold mb-3 tracking-tight group-hover:text-black transition-colors">
                                {post.title}
                            </h3>

                            <p className="text-gray-600 text-sm leading-relaxed mb-6">
                                {post.description}
                            </p>

                            <a
                                href={post.link}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-2 text-sm font-semibold text-gray-900 group-hover:text-black transition-colors"
                            >
                                Read on Medium <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                            </a>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

const Footer = () => (
    <footer id="contact" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6 text-center">
            <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="text-4xl md:text-5xl font-bold mb-8 tracking-tighter"
            >
                Let's build reliable AI.
            </motion.h2>
            <p className="text-gray-500 mb-12 max-w-xl mx-auto">
                Currently available for opportunities. If you're looking for someone who treats GenAI like production software, let's connect.
            </p>

            <div className="flex justify-center gap-6 mb-12">
                <a href={PERSONAL_DETAILS.github} target="_blank" rel="noreferrer" className="p-4 bg-gray-50 rounded-full hover:bg-black hover:text-white transition-all duration-300">
                    <Github size={24} />
                </a>
                <a href={`mailto:${PERSONAL_DETAILS.email}`} className="p-4 bg-gray-50 rounded-full hover:bg-black hover:text-white transition-all duration-300">
                    <Mail size={24} />
                </a>
                <a href={PERSONAL_DETAILS.linkedin} className="p-4 bg-gray-50 rounded-full hover:bg-black hover:text-white transition-all duration-300">
                    <Linkedin size={24} />
                </a>
            </div>

            <div className="text-sm text-gray-400">
                &copy; {new Date().getFullYear()} {PERSONAL_DETAILS.name}. Built with React & Framer Motion.
            </div>
        </div>
    </footer>
);

export default function Portfolio() {
    return (
        <div className="bg-white min-h-screen selection:bg-gray-200 selection:text-black pb-20 md:pb-0" style={{ fontFamily: "'Outfit', sans-serif" }}>
            {/* Inject Google Font */}
            <style dangerouslySetInnerHTML={{
                __html: `
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&display=swap');
        body { font-family: 'Outfit', sans-serif; }
      `}} />
            <Navbar />
            <Hero />
            <ValueProp />
            <Projects />
            <Experience />
            <Skills />
            <Education />
            <Blog />
            <Footer />
        </div>
    );
}
