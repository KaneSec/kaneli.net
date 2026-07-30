/**
 * experience.ts — Industry experience content.
 *
 * Populate from CV. Projects and awards belong inside the relevant role —
 * no standalone sections.
 *
 * Date strings are free-form (e.g. "2020", "March 2018").
 * Leave endDate undefined for a current role.
 */

export interface Project {
  name: string;
  description: string;
}

export interface Award {
  name: string;
  year?: string;
  /** e.g. "Winner" | "Honourable Mention" */
  status?: string;
  peerNominated?: boolean;
  description?: string;
}

export interface Role {
  id: string;
  company: string;
  title: string;
  location?: string;
  startDate: string;
  endDate?: string;
  description?: string;
  responsibilities?: string[];
  projects?: Project[];
  awards?: Award[];
}

// Populated from CV — most recent first
const experience: Role[] = [
  {
    id: "pearson-head-ds-ai",
    company: "Pearson (Faethm AI)",
    title: "Head of Data Science & AI",
    location: "Melbourne, VIC",
    startDate: "August 2025",
    endDate: "April 2026",
    description:
      "Led the Data Science & AI function, managing a multidisciplinary team of 18+ across Data Science, AI Engineering, Ontology, and Data Platforms, delivering workforce intelligence products used by enterprise and government clients globally.",
    responsibilities: [
      "Defined and executed annual Data Science & AI strategies and quarterly OKRs, aligning product, engineering, and commercial priorities to deliver occupation, skills, task, and technology intelligence capabilities across APIs, DaaS, and SaaS platforms.",
      "Built and led a high-performing team of 18+ Data Scientists, AI Engineers, Ontologists, and Platform specialists, achieving one of the highest Gallup engagement scores across Pearson (4.5+/5.0) while successfully navigating a major organisational transformation.",
      "Led development and governance of workforce ontologies covering 1,400+ occupations, 8,000+ skills, and 20,000+ tasks, forming the foundation of workforce intelligence products and APIs used by enterprise and government clients globally.",
      "Led development of large-scale AI and analytics systems built on 100M+ job advertisements annually and 600M+ historical job records, enabling workforce planning, skills intelligence, and labour-market analytics across AU, CA, UK, and US.",
      "Established organisation-wide standards for model verification, validation, evaluation, monitoring, and deployment across machine learning, predictive analytics, and generative AI initiatives.",
      "Led the Data Science & AI capability transition during Pearson\u2019s global operating model transformation, including international team design, knowledge transfer, and establishment of a new data science and AI team.",
    ],
    awards: [
      {
        name: "Connector Award",
        year: "2025",
        status: "Winner",
        peerNominated: true,
        description:
          "Recognised for bringing people, ideas and functions together, breaking down silos, enabling smoother delivery and helping teams achieve more together.",
      },
      {
        name: "Walking Wiki Award",
        year: "2025",
        status: "Honourable Mention",
        peerNominated: true,
        description:
          "Recognised as a trusted source of knowledge who generously shares expertise, helps unblock others and raises the performance of the wider team.",
      },
      {
        name: "Path-Finder Award",
        year: "2025",
        status: "Honourable Mention",
        peerNominated: true,
        description:
          "Recognised for bringing clarity to complex problems, navigating ambiguity and helping teams move forward with confidence.",
      },
      {
        name: "Most Kudos Given to Team Members",
        year: "2025",
        description:
          "Recognised for giving the most Kudos across the team and consistently celebrating colleagues\u2019 contributions, achievements and impact.",
      },
    ],
  },
  {
    id: "pearson-senior-manager-ds",
    company: "Pearson (Faethm AI)",
    title: "Senior Manager, Data Science & Lead Data Scientist",
    location: "Melbourne, VIC",
    startDate: "August 2023",
    endDate: "August 2025",
    description:
      "Managed a team of 8+ data scientists and AI engineers responsible for developing workforce intelligence models, ontology systems, APIs, and analytics products. Grew the team by over 50%, establishing standards for model development, evaluation, deployment, and stakeholder engagement.",
    responsibilities: [
      "Grew and led a team of Data Scientists and AI Engineers by over 50%, establishing standards for model development, evaluation, deployment, and stakeholder engagement.",
      "Designed and delivered machine learning and AI models for occupation mapping, skills extraction, skill proficiency estimation, and task intelligence, transforming 100M+ annual job advertisements into workforce insights.",
      "Developed large-scale analytics pipelines processing hundreds of millions of historical job advertisements, enabling identification of emerging skills, workforce trends, and career pathways across global labour markets.",
    ],
    projects: [
      {
        name: "Occupation Taxonomy 4.0",
        description:
          "Led design and release combining Generative AI, NLP, machine learning, and ontology engineering to expand workforce coverage from 1,400 to 2,400+ occupations, improving occupation mapping, workforce intelligence, and labour-market analysis.",
      },
      {
        name: "Task Taxonomy 2.0",
        description:
          "Directed development leveraging Generative AI and AI agents to standardise 20,000+ workforce tasks and model millions of occupation–task relationships, establishing the Task Activity framework for granular workforce analysis and career pathway modelling.",
      },
      {
        name: "Workforce Intelligence APIs",
        description:
          "Led development and productionisation of 30+ workforce intelligence APIs covering occupations, skills, tasks, technology impact, workforce trends, and career intelligence, enabling scalable delivery across products, partners, and enterprise clients.",
      },
      {
        name: "ML & AI Models for Workforce Intelligence",
        description:
          "Designed and delivered machine learning and AI models for occupation mapping, skills extraction, skill proficiency estimation, and task intelligence, transforming 100M+ annual job advertisements into workforce insights.",
      },
    ],
    awards: [
      {
        name: "Going the Extra Mile Award",
        year: "2024",
        status: "Winner",
        peerNominated: true,
        description:
          "Recognised for consistently supporting colleagues and teams beyond role expectations.",
      },
      {
        name: "Team Spirit Award",
        year: "2023",
        status: "Winner",
        peerNominated: true,
        description:
          "Recognised for exceptional collaboration, mentorship, and positive team impact.",
      },
    ],
  },
  {
    id: "pearson-senior-ds",
    company: "Pearson (Faethm AI)",
    title: "Senior Data Scientist",
    location: "Melbourne, VIC",
    startDate: "May 2022",
    endDate: "July 2023",
    description:
      "Designed and developed AI and data science systems for workforce intelligence, including skills frameworks, predictive models, large-scale analytics pipelines, and interactive visualisation applications.",
    responsibilities: [
      "Developed and productionised Data Science and AI models for skill\u2013skill relationships, skill\u2013occupation relationships, occupation similarity, workforce transitions, skill demand forecasting, and emerging skill identification.",
      "Developed workforce intelligence models, occupation taxonomies, skills ontologies, and labour-market analytics systems using 100M+ job advertisements annually.",
    ],
    projects: [
      {
        name: "Skill Area Framework",
        description:
          "Designed using NLP, machine learning, and human-in-the-loop validation, standardising 8,000+ skills and aligning them to international standards including ISCED, ESCO, O*NET, CIP, and HeCoS, enabling global workforce intelligence and cross-framework interoperability.",
      },
      {
        name: "Interactive Workforce Intelligence Applications",
        description:
          "Designed and developed applications in D3.js — Career Pathways, Role Explorer, Skills Network, Compensation Explorer, and Occupation Explorer — enabling exploration of career mobility, skill demand, and workforce trends through visual analytics.",
      },
      {
        name: "Skill Analytics Pipeline",
        description:
          "Established automated end-to-end ETL, model execution, and monthly data release pipeline, significantly improving scalability and consistency of workforce intelligence delivery.",
      },
    ],
    awards: [
      {
        name: "People's Choice Team Award",
        year: "2023",
        status: "Winner",
        description: "Hackathon team award.",
      },
      {
        name: "People's Choice Team Award",
        year: "2022",
        status: "Winner",
        description: "Hackathon team award.",
      },
      {
        name: "Greatest Demo Award",
        year: "2022",
        status: "Winner",
        description: "Hackathon individual award.",
      },
    ],
  },
  {
    id: "pearson-lead-ds-delivery",
    company: "Pearson",
    title: "Lead Data Science Delivery, Virtual Learning",
    location: "Melbourne, VIC",
    startDate: "February 2020",
    endDate: "April 2022",
    description:
      "Led Pearson's Data Science academic delivery team within the University Partnerships program, overseeing teaching teams and delivery operations for the Master of Data Science program at the University of Adelaide.",
    responsibilities: [
      "Designed and delivered Data Science, AI, Machine Learning, Programming, and Analytics curricula across postgraduate and undergraduate programs, including supporting non-technical disciplines such as Psychology.",
      "Developed lecturer capability frameworks, training programs, and delivery standards, collaborating with Student Success and Academic stakeholders to improve student experience and program outcomes.",
      "Achieved 100% personal student satisfaction across 15 courses while maintaining 80%+ satisfaction across the broader teaching team.",
    ],
  },
  {
    id: "dhhs-data-scientist",
    company: "Department of Health & Human Services, Victoria",
    title: "Data Scientist (Project Lead)",
    location: "Melbourne, VIC",
    startDate: "November 2018",
    endDate: "May 2019",
    description:
      "Led development of machine learning and visual analytics solutions for large-scale time-series anomaly detection. Delivered systems supporting near real-time monitoring and early detection of critical anomalies in public sector data, collaborating with technical and business stakeholders to translate complex analytical requirements into scalable, production-ready solutions.",
  },
  {
    id: "uni-teaching",
    company: "University of Adelaide, RMIT & Monash University",
    title: "Course Coordinator, Lecturer & Lead Academic Facilitator, Data Science",
    location: "Australia",
    startDate: "July 2018",
    endDate: "June 2022",
    responsibilities: [
      "Led the design, development, and delivery of university-level Data Science and AI programs across undergraduate, postgraduate, and professional education, ensuring academic quality, learner outcomes, and industry relevance.",
      "Delivered 30+ courses across Data Science, AI, Business Analytics, and Programming, including Python, R, Julia, Machine Learning, Statistics, Applied Data Science, Big Data Analytics, Data Engineering, Data Wrangling, Data Visualisation, Decision Science, Research Methods, Human Factors & Ethics, and industry-based Data Science Capstone projects.",
      "Managed teaching teams and delivery operations, establishing scalable learning frameworks that supported thousands of learners and consistently achieved strong student satisfaction outcomes.",
      "Partnered with Student Success, Academic, and University stakeholders to enhance learner engagement, retention, and academic outcomes, helping grow the University of Adelaide's Master of Data Science (online) program enrolments by more than 100% within two years.",
    ],
    awards: [
      {
        name: "Top Five Courses by OSI",
        year: "2022",
        status: "Winner",
        description: "School of Science, RMIT University.",
      },
      {
        name: "Star Facilitator Award",
        year: "2021",
        status: "Winner",
        description: "RMIT University.",
      },
      {
        name: "Rising Star Facilitator Award",
        year: "2020",
        status: "Winner",
        description: "RMIT University.",
      },
      {
        name: "Best Teaching Award Nomination",
        year: "2021 | 2020 | 2019",
        status: "Nomination",
        description: "Monash University.",
      },
    ],
  },
  {
    id: "rmit-utas-research",
    company: "RMIT University & University of Tasmania",
    title: "Data Science Researcher",
    location: "Melbourne, VIC",
    startDate: "2014",
    endDate: "2019",
    description:
      "Research roles in data science, information visualisation, and visual analytics. Contributed to academic research projects and peer-reviewed publications across data science and AI.",
  },
  {
    id: "sichuan-team-lead",
    company: "Vision Computing Lab, Sichuan University",
    title: "Team Lead, Data Visualisation",
    location: "Chengdu, China",
    startDate: "2011",
    endDate: "2014",
    description:
      "Led a data visualisation team, overseeing design and development of visualisation systems and applications.",
  },
  {
    id: "prior-experience",
    company: "Various",
    title: "Software Engineering, Product Management & Publishing",
    startDate: "2010",
    endDate: "2012",
    description:
      "Earlier career roles spanning software engineering, product management, and publishing.",
  },
];

export default experience;
