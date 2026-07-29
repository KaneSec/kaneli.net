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
  /** Two supporting tag lines shown beneath the tagline */
  subtags: [string, string];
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
  tagline: "Data Science and AI leader, researcher, educator and writer.",
  subtags: [
    "Advancing the practice of Data Science and AI",
    "Bridging research, industry and education",
  ],
  // TODO: supply bio paragraph
  bio: "Data Science and AI leader with 15+ years of experience building data products, machine learning systems, and large-scale analytics platforms across enterprise, government, academia, and technology. Most recently Head of Data Science & AI at Pearson (Faethm AI), leading global multidisciplinary teams to deliver production-grade AI systems and workforce intelligence products used across global markets. Experienced in building high-performing teams, defining AI strategy, and delivering solutions that balance scientific rigour with pragmatic business execution.",
  // TODO: update when new affiliation is confirmed
  affiliation: undefined,
  // TODO: confirm focus area titles and descriptions
  focusAreas: [
    {
      title: "Data Science & AI Leadership",
      description:
        "15+ years building and leading data science teams, defining AI strategy, and delivering enterprise-scale AI systems and data products across global organisations.",
    },
    {
      title: "Information Visualisation",
      description:
        "Researcher and practitioner in information visualisation and visual analytics, with 30+ peer-reviewed publications including Best Paper Awards and multiple patents.",
    },
    {
      title: "Education & Mentorship",
      description:
        "Designed and delivered 30+ courses across four universities in Data Science, AI, and Analytics. Recipient of multiple teaching awards for excellence in education and learner outcomes.",
    },
    {
      title: "Writing & Communication",
      description:
        "Author of 30+ peer-reviewed publications and books in Data Science and AI. Communicates complex data science concepts across technical and executive audiences.",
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
