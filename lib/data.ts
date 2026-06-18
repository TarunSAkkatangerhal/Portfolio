import {
  BrainCircuit,
  Braces,
  Code2,
  Cpu,
  DatabaseZap,
  Eye,
  Gauge,
  Layers3,
  Mail,
  MapPin,
  Phone,
  Rocket,
  ShieldCheck,
  Sparkles,
  Workflow
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type ThemeMode = "dark" | "light";

export type SkillCategory =
  | "All"
  | "AI/ML"
  | "Vision"
  | "Backend"
  | "Web"
  | "Foundations";

export type SkillNode = {
  id: string;
  title: string;
  category: Exclude<SkillCategory, "All">;
  proficiency: number;
  label: string;
  proof: string;
  tools: string[];
};

export type ProjectCard = {
  id: string;
  codename: string;
  title: string;
  tagline: string;
  category: string;
  metrics: string;
  stack: string[];
  outcome: string;
  detail: string[];
  accent: string;
  status: string;
  href?: string;
};

export type PhilosophyCard = {
  icon: LucideIcon;
  title: string;
  text: string;
};

export type JourneyMoment = {
  year: string;
  title: string;
  text: string;
  signal: string;
};

export type SectionLink = {
  readonly id: string;
  readonly label: string;
};

export type ContactInfoCard = {
  icon: LucideIcon;
  title: string;
  text: string;
  href?: string;
};

export type SocialLink = {
  label: string;
  href: string;
};

export type HeroMetric = {
  value: string;
  label: string;
  detail: string;
};

export type IdentityBar = {
  label: string;
  value: number;
  detail: string;
};

export const profileImagePath = "/tarun.png";

export const bootLines = [
  "Opening the welcome gate...",
  "Aligning one background core...",
  "Loading AI, vision, backend, and web signals...",
  "Tarun Akkatangerhal interface online."
];

export const rotatingRoles = [
  "AI engineer with product instincts_",
  "Computer vision systems builder_",
  "Backend and database operator_",
  "Full-stack developer for intelligent apps_"
];

export const heroMetrics: HeroMetric[] = [
  {
    value: "9.15",
    label: "BE CSE CGPA",
    detail: "Cambridge Institute of Technology"
  },
  {
    value: "91%+",
    label: "Vision accuracy",
    detail: "YOLO retail intelligence demo"
  },
  {
    value: "24%",
    label: "Response lift",
    detail: "Restocking workflow improvement"
  }
];

export const identityBars: IdentityBar[] = [
  {
    label: "AI and ML execution",
    value: 94,
    detail: "TensorFlow, PyTorch, Keras, model workflow"
  },
  {
    label: "Computer vision",
    value: 92,
    detail: "OpenCV, YOLO, image pipelines, detection"
  },
  {
    label: "Backend systems",
    value: 89,
    detail: "FastAPI, auth flows, schema design, indexing"
  },
  {
    label: "Full-stack delivery",
    value: 87,
    detail: "MERN, APIs, dashboards, deployment thinking"
  }
];

export const philosophyCards: PhilosophyCard[] = [
  {
    icon: BrainCircuit,
    title: "Models That Become Products",
    text: "I care about the full path from dataset and inference to API, interface, monitoring, and actual user behavior."
  },
  {
    icon: Eye,
    title: "Vision With Operational Value",
    text: "Computer vision is strongest when detections become inventory, behavior, safety, or decision signals a team can act on."
  },
  {
    icon: ShieldCheck,
    title: "Clean Systems Under The Shine",
    text: "A strong interface still needs solid fundamentals: DSA, database design, typed code, secure endpoints, and readable handoffs."
  }
];

export const skillNodes: SkillNode[] = [
  {
    id: "python",
    title: "Python",
    category: "Foundations",
    proficiency: 95,
    label: "Primary language for AI, data, backend, and automation work.",
    proof: "Used across ML labs, NLP experiments, and backend services.",
    tools: ["NumPy", "Pandas", "APIs"]
  },
  {
    id: "tensorflow",
    title: "TensorFlow",
    category: "AI/ML",
    proficiency: 93,
    label: "Deep learning workflow builder for training and evaluation.",
    proof: "Hands-on classification, CNN, DNN, and model practice.",
    tools: ["Keras", "CNN", "DNN"]
  },
  {
    id: "pytorch",
    title: "PyTorch",
    category: "AI/ML",
    proficiency: 90,
    label: "Experimentation stack for model iteration and research-style builds.",
    proof: "Used for rapid prototyping and applied ML exercises.",
    tools: ["Tensors", "Training", "Inference"]
  },
  {
    id: "opencv",
    title: "OpenCV",
    category: "Vision",
    proficiency: 92,
    label: "Image processing and real-time computer vision foundation.",
    proof: "Built detection, preprocessing, and visual analytics pipelines.",
    tools: ["Image ops", "Tracking", "Frames"]
  },
  {
    id: "yolo",
    title: "YOLO",
    category: "Vision",
    proficiency: 91,
    label: "Object detection for shelf, count, and environment intelligence.",
    proof: "Retail analytics demo crossed 91% detection accuracy.",
    tools: ["YOLOv8", "Detection", "Counting"]
  },
  {
    id: "fastapi",
    title: "FastAPI",
    category: "Backend",
    proficiency: 89,
    label: "Typed, fast API delivery with clean request and response flows.",
    proof: "Samsung PRISM backend work with secure endpoints.",
    tools: ["REST", "Auth", "Pydantic"]
  },
  {
    id: "databases",
    title: "Databases",
    category: "Backend",
    proficiency: 88,
    label: "Schema design, indexing, optimization, and practical queries.",
    proof: "Worked with MySQL, MongoDB, Oracle SQL, and PL/SQL.",
    tools: ["SQL", "MongoDB", "Indexing"]
  },
  {
    id: "mern",
    title: "MERN",
    category: "Web",
    proficiency: 87,
    label: "Full-stack application delivery with useful interfaces.",
    proof: "Built CRUD systems, dashboards, APIs, and frontend integration.",
    tools: ["React", "Node", "Express"]
  },
  {
    id: "java",
    title: "Java",
    category: "Foundations",
    proficiency: 88,
    label: "Software engineering and DSA problem-solving foundation.",
    proof: "Faceprep DSA training and coding platform practice.",
    tools: ["OOP", "DSA", "Patterns"]
  },
  {
    id: "cpp",
    title: "C++",
    category: "Foundations",
    proficiency: 86,
    label: "Algorithmic thinking and performance-aware fundamentals.",
    proof: "Used for competitive programming and core problem solving.",
    tools: ["STL", "Algorithms", "Logic"]
  }
];

export const projectCards: ProjectCard[] = [
  {
    id: "tonechange-ai",
    codename: "Linguistic Reactor",
    title: "ToneChange AI",
    tagline:
      "A BERT-powered NLP system that rewrites text across tones while preserving semantic intent.",
    category: "Generative NLP",
    metrics: "4 tone modes",
    stack: ["BERT", "Python", "NLP", "API Integration"],
    outcome:
      "Transforms text into formal, informal, professional, and friendly variants without flattening the original meaning.",
    detail: [
      "Built the NLP flow from preprocessing through model inference and response formatting.",
      "Designed tone-switch behavior for communication workflows where speed and clarity matter.",
      "Structured the project so the model can later become a real API-backed product module."
    ],
    accent: "from-cyan-300/24 via-lime-300/10 to-transparent",
    status: "Demo-ready"
  },
  {
    id: "retail-vision",
    codename: "Shelf Radar",
    title: "Vision-Based Retail Intelligence",
    tagline:
      "A real-time shelf and customer analytics system using YOLOv8, DeepSORT, and backend signals.",
    category: "Computer Vision",
    metrics: "91%+ accuracy",
    stack: ["YOLOv8", "DeepSORT", "OpenCV", "Backend Analytics"],
    outcome:
      "Turns shelf inventory and customer movement into faster restocking and sharper promotion decisions.",
    detail: [
      "Combined object detection and tracking into a practical retail monitoring pipeline.",
      "Connected visual detections to backend analytics so output becomes operational signal.",
      "Reached 91%+ detection accuracy and a 24% improvement in restocking response time."
    ],
    accent: "from-lime-300/24 via-cyan-300/8 to-transparent",
    status: "Impact prototype"
  },
  {
    id: "ml-practice",
    codename: "Model Forge",
    title: "Machine Learning Practice Lab",
    tagline:
      "A hands-on lab across CNNs, DNNs, regression, image processing, perceptrons, and detection.",
    category: "ML/DL Lab",
    metrics: "6+ model tracks",
    stack: ["TensorFlow", "Keras", "OpenCV", "Python"],
    outcome:
      "Builds strong applied fundamentals by turning academic ML concepts into working visual and predictive experiments.",
    detail: [
      "Practiced image processing, CNN workflows, and classification on CIFAR and MNIST-style datasets.",
      "Implemented DNN flower classification, regression, perceptrons, and YOLO count/detection tasks.",
      "Used the lab as a bridge between classroom concepts and deployable AI engineering habits."
    ],
    accent: "from-amber-300/24 via-cyan-300/8 to-transparent",
    status: "Always evolving"
  }
];

export const journeyMoments: JourneyMoment[] = [
  {
    year: "Jul 2025 - Present",
    title: "Samsung PRISM Internship",
    signal: "Backend + Database",
    text: "Working on secure API flows, FastAPI services, schema design, indexing, query optimization, and frontend integration."
  },
  {
    year: "2024 - Present",
    title: "Faceprep + Samsung Innovation Campus",
    signal: "DSA + Applied ML",
    text: "Training across optimized problem solving, preprocessing, evaluation, and deployment-ready machine learning workflows."
  },
  {
    year: "2025",
    title: "Bachelor of Engineering, CSE",
    signal: "9.15 CGPA",
    text: "Cambridge Institute of Technology, building a profile around AI engineering, full-stack systems, and computer vision."
  },
  {
    year: "Achievements",
    title: "Hackathon Winner + Active Builder",
    signal: "Momentum",
    text: "Hackathon Champion, Project Parliament 2nd place, Infosys and Oracle certifications, IEEE membership, and coding practice."
  }
];

export const sectionLinks: readonly SectionLink[] = [
  { id: "hero", label: "Welcome" },
  { id: "about", label: "Signal" },
  { id: "skills", label: "Bars" },
  { id: "projects", label: "Builds" },
  { id: "journey", label: "Trace" },
  { id: "contact", label: "Contact" }
] as const;

export const contactInfoCards: ContactInfoCard[] = [
  {
    icon: Mail,
    title: "Email",
    text: "tarunsa0911@gmail.com",
    href: "mailto:tarunsa0911@gmail.com"
  },
  {
    icon: Phone,
    title: "Phone",
    text: "+91-9945690804",
    href: "tel:+919945690804"
  },
  {
    icon: MapPin,
    title: "Base",
    text: "Bengaluru, Karnataka, India"
  },
  {
    icon: Rocket,
    title: "Best Fit",
    text: "AI, ML, computer vision, backend, and software engineering roles"
  }
];

export const socialLinks: SocialLink[] = [
  { label: "GitHub", href: "https://github.com/" },
  { label: "LinkedIn", href: "https://linkedin.com/in/" },
  { label: "LeetCode", href: "https://leetcode.com/u/" }
];

export const skillCategories: SkillCategory[] = [
  "All",
  "AI/ML",
  "Vision",
  "Backend",
  "Web",
  "Foundations"
];

export const capabilityStrips = [
  { icon: Cpu, label: "Model to API", text: "Inference flow, service contracts, and clean handoff." },
  { icon: DatabaseZap, label: "Data to Signal", text: "Schemas, indexing, analytics, and useful dashboards." },
  { icon: Workflow, label: "Idea to Interface", text: "Full-stack prototypes that feel finished, not stitched." },
  { icon: Gauge, label: "Metric to Story", text: "Accuracy, response time, and product impact in one frame." },
  { icon: Braces, label: "Logic to Scale", text: "DSA foundations and code that can be extended." },
  { icon: Sparkles, label: "Demo to Memory", text: "Experiences with enough presence to stay with the viewer." }
];
