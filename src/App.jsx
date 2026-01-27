import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { Github, Linkedin, Mail, ExternalLink, Terminal, Cpu, Database, Server, ChevronDown, Download, Code, Brain, Zap, Layers, BookOpen, ArrowRight, GraduationCap, MapPin, Network, Workflow, Lock, User, Briefcase, PenTool, Moon, Sun, Plus, Equal, ArrowUpRight } from 'lucide-react';

// --- Data ---

const PERSONAL_DETAILS = {
    name: "Surya Pranav Perumalla",
    role: "AI Engineer | Reliable GenAI Systems",
    tagline: "I build production-grade GenAI systems with orchestration, retrieval, and fallback.",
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
        status: "Current CGPA: 8.19",
        logo: "/vgnt.png"
    }
];

const EXPERIENCE = [
    {
        company: "DimensionLeap Technologies Pvt. Ltd.",
        role: "AI Intern",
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
        role: "Intern",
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
    },
    {
        company: "Aara Learn",
        role: "AI Intern",
        period: "Nov 2024 – April 2025",
        logo: "/aaralearn_logo.jfif",
        linkedIn: "#",
        description: "(Early-stage AI learning platform)",
        achievements: [
            "Built beginner-level chat agents to understand LLM prompting, conversation flow, and basic agent behavior.",
            "Worked on foundational GenAI concepts including prompt design, API-based LLM usage, and simple chatbot workflows.",
            "Gained hands-on exposure to deploying and testing early AI prototypes in a learning-focused environment."
        ],
        tech: ["Python", "OpenAI APIs", "Prompt Engineering", "Chatbots"]
    }
];

