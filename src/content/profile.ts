/**
 * profile.ts — Singleton content for Kane Li's personal profile.
 *
 * All external URLs and personal copy live here.
 * Fields marked TODO must be supplied before the relevant pages go live.
 */

export interface ProfileLinks {
  scholar: string;
  email?: string;
  linkedin?: string;
}

export interface FocusArea {
  title: string;
  /** Omit until real copy is ready — homepage renders title only when absent */
  description?: string;
}

export interface ExpertiseCategory {
  category: string;
  skills: string[];
}

export interface Education {
  degree: string;
  institution: string;
  year?: string;
}

export interface Profile {
  name: string;
  /** Short credential line shown alongside the name */
  credential: string;
  /** One-line role descriptor shown in the hero */
  tagline: string;
  /** Tag lines shown beneath the tagline */
  subtags: string[];
  /**
   * Bio paragraph for the Home and About pages.
   * TODO: supply bio text
   */
  bio?: string;
  /**
   * Current institutional affiliation.
   * TODO: update when new affiliation is confirmed
   */
  affiliation?: string;
  /**
   * Key skills and expertise shown on the About page.
   */
  expertise?: ExpertiseCategory[];
  /**
   * Education credentials shown on the About page.
   * TODO: supply from CV
   */
  education?: Education[];
  /**
   * Durable thematic tiles for the Home page Focus Areas section.
   * TODO: confirm titles and descriptions with Kane
   */
  focusAreas: FocusArea[];
  links: ProfileLinks;
}

const profile: Profile = {
  name: "Kane Li",
  credential: "PhD",
  tagline: "Leading Data Science, AI and Innovation for Business Impact",
  subtags: [
    "Data Science Leadership",
    "AI Strategy & Delivery",
    "Business Transformation & Impact",
    "Team & Capability Building",
  ],
  // TODO: supply bio paragraph
  bio: "Data Science and AI leader with 15+ years of experience building high-performing teams and delivering enterprise-scale data products, machine learning systems and analytics platforms across industry, government and academia. Most recently Head of Data Science & AI at Pearson, leading global multidisciplinary teams to develop production-grade AI systems and workforce intelligence products used across international markets. Combines deep technical expertise with strategic leadership to translate complex business challenges into trusted, scalable solutions and measurable impact.",
  // TODO: update when new affiliation is confirmed
  affiliation: undefined,
  // TODO: confirm focus area titles and descriptions
  focusAreas: [
    {
      title: "Data Science & AI Leadership",
      description:
        "Leading multidisciplinary teams and setting clear strategies that turn complex data, AI and analytics opportunities into scalable products and organisational outcomes.",
    },
    {
      title: "AI Strategy & Business Transformation",
      description:
        "Translating business challenges into practical AI capabilities, trusted operating models and enterprise solutions that create measurable value.",
    },
    {
      title: "Team & Capability Building",
      description:
        "Building high-performing teams, developing technical and leadership capability, and creating environments where specialists can collaborate and succeed.",
    },
    {
      title: "Research, Education & Communication",
      description:
        "Connecting research with industry practice through 30+ peer-reviewed publications and 30+ university courses, while making complex ideas clear to technical, executive and broader audiences.",
    },
  ],
  // Populated from CV
  expertise: [
    {
      category: "Leadership & Strategy",
      skills: [
        "Data Science Leadership",
        "Data Strategy & Roadmap",
        "AI Strategy",
        "Cross-functional Leadership (Product, Engineering, Commercial)",
        "Stakeholder Engagement",
        "Team Building & Scaling",
        "Operating Model & Governance",
      ],
    },
    {
      category: "Data Science & Advanced Analytics",
      skills: [
        "Statistical Modelling",
        "Predictive Modelling",
        "Data Visualisation",
        "Decision Science",
        "Model Evaluation & Validation",
        "Machine Learning",
        "Deep Learning",
        "Natural Language Processing (NLP)",
      ],
    },
    {
      category: "Applied AI (LLMs)",
      skills: [
        "Generative AI",
        "Prompt Engineering",
        "Agentic AI",
        "Retrieval-Augmented Generation (RAG)",
        "AI Systems",
      ],
    },
    {
      category: "Data Platform & Engineering",
      skills: [
        "Large-scale Data Platforms",
        "Data Pipelines (ETL/ELT)",
        "Data Management",
        "Knowledge Graphs",
        "Data-as-a-Service (DaaS)",
        "Software-as-a-Service (SaaS)",
      ],
    },
    {
      category: "Programming & Tools",
      skills: [
        "Python",
        "SQL",
        "R",
        "JavaScript",
        "AWS",
        "Azure",
        "Databricks",
        "OpenAI / LLM APIs",
        "PostgreSQL",
        "MongoDB",
        "PySpark",
        "REST APIs",
        "D3.js",
        "Tableau",
        "Vega-Lite",
      ],
    },
  ],
  // Populated from CV
  education: [
    {
      degree: "PhD, Computer Science (Data Science)",
      institution: "RMIT University",
    },
    {
      degree: "Master of Engineering, Computer Technology",
      institution: "Sichuan University",
    },
    {
      degree: "Bachelor of Engineering, Software Engineering",
      institution: "Sichuan University",
    },
  ],
  links: {
    scholar: "https://scholar.google.com/citations?user=4jpFgxsAAAAJ",
    email: "kane.melb@gmail.com",
    linkedin: "https://www.linkedin.com/in/kane-li-phd/",
  },
};

export default profile;