const PROJECTS = [
    {
        title: "PromptForge",
        subtitle: "LLM Orchestration Engine",
        category: "LLM Orchestration",
        impactHook: "A production-grade orchestration engine for deterministic multi-LLM systems.",
        problem: "LLM-based applications break in production due to inconsistent outputs, latency spikes, and provider failures.",
        points: [
            "Orchestration layer treating LLMs as unreliable services",
            "Dynamic routing with automatic fallback across providers",
            "RAG-ready design with Docker and CI support"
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
        subtitle: "Offline RAG for Enterprise Documents",
        category: "Enterprise GenAI",
        impactHook: "An offline RAG system for privacy-critical enterprise documents.",
        problem: "Enterprises handling confidential RFPs cannot send documents to cloud LLMs but still need fast analysis.",
        points: [
            "Fully offline RAG pipeline using IBM Granite",
            "OCR + structured parsing for large PDFs",
            "Context-only answering to reduce hallucinations"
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
        subtitle: "Vision-Language Inference System",
        category: "Full-Stack AI",
        impactHook: "A production-grade vision-language inference system.",
        problem: "Most vision-language demos fail in real usage due to unstable APIs and poor deployment practices.",
        points: [
            "Vision-language inference backend using Gemini",
            "API-first service with FastAPI",
            "Dockerized deployment with CI/CD"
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
        description: "A deep dive into the journey of machine learning into production-ready systems. Covers the challenges of scaling ML, the birth of MLOps, and best practices for CI/CD, monitoring, and automation in ML pipelines making AI not just experimental, but truly enterprise-ready.",
        link: "https://medium.com/@suryapranavperumalla/from-machine-learning-to-mlops-the-evolution-of-ai-engineering-8a8450d11895",
        date: "Guide"
    }
];

const TECH_STACK_GROUPS = [
    {
        category: "Core Technologies",
        items: [
            { name: "Python", slug: "python" },
            { name: "JavaScript", slug: "javascript" },
            { name: "React", slug: "react" },
            { name: "Node.js", slug: "nodedotjs" },
            { name: "FastAPI", slug: "fastapi" }
        ]
    },
    {
        category: "AI & GenAI",
        items: [
            { name: "OpenAI", img: "/openai.png" },
            { name: "LangChain", slug: "langchain" },
            { name: "Ollama", slug: "ollama" },
            { name: "CrewAI", slug: "crewai" }, // might not have icon, fallback needed
            { name: "Hugging Face", slug: "huggingface" }
        ]
    },
    {
        category: "Data & Infrastructure",
        items: [
            { name: "PostgreSQL", slug: "postgresql" },
            { name: "MongoDB", slug: "mongodb" },
            { name: "Docker", slug: "docker" },
            { name: "GitHub Actions", slug: "githubactions" }
        ]
    },
    {
        category: "Tools",
        items: [
            { name: "Git", slug: "git" },
            { name: "GitHub", slug: "github" },
            { name: "VS Code", img: "/vscode.jfif" },
            { name: "Figma", slug: "figma" },
            { name: "Notion", slug: "notion" },
            { name: "Antigravity", img: "/antigravity.jfif" },
            { name: "CodeRabbit", img: "/coderabbit.jfif" }
        ]
    }
];

// --- Components ---

// --- Animations ---
const ANIMATION_VARIANTS = {
    container: {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.1
            }
        }
    },
    item: {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] } }
    },
    scale: {
        whileHover: { scale: 1.05 },
        whileTap: { scale: 0.95 }
    }
};

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isDark, setIsDark] = useState(false);
    const navItems = ['Why Me', 'Work', 'Experience', 'Education', 'Blog', 'Contact'];



    useEffect(() => {
        if (isDark) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [isDark]);

    const toggleTheme = () => setIsDark(!isDark);

    return (
        <>
            {/* Top Navbar */}
            <nav className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${isOpen ? 'bg-white dark:bg-black' : 'bg-white/95 dark:bg-black/95 backdrop-blur-md'}`}>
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
                            className={`w-10 h-10 rounded-full object-cover border-2 border-gray-100 dark:border-gray-800 ${isOpen ? '!border-gray-800' : ''}`}
                            onError={(e) => {
                                e.currentTarget.src = "https://api.dicebear.com/7.x/avataaars/svg?seed=Felix";
                            }}
                        />
                        <div>
                            <p className="font-bold text-gray-900 dark:text-white text-sm leading-tight">{PERSONAL_DETAILS.name}</p>
                            <div className="flex items-center gap-1.5">
                                <span className="text-xs text-gray-500 dark:text-gray-400">AI Engineer</span>
                                <span className="flex items-center gap-1 text-xs text-green-600 dark:text-green-400 font-medium">
                                    <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
                                    Open to work
                                </span>
                            </div>
                        </div>
                    </motion.a>

                    {/* Desktop Nav & Theme Toggle */}
                    <div className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-600 dark:text-gray-300">
                        {navItems.map((item, i) => (
                            <motion.a
                                key={item}
                                href={`#${item.toLowerCase().replace(' ', '')}`}
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                                className="hover:text-black dark:hover:text-white transition-colors relative group"
                            >
                                {item}
                                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-black dark:bg-white transition-all duration-300 group-hover:w-full" />
                            </motion.a>
                        ))}
                        <button
                            onClick={toggleTheme}
                            className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                            aria-label="Toggle theme"
                        >
                            {isDark ? <Sun size={20} /> : <Moon size={20} />}
                        </button>
                    </div>

                    <div className="flex items-center gap-2 md:hidden">
                        <motion.button
                            onClick={toggleTheme}
                            whileTap={{ scale: 0.9 }}
                            className={`p-2 rounded-full text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors ${isOpen ? '!text-white !hover:bg-gray-800' : ''}`}
                            aria-label="Toggle theme"
                        >
                            {isDark ? <Sun size={20} /> : <Moon size={20} />}
                        </motion.button>

                        {/* Mobile Hamburger Button */}
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                            aria-label="Toggle menu"
                        >
                            <div className="w-6 flex flex-col gap-1.5">
                                <motion.span
                                    animate={{ rotate: isOpen ? 45 : 0, y: isOpen ? 8 : 0 }}
                                    className="block h-0.5 w-6 rounded-full origin-center bg-black dark:bg-white"
                                />
                                <motion.span
                                    animate={{ opacity: isOpen ? 0 : 1 }}
                                    className="block h-0.5 w-6 rounded-full bg-black dark:bg-white"
                                />
                                <motion.span
                                    animate={{ rotate: isOpen ? -45 : 0, y: isOpen ? -8 : 0 }}
                                    className="block h-0.5 w-6 rounded-full origin-center bg-black dark:bg-white"
                                />
                            </div>
                        </button>
                    </div>
                </div>

                {/* Mobile Menu Overlay */}
                <AnimatePresence>
                    {isOpen && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 20 }}
                            className="md:hidden fixed inset-0 top-16 z-40 bg-white dark:bg-black flex flex-col items-center justify-center gap-8"
                        >
                            {navItems.map((item, i) => (
                                <motion.a
                                    key={item}
                                    href={`#${item.toLowerCase().replace(' ', '')}`}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.05 + 0.1 }}
                                    onClick={() => setIsOpen(false)}
                                    className="text-3xl font-medium text-gray-900 dark:text-white hover:text-gray-500 dark:hover:text-gray-300 transition-colors"
                                >
                                    {item}
                                </motion.a>
                            ))}
                        </motion.div>
                    )}
                </AnimatePresence>
            </nav >

            {/* Mobile Bottom Nav */}
            < nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white dark:bg-black border-t border-gray-200 dark:border-white/10 safe-area-bottom" >
                <div className="flex justify-around items-center h-16 px-2">
                    {[
                        { name: 'Why Me', icon: <User size={20} />, href: '#whyme' },
                        { name: 'Work', icon: <Code size={20} />, href: '#work' },
                        { name: 'Exp', icon: <Briefcase size={20} />, href: '#experience' },
                        { name: 'Edu', icon: <GraduationCap size={20} />, href: '#education' },
                        { name: 'Blog', icon: <BookOpen size={20} />, href: '#blog' },
                        { name: 'Contact', icon: <Mail size={20} />, href: '#contact' }
                    ].map((item) => (
                        <a
                            key={item.name}
                            href={item.href}
                            className="flex flex-col items-center justify-center gap-1 text-gray-500 dark:text-neutral-400 hover:text-black dark:hover:text-white hover:bg-gray-50 dark:hover:bg-neutral-800 rounded-lg px-3 py-1.5 transition-all w-16"
                        >
                            {item.icon}
                            <span className="text-[10px] font-medium leading-none mt-1">{item.name}</span>
                        </a>
                    ))}
                </div>
            </nav >
        </>
    );
};


const Hero = () => {
    const { scrollY } = useScroll();
    const y1 = useTransform(scrollY, [0, 500], [0, 200]);
    const y2 = useTransform(scrollY, [0, 500], [0, -150]);

    const nameWords = PERSONAL_DETAILS.name.split(" ");

    return (
        <section className="min-h-screen pt-40 pb-32 px-6 relative overflow-hidden flex items-center">
            {/* Abstract Background Elements - Greyscale for monochrome theme */}
            <motion.div style={{ y: y1 }} className="absolute top-20 right-[10%] w-96 h-96 bg-gray-100 dark:bg-gray-800 rounded-full blur-3xl opacity-20 -z-10" />
            <motion.div style={{ y: y2 }} className="absolute bottom-20 left-[10%] w-72 h-72 bg-gray-50 dark:bg-gray-900 rounded-full blur-3xl opacity-20 -z-10" />

            {/* Content Section - Centered since image is removed */}
            <div className="w-full max-w-4xl mx-auto flex flex-col items-start justify-center">

                <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-gray-900 dark:text-white mb-6 leading-[1.1]">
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
                    className="text-xl md:text-3xl font-medium text-gray-700 dark:text-gray-300 mb-8 flex items-center gap-3"
                >
                    {PERSONAL_DETAILS.role}
                </motion.h2>

                <div className="max-w-2xl">
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.8, duration: 0.8 }}
                        className="text-lg md:text-xl text-gray-600 dark:text-gray-400 mb-6 leading-relaxed"
                    >
                        {PERSONAL_DETAILS.tagline}
                    </motion.p>

                    {/* Credibility Line */}
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.9, duration: 0.8 }}
                        className="text-sm md:text-base text-gray-400 mb-10 leading-relaxed italic"
                    >
                        {PERSONAL_DETAILS.credibilityLine}
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1 }}
                        className="flex flex-wrap gap-4"
                    >
                        <motion.a
                            href="#work"
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className="bg-black dark:bg-white text-white dark:text-black px-8 py-4 rounded-full font-medium hover:bg-gray-900 dark:hover:bg-gray-100 transition-all flex items-center gap-2 group shadow-xl shadow-black/5 dark:shadow-white/5"
                        >
                            View Projects
                            <ChevronDown className="group-hover:translate-y-1 transition-transform" size={18} />
                        </motion.a>
                        <motion.a
                            href="/SURYAPRANAV_AIML.pdf"
                            download="SURYAPRANAV_AIML.pdf"
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className="border border-gray-200 dark:border-white/10 text-gray-900 dark:text-white px-8 py-4 rounded-full font-medium hover:bg-gray-50 dark:hover:bg-white/5 transition-all flex items-center gap-2 backdrop-blur-sm"
                        >
                            Download CV
                            <Download size={18} />
                        </motion.a>
                        <motion.a
                            href="https://calendly.com/suryapranavperumalla/new-meeting"
                            target="_blank"
                            rel="noreferrer"
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className="border border-gray-200 dark:border-white/10 text-black dark:text-white px-8 py-4 rounded-full font-medium hover:bg-gray-50 dark:hover:bg-white/5 transition-all flex items-center gap-2 backdrop-blur-sm"
                        >
                            Book 15-Min Call
                            <ArrowUpRight size={18} />
                        </motion.a>
                    </motion.div>
                </div>
            </div>

        </section >
    );
};

const ValueProp = () => {
    return (
        <section id="whyme" className="py-32 bg-white dark:bg-black">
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
                            <span className="text-sm font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400">What I Actually Do</span>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold mb-6 tracking-tighter leading-tight dark:text-white">
                            I treat GenAI as a <span className="underline decoration-black dark:decoration-white decoration-4 underline-offset-4">systems engineering</span> problem.
                        </h2>
                        <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed mb-8">
                            I design GenAI systems that remain stable under model failures, latency spikes, and hallucinations.
                        </p>

                        {/* Force Multiplier Visual */}
                        {/* Force Multiplier Visual */}
                        <div className="py-8">
                            <div className="flex flex-nowrap items-center justify-start md:justify-start gap-2 md:gap-4 mb-3 overflow-x-auto pb-2 md:pb-0 scrollbar-hide">
                                <div className="flex flex-col items-center gap-2">
                                    <div className="p-4 bg-gray-100 dark:bg-neutral-900 rounded-full border border-gray-200 dark:border-white/10">
                                        <User size={24} className="text-black dark:text-white" />
                                    </div>
                                    <span className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Architect</span>
                                </div>

                                <Plus size={20} className="text-gray-300 dark:text-gray-600" />

                                <div className="flex flex-col items-center gap-2">
                                    <div className="p-4 bg-black dark:bg-white rounded-full border border-black dark:border-white">
                                        <Zap size={24} className="text-white dark:text-black fill-current" />
                                    </div>
                                    <span className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">AI Systems</span>
                                </div>

                                <Equal size={20} className="text-gray-300 dark:text-gray-600" />

                                <div className="flex flex-col items-center gap-2">
                                    <div className="px-6 py-4 bg-transparent rounded-full border-2 border-black dark:border-white">
                                        <span className="text-xl font-black text-black dark:text-white tracking-tight">4x Output</span>
                                    </div>
                                    <span className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Impact</span>
                                </div>
                            </div>
                            <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">
                                Amplify your creative potential with intelligent collaboration.
                            </p>
                        </div>
                    </div>

                    {/* AI Productivity Visual */}
                    <div className="bg-white dark:bg-neutral-950 p-8 rounded-2xl border border-gray-100 dark:border-white/10 shadow-sm relative overflow-hidden">
                        <div className="absolute -top-4 -right-4 w-20 h-20 bg-gray-100 dark:bg-gray-800 rounded-full blur-2xl -z-10" />

                        {/* AI Multiplier Animation Removed */}


                        {/* What I've Built Section */}
                        <div className="border-t border-gray-100 dark:border-gray-800 pt-6">
                            <h3 className="font-bold text-lg mb-6 flex items-center gap-2 dark:text-white">
                                <Zap className="text-black dark:text-white" size={20} />
                                Over the last few years, I’ve built:
                            </h3>
                            <ul className="space-y-4">
                                {[
                                    "LLM orchestration engines with dynamic prompting and auto-fallback",
                                    "Agent-based academic systems (Student, Teacher, Curriculum agents)",
                                    "RAG pipelines optimized for offline, privacy-critical environments",
                                    "Cache-aware architectures to reduce latency and hallucination"
                                ].map((item, i) => (
                                    <li key={i} className="flex items-start gap-3 text-gray-700 dark:text-gray-300">
                                        <div className="mt-1.5 min-w-[6px] h-[6px] rounded-full bg-black dark:bg-white" />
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
        <section id="education" className="py-24 px-6 bg-white dark:bg-black">
            <div className="max-w-6xl mx-auto">
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="mb-12"
                >
                    <h2 className="text-4xl font-bold mb-4 tracking-tighter dark:text-white">Education</h2>
                    <div className="h-1 w-20 bg-black dark:bg-white rounded-full" />
                </motion.div>

                {/* Changed background from blue-50 to white, changed border to gray-200 */}
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 p-8 bg-white dark:bg-neutral-950 rounded-2xl border border-gray-200 dark:border-white/10 shadow-sm">
                    <div className="flex items-start gap-4">
                        {EDUCATION[0].logo ? (
                            <img
                                src={EDUCATION[0].logo}
                                alt={EDUCATION[0].institution}
                                className="w-16 h-16 rounded-xl object-contain bg-white border border-gray-100 dark:border-gray-800 p-1"
                            />
                        ) : (
                            <div className="bg-gray-50 dark:bg-gray-800 p-3 rounded-xl shadow-sm text-black dark:text-white border border-gray-100 dark:border-gray-700">
                                <GraduationCap size={28} />
                            </div>
                        )}
                        <div>
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white tracking-tight">{EDUCATION[0].degree}</h3>
                            <p className="text-gray-600 dark:text-gray-400 font-medium flex items-center gap-2 mt-1">
                                {EDUCATION[0].institution}
                            </p>
                            <div className="flex items-center gap-4 mt-2 text-sm text-gray-500 dark:text-gray-500">
                                <span className="flex items-center gap-1"><MapPin size={14} /> {EDUCATION[0].location}</span>
                                <span className="bg-gray-50 dark:bg-gray-800 px-2 py-0.5 rounded border border-gray-200 dark:border-gray-700">{EDUCATION[0].period}</span>
                            </div>
                        </div>
                    </div>
                    <div className="text-right">
                        <span className="inline-block bg-black dark:bg-white text-white dark:text-black px-4 py-2 rounded-full text-sm font-semibold">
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
        <section id="experience" className="py-40 px-6">
            <div className="max-w-6xl mx-auto">
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="mb-16"
                >
                    <h2 className="text-4xl font-bold mb-4 tracking-tighter dark:text-white">Experience</h2>
                    <div className="h-1 w-20 bg-black dark:bg-white rounded-full" />
                </motion.div>

                <div className="space-y-24">
                    {EXPERIENCE.map((exp, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.2 }}
                            className="group relative pl-8 border-l-2 border-gray-200 dark:border-gray-800 hover:border-black dark:hover:border-white transition-colors duration-500"
                        >
                            <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-white dark:bg-black border-2 border-gray-300 dark:border-white/20 group-hover:border-black dark:group-hover:border-white group-hover:scale-125 transition-all duration-300" />

                            <div className="flex flex-col md:flex-row md:items-center justify-between mb-2">
                                <div className="flex items-center gap-3">
                                    {exp.logo && (
                                        <a href={exp.linkedIn} target="_blank" rel="noreferrer" className="shrink-0">
                                            <img
                                                src={exp.logo}
                                                alt={`${exp.company} logo`}
                                                className="w-10 h-10 rounded-lg object-contain bg-white border border-gray-100 dark:border-gray-800 p-1 hover:border-black dark:hover:border-white transition-colors"
                                                onError={(e) => {
                                                    e.currentTarget.style.display = 'none';
                                                }}
                                            />
                                        </a>
                                    )}
                                    <h3 className="text-2xl font-bold group-hover:text-black dark:group-hover:text-white dark:text-gray-200 transition-colors tracking-tight">{exp.company}</h3>
                                </div>
                                <span className="text-sm font-medium text-gray-400 dark:text-gray-500 bg-gray-50 dark:bg-gray-900 px-3 py-1 rounded-full border border-gray-100 dark:border-gray-800 mt-2 md:mt-0">{exp.period}</span>
                            </div>

                            <h4 className="text-lg font-medium text-gray-700 dark:text-gray-300 mb-4">{exp.role}</h4>


                            <ul className="space-y-2 mb-6">
                                {exp.achievements.map((item, j) => (
                                    <li key={j} className="text-gray-600 dark:text-gray-400 flex items-start gap-2 text-sm leading-relaxed">
                                        <span className="mt-1.5 w-1.5 h-1.5 bg-black dark:bg-white rounded-full shrink-0" />
                                        {item}
                                    </li>
                                ))}
                            </ul>

                            <div className="flex flex-wrap gap-2">
                                {exp.tech.map((t, k) => (
                                    <span key={k} className="text-xs font-semibold text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded">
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
        <section id="work" className="py-40 px-6 bg-white dark:bg-black overflow-hidden">
            <div className="max-w-6xl mx-auto">
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="mb-20 flex justify-between items-end"
                >
                    <div>
                        <h2 className="text-4xl font-bold mb-4 tracking-tighter text-gray-900 dark:text-white">Selected Projects</h2>
                        <div className="h-1 w-20 bg-black dark:bg-white rounded-full" />
                    </div>
                </motion.div>

                <motion.div
                    variants={ANIMATION_VARIANTS.container}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    className="space-y-32"
                >
                    {PROJECTS.map((project, i) => (
                        <motion.div
                            key={i}
                            variants={ANIMATION_VARIANTS.item}
                            className={`bg-white dark:bg-neutral-950 rounded-2xl overflow-hidden group border ${project.isFlagship ? 'border-black dark:border-white shadow-lg' : 'border-gray-100 dark:border-white/10'} hover:shadow-xl transition-all duration-500`}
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
                                            <span className="bg-black dark:bg-white text-white dark:text-black px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                                                ⭐ Flagship
                                            </span>
                                        )}
                                        <span className="bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-xs font-medium border border-white/20 text-white">
                                            {project.category}
                                        </span>
                                    </div>
                                </div>

                                {/* Content Section */}
                                <div className="md:col-span-2 p-10 md:p-12">
                                    <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-2 mb-4">
                                        <div>
                                            <h3 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">{project.title}</h3>
                                            <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">{project.subtitle}</p>
                                        </div>
                                        <span className="text-black dark:text-white text-xs font-bold uppercase tracking-wider bg-gray-100 dark:bg-gray-800 px-3 py-1.5 rounded-full shrink-0">
                                            {project.stats}
                                        </span>
                                    </div>

                                    {/* Impact Hook */}
                                    <p className="text-gray-700 dark:text-gray-300 font-medium mb-4 leading-relaxed">
                                        {project.impactHook}
                                    </p>

                                    {/* Problem Section */}
                                    <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 mb-4 border-l-4 border-gray-300 dark:border-gray-600">
                                        <p className="text-sm text-gray-600 dark:text-gray-300">
                                            <span className="font-semibold text-gray-800 dark:text-gray-100">Problem: </span>
                                            {project.problem}
                                        </p>
                                    </div>

                                    {/* What I Built */}
                                    <div className="mb-4">
                                        <p className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">What I Built</p>
                                        <ul className="space-y-1.5">
                                            {project.points.slice(0, 4).map((point, j) => (
                                                <li key={j} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                                                    <span className="mt-1.5 w-1.5 h-1.5 bg-black dark:bg-white rounded-full shrink-0" />
                                                    {point}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    {/* Outcome
                                    <div className="bg-green-50 rounded-lg p-4 mb-6 border-l-4 border-green-500">
                                        <p className="text-sm text-green-800">
                                            <span className="font-semibold">Outcome: </span>
                                            {project.outcome}
                                        </p>
                                    </div> */}

                                    {/* Tech Stack */}
                                    <div className="flex flex-wrap gap-2 pt-4 border-t border-gray-100 dark:border-gray-800 mb-4">
                                        {project.tech.map((t, k) => (
                                            <span key={k} className="text-xs text-gray-600 dark:text-gray-400 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 px-3 py-1 rounded-full font-medium">
                                                {t}
                                            </span>
                                        ))}
                                    </div>

                                    {/* Links */}
                                    <div className="flex gap-4">
                                        {project.github && (
                                            <a href={project.github} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-sm text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white transition-colors font-semibold">
                                                <Github size={18} /> View Code
                                            </a>
                                        )}
                                        {project.demo && (
                                            <a href={project.demo} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-sm text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white transition-colors font-semibold">
                                                <ExternalLink size={18} /> Live Demo
                                            </a>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};


const Skills = () => {
    return (
        <section className="py-32 px-6 bg-white dark:bg-black">
            <div className="max-w-6xl mx-auto">
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="mb-16"
                >
                    <h2 className="text-4xl font-bold mb-4 tracking-tighter dark:text-white">Core Capabilities</h2>
                    <div className="h-1 w-20 bg-black dark:bg-white rounded-full" />
                </motion.div>

                <motion.div
                    variants={ANIMATION_VARIANTS.container}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="grid md:grid-cols-2 gap-12"
                >
                    {Object.entries(SKILLS).map(([category, items], i) => (
                        <motion.div
                            key={i}
                            variants={ANIMATION_VARIANTS.item}
                            className="bg-white dark:bg-neutral-950 p-8 rounded-2xl border border-gray-100 dark:border-white/10 hover:border-black dark:hover:border-white transition-colors duration-300"
                        >
                            <h3 className="text-xl font-bold mb-6 flex items-center gap-3 tracking-tight text-black dark:text-white">
                                {i === 0 && <Network className="text-black dark:text-white" size={24} />}
                                {i === 1 && <Database className="text-black dark:text-white" size={24} />}
                                {i === 2 && <Workflow className="text-black dark:text-white" size={24} />}
                                {i === 3 && <Lock className="text-black dark:text-white" size={24} />}
                                {category}
                            </h3>
                            <ul className="space-y-3">
                                {items.map((skill, j) => (
                                    <li key={j} className="flex items-start gap-3 text-gray-700 dark:text-gray-300 text-sm font-medium">
                                        <div className="mt-1.5 w-1.5 h-1.5 bg-gray-400 dark:bg-gray-600 rounded-full shrink-0" />
                                        {skill}
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

const TechStack = () => {
    return (
        <section className="py-32 px-6 bg-white dark:bg-black">
            <div className="max-w-6xl mx-auto">
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="mb-16"
                >
                    <h2 className="text-4xl font-bold mb-4 tracking-tighter dark:text-white">Tech Stack</h2>
                    <div className="h-1 w-20 bg-black dark:bg-white rounded-full" />
                </motion.div>

                <div className="space-y-16">
                    {TECH_STACK_GROUPS.map((group, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                        >
                            <h3 className="text-xs font-bold uppercase tracking-widest text-black dark:text-white mb-8">
                                {group.category}
                            </h3>
                            <motion.div
                                variants={ANIMATION_VARIANTS.container}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true }}
                                className="flex flex-wrap justify-center gap-4"
                            >
                                {group.items.map((item, j) => (
                                    <motion.div
                                        key={j}
                                        variants={ANIMATION_VARIANTS.item}
                                        whileHover={{ y: -4 }}
                                        className="flex items-center gap-2.5 px-5 py-2.5 bg-white dark:bg-neutral-900 border border-gray-100 dark:border-white/10 rounded-full shadow-sm hover:shadow-md hover:border-black dark:hover:border-white transition-all duration-300 cursor-default"
                                    >
                                        <div className="w-5 h-5 relative flex items-center justify-center">
                                            {item.icon ? (
                                                <item.icon size={20} className="text-gray-700 dark:text-gray-300" />
                                            ) : item.img ? (
                                                <img
                                                    src={item.img}
                                                    alt={item.name}
                                                    className="w-full h-full object-contain"
                                                />
                                            ) : (
                                                <img
                                                    src={`https://cdn.simpleicons.org/${item.slug}`}
                                                    alt=""
                                                    className="w-full h-full object-contain opacity-70 dark:invert transition-opacity"
                                                    onError={(e) => {
                                                        e.currentTarget.style.display = 'none';
                                                        e.currentTarget.parentElement.innerHTML = '<span class="text-xs font-bold text-gray-400">#</span>';
                                                    }}
                                                />
                                            )}
                                        </div>
                                        <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                                            {item.name}
                                        </span>
                                    </motion.div>
                                ))}
                            </motion.div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

const Blog = () => {
    return (
        <section id="blog" className="py-32 px-6 bg-white dark:bg-black">
            <div className="max-w-6xl mx-auto">
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="mb-16"
                >
                    <h2 className="text-4xl font-bold mb-4 tracking-tighter flex items-center gap-3 dark:text-white">
                        Blog & Articles
                    </h2>
                    <div className="h-1 w-20 bg-black dark:bg-white rounded-full" />
                </motion.div>

                <motion.div
                    variants={ANIMATION_VARIANTS.container}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="grid md:grid-cols-2 gap-12"
                >
                    {BLOG_POSTS.map((post, i) => (
                        <motion.div
                            key={i}
                            variants={ANIMATION_VARIANTS.item}
                            whileHover={{ y: -4 }}
                            className="bg-white dark:bg-neutral-950 p-8 rounded-2xl border border-gray-100 dark:border-white/10 shadow-sm hover:shadow-lg transition-all duration-300 group"
                        >
                            <div className="flex items-center justify-between mb-4">
                                {/* Changed pill from blue to gray/black */}
                                <span className="bg-gray-100 dark:bg-gray-800 text-black dark:text-gray-300 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider">
                                    {post.date}
                                </span>
                                <BookOpen size={20} className="text-gray-300 dark:text-gray-600 group-hover:text-black dark:group-hover:text-white transition-colors" />
                            </div>

                            <h3 className="text-xl font-bold mb-3 tracking-tight group-hover:text-black dark:group-hover:text-white dark:text-gray-200 transition-colors">
                                {post.title}
                            </h3>

                            <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-6">
                                {post.description}
                            </p>

                            <a
                                href={post.link}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-2 text-sm font-semibold text-gray-900 dark:text-white group-hover:text-black dark:group-hover:text-gray-300 transition-colors"
                            >
                                Read on Medium <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                            </a>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

const Footer = () => (
    <footer id="contact" className="py-32 bg-white dark:bg-black">
        <div className="max-w-6xl mx-auto px-6 text-center">
            <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="text-4xl md:text-5xl font-bold mb-8 tracking-tighter dark:text-white"
            >
                Let's build reliable AI.
            </motion.h2>

            <div className="flex justify-center gap-6 mb-12">
                <a href={PERSONAL_DETAILS.github} target="_blank" rel="noreferrer" className="p-4 bg-gray-50 dark:bg-gray-900 rounded-full hover:bg-black dark:hover:bg-white hover:text-white dark:hover:text-black text-black dark:text-white transition-all duration-300">
                    <Github size={24} />
                </a>
                <a href={`mailto:${PERSONAL_DETAILS.email}`} className="p-4 bg-gray-50 dark:bg-gray-900 rounded-full hover:bg-black dark:hover:bg-white hover:text-white dark:hover:text-black text-black dark:text-white transition-all duration-300">
                    <Mail size={24} />
                </a>
                <a href={PERSONAL_DETAILS.linkedin} className="p-4 bg-gray-50 dark:bg-gray-900 rounded-full hover:bg-black dark:hover:bg-white hover:text-white dark:hover:text-black text-black dark:text-white transition-all duration-300">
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
        <div className="bg-white dark:bg-black min-h-screen selection:bg-gray-200 dark:selection:bg-gray-800 selection:text-black dark:selection:text-white pb-20 md:pb-0">
            <Navbar />
            <Hero />
            <ValueProp />
            <Projects />
            <Experience />
            <Skills />
            <TechStack />
            <Education />
            <Blog />
            <Footer />
        </div>
    );
}
